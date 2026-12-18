import { execFile } from 'child_process';
import crypto from 'crypto';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { promisify } from 'util';
import zlib from 'zlib';
import sodium from 'libsodium-wrappers';
import { collectProjectFiles } from './exportZip.ts';
import { getOrCreateSigningInfo } from './keystoreManager.ts';

const execFileAsync = promisify(execFile);

interface GitHubPushOptions {
  token: string;
  repoName: string;
  isPrivate: boolean;
  rootDir: string;
  apiBaseUrl?: string;
}

export interface GitHubPushResult {
  owner: string;
  repo: string;
  branch: string;
  repoUrl: string;
  actionsUrl: string;
  filesUploaded: number;
  workflowDispatched: boolean;
  sha1: string;
  sha256: string;
  signingSynced: boolean;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function isSecondaryRateLimitMessage(msg: string | undefined): boolean {
  if (!msg) return false;
  const low = msg.toLowerCase();
  return (
    low.includes('secondary rate limit') ||
    low.includes('abuse detection') ||
    low.includes('exceeded a')
  );
}

function formatGitHubError(status: number, message: string | undefined, fallback: string): string {
  const raw = (message || '').trim();
  if (status === 401) {
    return 'Invalid or expired GitHub token. Please generate a new token and try again.';
  }
  if (isSecondaryRateLimitMessage(raw)) {
    return 'GitHub temporarily paused requests from an earlier upload burst. Wait 1–2 minutes and tap Push & Build Android APK again (uploads now run in 1 fast pack instead of hundreds of requests).';
  }
  if (raw.toLowerCase().includes('workflow')) {
    return 'Your GitHub token needs the "workflow" permission checked so it can upload the Android APK builder.';
  }
  return raw || fallback;
}

async function ghFetch<T>(
  url: string,
  token: string,
  init: RequestInit = {},
  retries = 2
): Promise<{ status: number; data: T }> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    const res = await fetch(url, {
      ...init,
      signal: init.signal || AbortSignal.timeout(15000),
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'SpeakUp-Android-APK-Builder',
        ...(init.body ? { 'Content-Type': 'application/json' } : {}),
        ...(init.headers || {}),
      },
    });

    const text = await res.text();
    let data = {} as T;
    if (text) {
      try {
        data = JSON.parse(text) as T;
      } catch {
        data = { message: text } as T;
      }
    }

    const msg = (data as { message?: string })?.message;
    const isRateLimited =
      res.status === 429 || (res.status === 403 && isSecondaryRateLimitMessage(msg));

    if (isRateLimited && attempt < retries) {
      const retryAfterSec = Number(res.headers.get('retry-after') || '0');
      if (Number.isFinite(retryAfterSec) && retryAfterSec > 0 && retryAfterSec <= 12) {
        await sleep(retryAfterSec * 1000 + 250);
        continue;
      }
      if (!retryAfterSec) {
        await sleep(2500 * (attempt + 1));
        continue;
      }
    }

    return { status: res.status, data };
  }

  return { status: 500, data: {} as T };
}

async function syncGitHubSigningSecrets(
  owner: string,
  repoName: string,
  token: string,
  rootDir: string
): Promise<{ sha1: string; sha256: string; synced: boolean }> {
  const signing = getOrCreateSigningInfo(rootDir);
  const requiredNames = [
    'ANDROID_KEYSTORE_BASE64',
    'ANDROID_KEYSTORE_PASSWORD',
    'ANDROID_KEY_ALIAS',
    'ANDROID_KEY_PASSWORD',
  ];

  try {
    // Check existing secrets first (1 GET call avoids 4 unnecessary PUTs on updates)
    const listRes = await ghFetch<{ secrets?: Array<{ name?: string }> }>(
      `https://api.github.com/repos/${owner}/${repoName}/actions/secrets`,
      token,
      {},
      0
    );
    if (listRes.status === 200 && Array.isArray(listRes.data.secrets)) {
      const existing = new Set(listRes.data.secrets.map((s) => s.name).filter(Boolean));
      if (requiredNames.every((n) => existing.has(n))) {
        return { sha1: signing.sha1, sha256: signing.sha256, synced: true };
      }
    }

    const keyRes = await ghFetch<{ key_id?: string; key?: string }>(
      `https://api.github.com/repos/${owner}/${repoName}/actions/secrets/public-key`,
      token,
      {},
      0
    );
    if (keyRes.status >= 400 || !keyRes.data.key || !keyRes.data.key_id) {
      return { sha1: signing.sha1, sha256: signing.sha256, synced: false };
    }

    await sodium.ready;
    const binKey = sodium.from_base64(
      keyRes.data.key,
      sodium.base64_variants.ORIGINAL
    );

    const secretsMap: Record<string, string> = {
      ANDROID_KEYSTORE_BASE64: signing.keystoreBase64,
      ANDROID_KEYSTORE_PASSWORD: signing.password,
      ANDROID_KEY_ALIAS: signing.alias,
      ANDROID_KEY_PASSWORD: signing.password,
    };

    await Promise.all(
      Object.entries(secretsMap).map(async ([name, value]) => {
        const binSec = sodium.from_string(value);
        const encryptedBytes = sodium.crypto_box_seal(binSec, binKey);
        const encryptedValue = sodium.to_base64(
          encryptedBytes,
          sodium.base64_variants.ORIGINAL
        );
        await ghFetch(
          `https://api.github.com/repos/${owner}/${repoName}/actions/secrets/${name}`,
          token,
          {
            method: 'PUT',
            body: JSON.stringify({
              encrypted_value: encryptedValue,
              key_id: keyRes.data.key_id,
            }),
          },
          1
        );
      })
    );
    return { sha1: signing.sha1, sha256: signing.sha256, synced: true };
  } catch {
    return { sha1: signing.sha1, sha256: signing.sha256, synced: false };
  }
}

async function syncGitHubApiBaseVariable(
  owner: string,
  repoName: string,
  token: string,
  apiBaseUrl?: string
): Promise<void> {
  const cleanUrl = (apiBaseUrl || '').trim().replace(/\/+$/, '');
  if (!cleanUrl || !cleanUrl.startsWith('http')) return;
  try {
    const patchRes = await ghFetch(
      `https://api.github.com/repos/${owner}/${repoName}/actions/variables/VITE_API_BASE_URL`,
      token,
      {
        method: 'PATCH',
        body: JSON.stringify({ name: 'VITE_API_BASE_URL', value: cleanUrl }),
      },
      0
    );
    if (patchRes.status === 404) {
      await ghFetch(
        `https://api.github.com/repos/${owner}/${repoName}/actions/variables`,
        token,
        {
          method: 'POST',
          body: JSON.stringify({ name: 'VITE_API_BASE_URL', value: cleanUrl }),
        },
        0
      );
    }
  } catch {
    // non-fatal: workflow falls back to baked default live URL
  }
}

async function pushViaGitPackfile(
  owner: string,
  repoName: string,
  branch: string,
  token: string,
  files: Array<{ relPath: string; absPath: string; mode: number }>
): Promise<number> {
  const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), 'cz-gh-push-'));
  const workDir = path.join(tmpBase, 'repo');
  const askPassPath = path.join(tmpBase, 'askpass.sh');

  try {
    fs.mkdirSync(workDir, { recursive: true });
    for (const file of files) {
      const normRel = file.relPath.replace(/\\/g, '/');
      const destPath = path.join(workDir, normRel);
      fs.mkdirSync(path.dirname(destPath), { recursive: true });
      fs.copyFileSync(file.absPath, destPath);
      const isExec = (file.mode & 0o111) !== 0 || normRel.endsWith('gradlew');
      if (isExec) {
        fs.chmodSync(destPath, 0o755);
      }
    }

    fs.writeFileSync(
      askPassPath,
      [
        '#!/bin/sh',
        'case "$1" in',
        '  *Username*) printf "%s\\n" "$CZ_GH_USER" ;;',
        '  *Password*) printf "%s\\n" "$CZ_GH_TOKEN" ;;',
        'esac',
        '',
      ].join('\n'),
      { mode: 0o700 }
    );

    const gitEnv: NodeJS.ProcessEnv = {
      ...process.env,
      GIT_TERMINAL_PROMPT: '0',
      GIT_ASKPASS: askPassPath,
      CZ_GH_USER: owner,
      CZ_GH_TOKEN: token,
    };

    const runGit = (args: string[]) =>
      execFileAsync('git', args, {
        cwd: workDir,
        env: gitEnv,
        timeout: 55000,
        maxBuffer: 10 * 1024 * 1024,
      });

    await runGit(['init', '-b', branch]);
    await runGit(['config', 'user.name', owner]);
    await runGit(['config', 'user.email', `${owner}@users.noreply.github.com`]);
    await runGit(['config', 'http.postBuffer', '52428800']);
    await runGit(['add', '-A']);
    await runGit(['commit', '--quiet', '-m', 'Deploy Spark3D Launcher — 3D Pop-Out AMOLED Themes for Tecno Spark 30 Pro']);
    await runGit([
      'push',
      '--force',
      '--quiet',
      `https://github.com/${owner}/${repoName}.git`,
      `HEAD:refs/heads/${branch}`,
    ]);

    return files.length;
  } catch (err) {
    const raw =
      (err as { stderr?: string; message?: string })?.stderr ||
      (err as Error)?.message ||
      'Git push failed.';
    const safeMsg = raw.split(token).join('***');
    if (safeMsg.toLowerCase().includes('workflow')) {
      throw new Error(
        'Your GitHub token needs the "workflow" permission checked so it can upload the Android APK builder.'
      );
    }
    if (safeMsg.toLowerCase().includes('authentication failed') || safeMsg.includes('403')) {
      throw new Error(
        'GitHub rejected push access. Ensure your token has BOTH "repo" and "workflow" checkboxes enabled.'
      );
    }
    throw new Error(safeMsg);
  } finally {
    try {
      fs.rmSync(tmpBase, { recursive: true, force: true });
    } catch {
      // ignore temp cleanup errors
    }
  }
}

function computeGitBlobSha1(buf: Buffer): string {
  const header = Buffer.from(`blob ${buf.length}\0`, 'utf8');
  return crypto.createHash('sha1').update(header).update(buf).digest('hex');
}

function isSafeInlineUtf8(buf: Buffer): boolean {
  if (buf.length > 260_000) return false;
  if (buf.includes(0)) return false;
  const text = buf.toString('utf8');
  return Buffer.from(text, 'utf8').equals(buf);
}

async function pushViaRestApiFallback(
  owner: string,
  repoName: string,
  defaultBranch: string,
  token: string,
  files: Array<{ relPath: string; absPath: string; mode: number }>
): Promise<number> {
  let branchRef = await ghFetch<{ object?: { sha?: string }; message?: string }>(
    `https://api.github.com/repos/${owner}/${repoName}/git/ref/heads/${defaultBranch}`,
    token
  );

  if (branchRef.status === 404 || branchRef.status === 409 || !branchRef.data.object?.sha) {
    const initReadme = await ghFetch<{ content?: unknown; message?: string }>(
      `https://api.github.com/repos/${owner}/${repoName}/contents/README.md`,
      token,
      {
        method: 'PUT',
        body: JSON.stringify({
          message: 'Initialize repository for Bolo English Book',
          content: Buffer.from('# Bolo — Spoken English Book\n').toString('base64'),
          branch: defaultBranch,
        }),
      }
    );
    if (initReadme.status >= 400) {
      throw new Error(
        formatGitHubError(initReadme.status, initReadme.data.message, 'Could not initialize repository branch.')
      );
    }
    branchRef = await ghFetch<{ object?: { sha?: string } }>(
      `https://api.github.com/repos/${owner}/${repoName}/git/ref/heads/${defaultBranch}`,
      token
    );
  }

  const baseCommitSha = branchRef.data.object?.sha;
  if (!baseCommitSha) {
    throw new Error('Could not resolve target branch commit.');
  }

  // Fetch existing remote tree so unchanged files need ZERO POST /git/blobs calls
  const existingBlobShas = new Set<string>();
  const remoteTree = await ghFetch<{
    tree?: Array<{ sha?: string; type?: string }>;
  }>(
    `https://api.github.com/repos/${owner}/${repoName}/git/trees/${baseCommitSha}?recursive=1`,
    token
  );
  if (remoteTree.status === 200 && Array.isArray(remoteTree.data.tree)) {
    for (const entry of remoteTree.data.tree) {
      if (entry.type === 'blob' && entry.sha) {
        existingBlobShas.add(entry.sha);
      }
    }
  }

  const treeItems: Array<{
    path: string;
    mode: '100644' | '100755';
    type: 'blob';
    sha?: string;
    content?: string;
  }> = [];

  for (const file of files) {
    const buf = fs.readFileSync(file.absPath);
    const localSha = computeGitBlobSha1(buf);
    const normPath = file.relPath.replace(/\\/g, '/');
    const isExec = (file.mode & 0o111) !== 0 || normPath.endsWith('gradlew');
    const mode = (isExec ? '100755' : '100644') as '100644' | '100755';

    if (existingBlobShas.has(localSha)) {
      treeItems.push({ path: normPath, mode, type: 'blob', sha: localSha });
      continue;
    }

    if (isSafeInlineUtf8(buf)) {
      treeItems.push({ path: normPath, mode, type: 'blob', content: buf.toString('utf8') });
      continue;
    }

    // Binary file that actually changed: upload sequentially with gentle pacing
    const blobRes = await ghFetch<{ sha?: string; message?: string }>(
      `https://api.github.com/repos/${owner}/${repoName}/git/blobs`,
      token,
      {
        method: 'POST',
        body: JSON.stringify({
          content: buf.toString('base64'),
          encoding: 'base64',
        }),
      }
    );
    if (blobRes.status >= 400 || !blobRes.data.sha) {
      throw new Error(
        formatGitHubError(
          blobRes.status,
          blobRes.data.message,
          `Failed to upload ${file.relPath} to GitHub.`
        )
      );
    }
    treeItems.push({ path: normPath, mode, type: 'blob', sha: blobRes.data.sha });
    await sleep(220);
  }

  const treeRes = await ghFetch<{ sha?: string; message?: string }>(
    `https://api.github.com/repos/${owner}/${repoName}/git/trees`,
    token,
    {
      method: 'POST',
      body: JSON.stringify({ tree: treeItems }),
    }
  );
  if (treeRes.status >= 400 || !treeRes.data.sha) {
    throw new Error(
      formatGitHubError(treeRes.status, treeRes.data.message, 'Failed to create GitHub file tree.')
    );
  }

  const commitRes = await ghFetch<{ sha?: string; message?: string }>(
    `https://api.github.com/repos/${owner}/${repoName}/git/commits`,
    token,
    {
      method: 'POST',
      body: JSON.stringify({
        message: 'Deploy Bolo Spoken English Book & Android APK',
        tree: treeRes.data.sha,
        parents: [baseCommitSha],
      }),
    }
  );
  if (commitRes.status >= 400 || !commitRes.data.sha) {
    throw new Error(
      formatGitHubError(commitRes.status, commitRes.data.message, 'Failed to create GitHub commit.')
    );
  }

  const updateRefRes = await ghFetch<{ message?: string }>(
    `https://api.github.com/repos/${owner}/${repoName}/git/refs/heads/${defaultBranch}`,
    token,
    {
      method: 'PATCH',
      body: JSON.stringify({
        sha: commitRes.data.sha,
        force: true,
      }),
    }
  );
  if (updateRefRes.status >= 400) {
    throw new Error(
      formatGitHubError(
        updateRefRes.status,
        updateRefRes.data.message,
        'Failed to push files to GitHub branch.'
      )
    );
  }

  return treeItems.length;
}

export interface GitHubPrepResult {
  owner: string;
  repo: string;
  defaultBranch: string;
  repoUrl: string;
  actionsUrl: string;
  sha1: string;
  sha256: string;
  signingSynced: boolean;
}

export async function prepareGitHubRepo(
  options: GitHubPushOptions
): Promise<GitHubPrepResult> {
  const token = options.token.trim();
  const repoName = (options.repoName.trim() || 'spark3d-launcher-apk').replace(/[^a-zA-Z0-9._-]/g, '-');
  if (!token) {
    throw new Error('Please paste your GitHub token first.');
  }

  // 1. Identify authenticated GitHub user
  const userRes = await ghFetch<{ login?: string; message?: string }>(
    'https://api.github.com/user',
    token
  );
  if (userRes.status === 401 || !userRes.data.login) {
    throw new Error(
      formatGitHubError(
        userRes.status,
        userRes.data.message,
        'Invalid or expired GitHub token. Please generate a new token and try again.'
      )
    );
  }
  const owner = userRes.data.login;

  // 2. Ensure repository exists
  let defaultBranch = 'main';
  const existingRepo = await ghFetch<{ default_branch?: string; message?: string }>(
    `https://api.github.com/repos/${owner}/${repoName}`,
    token
  );

  if (existingRepo.status === 404) {
    const createRepo = await ghFetch<{ default_branch?: string; message?: string }>(
      'https://api.github.com/user/repos',
      token,
      {
        method: 'POST',
        body: JSON.stringify({
          name: repoName,
          description: 'Spark3D Launcher — Interactive 3D Pop-Out AMOLED Theme Launcher for Android',
          private: options.isPrivate,
          auto_init: false,
        }),
      }
    );
    if (createRepo.status >= 400) {
      throw new Error(
        formatGitHubError(
          createRepo.status,
          createRepo.data.message,
          'Could not create repository. Check that the "repo" permission is enabled on your token.'
        )
      );
    }
    defaultBranch = createRepo.data.default_branch || 'main';
  } else if (existingRepo.status >= 400) {
    throw new Error(
      formatGitHubError(
        existingRepo.status,
        existingRepo.data.message,
        'Unable to access GitHub repository.'
      )
    );
  } else {
    defaultBranch = existingRepo.data.default_branch || 'main';
  }

  // 3. Sync persistent release signing keystore secrets + live online backend URL variable
  const [signingSync] = await Promise.all([
    syncGitHubSigningSecrets(owner, repoName, token, options.rootDir),
    syncGitHubApiBaseVariable(owner, repoName, token, options.apiBaseUrl),
  ]);

  return {
    owner,
    repo: repoName,
    defaultBranch,
    repoUrl: `https://github.com/${owner}/${repoName}`,
    actionsUrl: `https://github.com/${owner}/${repoName}/actions`,
    sha1: signingSync.sha1,
    sha256: signingSync.sha256,
    signingSynced: signingSync.synced,
  };
}

export async function pushProjectToGitHub(
  options: GitHubPushOptions & { prep?: GitHubPrepResult }
): Promise<GitHubPushResult> {
  const token = options.token.trim();
  const prep = options.prep || (await prepareGitHubRepo(options));
  const { owner, repo: repoName, defaultBranch } = prep;

  // 4. Collect active Bolo project files and push in 1 fast Git packfile
  const files = collectProjectFiles(options.rootDir);
  let filesUploaded = 0;

  try {
    filesUploaded = await pushViaGitPackfile(owner, repoName, defaultBranch, token, files);
  } catch (gitErr) {
    const msg = gitErr instanceof Error ? gitErr.message : '';
    if (msg.includes('"workflow"') || msg.includes('"repo"')) {
      throw gitErr;
    }
    filesUploaded = await pushViaRestApiFallback(
      owner,
      repoName,
      defaultBranch,
      token,
      files
    );
  }

  // 5. Push to main/master automatically triggers build-android.yml; dispatch only for other branches
  let workflowDispatched = defaultBranch === 'main' || defaultBranch === 'master';
  if (!workflowDispatched) {
    try {
      const dispatchRes = await ghFetch<{ message?: string }>(
        `https://api.github.com/repos/${owner}/${repoName}/actions/workflows/build-android.yml/dispatches`,
        token,
        {
          method: 'POST',
          body: JSON.stringify({
            ref: defaultBranch,
            inputs: {
              version_name: '1.0.0',
              version_code: '1',
            },
          }),
        }
      );
      workflowDispatched = dispatchRes.status === 204;
    } catch {
      workflowDispatched = false;
    }
  }

  return {
    owner,
    repo: repoName,
    branch: defaultBranch,
    repoUrl: prep.repoUrl,
    actionsUrl: prep.actionsUrl,
    filesUploaded,
    workflowDispatched,
    sha1: prep.sha1,
    sha256: prep.sha256,
    signingSynced: prep.signingSynced,
  };
}

export interface GitHubApkBuildStatus {
  status: string;
  conclusion: string | null;
  runUrl: string;
  currentStepName: string | null;
  failedStepName: string | null;
  completedSteps: number;
  totalSteps: number;
  artifactId: number | null;
  artifactName: string | null;
  artifactSizeBytes: number | null;
}

export async function getGitHubApkBuildStatus(options: {
  token: string;
  owner: string;
  repo: string;
}): Promise<GitHubApkBuildStatus> {
  const token = options.token.trim();
  const owner = options.owner.trim();
  const repo = options.repo.trim();
  if (!token || !owner || !repo) {
    throw new Error('GitHub token, owner, and repo are required.');
  }

  const runsRes = await ghFetch<{
    workflow_runs?: Array<{
      id: number;
      status?: string;
      conclusion?: string | null;
      html_url?: string;
    }>;
    message?: string;
  }>(`https://api.github.com/repos/${owner}/${repo}/actions/runs?per_page=3`, token);

  if (runsRes.status >= 400) {
    throw new Error(
      formatGitHubError(runsRes.status, runsRes.data.message, 'Could not fetch GitHub Actions status.')
    );
  }

  const latestRun = runsRes.data.workflow_runs?.[0];
  if (!latestRun) {
    return {
      status: 'queued',
      conclusion: null,
      runUrl: `https://github.com/${owner}/${repo}/actions`,
      currentStepName: 'GitHub runner start hone ka intezar...',
      failedStepName: null,
      completedSteps: 0,
      totalSteps: 10,
      artifactId: null,
      artifactName: null,
      artifactSizeBytes: null,
    };
  }

  let currentStepName: string | null = null;
  let failedStepName: string | null = null;
  let completedSteps = 0;
  let totalSteps = 10;

  // Fetch job steps so user sees live progress while compiling
  try {
    const jobsRes = await ghFetch<{
      jobs?: Array<{
        steps?: Array<{
          name?: string;
          status?: string;
          conclusion?: string | null;
        }>;
      }>;
    }>(
      `https://api.github.com/repos/${owner}/${repo}/actions/runs/${latestRun.id}/jobs`,
      token,
      {},
      0
    );
    const steps = jobsRes.data.jobs?.[0]?.steps;
    if (Array.isArray(steps) && steps.length > 0) {
      totalSteps = steps.length;
      completedSteps = steps.filter((s) => s.status === 'completed').length;
      const running = steps.find((s) => s.status === 'in_progress');
      if (running?.name) {
        currentStepName = running.name;
      }
      const failed = steps.find((s) => s.conclusion === 'failure');
      if (failed?.name) {
        failedStepName = failed.name;
      }
    }
  } catch {
    // Non-critical live step label
  }

  let artifactId: number | null = null;
  let artifactName: string | null = null;
  let artifactSizeBytes: number | null = null;

  if (latestRun.status === 'completed') {
    const artRes = await ghFetch<{
      artifacts?: Array<{
        id: number;
        name: string;
        size_in_bytes: number;
        expired?: boolean;
      }>;
    }>(
      `https://api.github.com/repos/${owner}/${repo}/actions/runs/${latestRun.id}/artifacts`,
      token
    );
    const apkArtifact = artRes.data.artifacts?.find(
      (a) => !a.expired && a.name.toLowerCase().includes('apk')
    );
    if (apkArtifact) {
      artifactId = apkArtifact.id;
      artifactName = apkArtifact.name;
      artifactSizeBytes = apkArtifact.size_in_bytes;
    }
  }

  return {
    status: latestRun.status || 'queued',
    conclusion: latestRun.conclusion ?? null,
    runUrl: latestRun.html_url || `https://github.com/${owner}/${repo}/actions`,
    currentStepName,
    failedStepName,
    completedSteps,
    totalSteps,
    artifactId,
    artifactName,
    artifactSizeBytes,
  };
}

function extractApkFromZipBuffer(zipBuf: Buffer): { fileName: string; buffer: Buffer } | null {
  // Locate End of Central Directory (0x06054b50) near tail
  let eocdOffset = -1;
  const minStart = Math.max(0, zipBuf.length - 65557);
  for (let i = zipBuf.length - 22; i >= minStart; i--) {
    if (zipBuf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) return null;

  const centralEntries = zipBuf.readUInt16LE(eocdOffset + 10);
  let ptr = zipBuf.readUInt32LE(eocdOffset + 16);

  for (let i = 0; i < centralEntries; i++) {
    if (ptr + 46 > zipBuf.length || zipBuf.readUInt32LE(ptr) !== 0x02014b50) break;
    const method = zipBuf.readUInt16LE(ptr + 10);
    const compressedSize = zipBuf.readUInt32LE(ptr + 20);
    const nameLen = zipBuf.readUInt16LE(ptr + 28);
    const extraLen = zipBuf.readUInt16LE(ptr + 30);
    const commentLen = zipBuf.readUInt16LE(ptr + 32);
    const localHeaderOffset = zipBuf.readUInt32LE(ptr + 42);
    const entryName = zipBuf.subarray(ptr + 46, ptr + 46 + nameLen).toString('utf8');

    if (entryName.toLowerCase().endsWith('.apk')) {
      const localNameLen = zipBuf.readUInt16LE(localHeaderOffset + 26);
      const localExtraLen = zipBuf.readUInt16LE(localHeaderOffset + 28);
      const dataStart = localHeaderOffset + 30 + localNameLen + localExtraLen;
      const compressedData = zipBuf.subarray(dataStart, dataStart + compressedSize);
      const output = method === 0 ? Buffer.from(compressedData) : zlib.inflateRawSync(compressedData);
      return { fileName: path.posix.basename(entryName), buffer: output };
    }

    ptr += 46 + nameLen + extraLen + commentLen;
  }

  return null;
}

export async function downloadGitHubApkFromArtifact(options: {
  token: string;
  owner: string;
  repo: string;
  artifactId: number;
}): Promise<{ fileName: string; buffer: Buffer; isZipFallback: boolean }> {
  const token = options.token.trim();
  const owner = options.owner.trim();
  const repo = options.repo.trim();

  const res = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/actions/artifacts/${options.artifactId}/zip`,
    {
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'SpeakUp-Android-APK-Builder',
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(45000),
    }
  );

  if (!res.ok) {
    throw new Error('Could not download APK artifact from GitHub. Verify your token and build status.');
  }

  const zipBuffer = Buffer.from(await res.arrayBuffer());
  const extracted = extractApkFromZipBuffer(zipBuffer);
  if (extracted) {
    return {
      fileName: extracted.fileName || 'Spark3D-Launcher.apk',
      buffer: extracted.buffer,
      isZipFallback: false,
    };
  }

  return {
    fileName: 'Spark3D-Launcher-Android-APK.zip',
    buffer: zipBuffer,
    isZipFallback: true,
  };
}
