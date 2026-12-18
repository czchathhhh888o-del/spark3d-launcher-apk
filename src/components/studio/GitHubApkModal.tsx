import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ClipboardPaste,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Github,
  KeyRound,
  Loader2,
  RefreshCw,
  Smartphone,
  UploadCloud,
  X,
} from 'lucide-react';

interface GitHubApkModalProps {
  open: boolean;
  onClose: () => void;
}

interface BuildResultState {
  owner: string;
  repo: string;
  repoUrl: string;
  actionsUrl: string;
  filesUploaded: number;
}

interface LiveBuildStatus {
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

const GITHUB_TOKEN_URL =
  'https://github.com/settings/tokens/new?description=Spark3D-Launcher-APK&scopes=repo,workflow';

export function GitHubApkModal({ open, onClose }: GitHubApkModalProps) {
  const [token, setToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [repoName, setRepoName] = useState('spark3d-launcher-apk');
  const [isPrivate, setIsPrivate] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [phaseLabel, setPhaseLabel] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [pasteHint, setPasteHint] = useState('');

  const [buildResult, setBuildResult] = useState<BuildResultState | null>(null);
  const [liveStatus, setLiveStatus] = useState<LiveBuildStatus | null>(null);
  const [polling, setPolling] = useState(false);
  const [downloadingApk, setDownloadingApk] = useState(false);

  const fetchLiveStatus = async (owner: string, repo: string, activeToken: string) => {
    if (!activeToken.trim()) return;
    try {
      const res = await fetch('/api/github-apk-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: activeToken.trim(),
          owner,
          repo,
        }),
      });
      if (!res.ok) return;
      const data = (await res.json()) as LiveBuildStatus;
      setLiveStatus(data);
      if (data.status === 'completed') {
        setPolling(false);
      }
    } catch {
      // keep polling quietly
    }
  };

  useEffect(() => {
    if (!open || !polling || !buildResult || !token.trim()) return;
    const timer = window.setInterval(() => {
      void fetchLiveStatus(buildResult.owner, buildResult.repo, token);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [open, polling, buildResult, token]);

  if (!open) return null;

  const handlePasteClipboard = async () => {
    setPasteHint('');
    try {
      if (navigator.clipboard?.readText) {
        const clip = await navigator.clipboard.readText();
        if (clip.trim()) {
          setToken(clip.trim());
          setPasteHint('Token pasted from clipboard.');
          return;
        }
      }
      setPasteHint('Clipboard empty — long-press or press Ctrl+V inside the token field.');
    } catch {
      setPasteHint('Tap inside the token input box and paste your token.');
    }
  };

  const handleBuildApp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setBuildResult(null);
    setLiveStatus(null);

    const cleanToken = token.trim();
    const cleanRepo = repoName.trim() || 'spark3d-launcher-apk';

    if (!cleanToken) {
      setErrorMsg('Please generate and paste your GitHub token first.');
      return;
    }

    setSubmitting(true);
    try {
      setPhaseLabel('Step 1/2: Preparing GitHub repository...');
      const prepRes = await fetch('/api/github-prep', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: cleanToken,
          repoName: cleanRepo,
          isPrivate,
        }),
      });
      const prepData = (await prepRes.json()) as { error?: string };
      if (!prepRes.ok || prepData.error) {
        throw new Error(prepData.error || 'Could not prepare GitHub repository.');
      }

      setPhaseLabel('Step 2/2: Uploading Spark3D Launcher & starting APK build...');
      const pushRes = await fetch('/api/push-to-github', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: cleanToken,
          repoName: cleanRepo,
          isPrivate,
          prep: prepData,
        }),
      });
      const pushData = (await pushRes.json()) as {
        error?: string;
        owner?: string;
        repo?: string;
        repoUrl?: string;
        actionsUrl?: string;
        filesUploaded?: number;
      };
      if (!pushRes.ok || pushData.error || !pushData.actionsUrl) {
        throw new Error(pushData.error || 'GitHub upload failed.');
      }

      const resultObj: BuildResultState = {
        owner: pushData.owner || '',
        repo: pushData.repo || cleanRepo,
        repoUrl: pushData.repoUrl || '',
        actionsUrl: pushData.actionsUrl,
        filesUploaded: pushData.filesUploaded || 0,
      };
      setBuildResult(resultObj);
      setPolling(true);
      void fetchLiveStatus(resultObj.owner, resultObj.repo, cleanToken);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to start GitHub APK build.');
    } finally {
      setSubmitting(false);
      setPhaseLabel('');
    }
  };

  const handleDownloadApk = async () => {
    if (!buildResult || !liveStatus?.artifactId || !token.trim()) return;
    setDownloadingApk(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/github-apk-download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: token.trim(),
          owner: buildResult.owner,
          repo: buildResult.repo,
          artifactId: liveStatus.artifactId,
        }),
      });
      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errData.error || 'Failed to download APK.');
      }
      const blob = await res.blob();
      const disp = res.headers.get('Content-Disposition') || '';
      const match = disp.match(/filename="([^"]+)"/);
      const fileName = match?.[1] || 'Spark3D-Launcher.apk';
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'APK download failed.');
    } finally {
      setDownloadingApk(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Build and Download Android APK via GitHub Token"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-3xl bg-[#11141A] border border-white/15 rounded-2xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div className="space-y-1">
            <p className="text-xs font-mono-num text-[#94A0B2]">
              Spark3D Launcher · Android APK Builder (Tecno Spark 30 Pro Ready)
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Generate GitHub Token &amp; Download Android APK
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close APK builder"
            className="w-10 h-10 rounded-lg bg-[#1A1F28] border border-white/10 text-white flex items-center justify-center hover:bg-[#232A36] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step 1: One-Click GitHub Token Generator */}
        <section className="p-5 rounded-xl bg-[#090B0E] border border-white/[0.08] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-white">01. One-Click GitHub Token Generator</p>
              <p className="text-xs text-[#94A0B2]">
                Opens GitHub with <code className="text-white/90">repo</code> and{' '}
                <code className="text-white/90">workflow</code> permissions pre-checked.
              </p>
            </div>
            <a
              href={GITHUB_TOKEN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] px-4 rounded-xl bg-white text-[#090B0E] hover:bg-slate-200 text-xs font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              <Github className="w-4 h-4" />
              <KeyRound className="w-3.5 h-3.5" />
              <span>Generate GitHub Token</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <ol className="text-xs text-[#94A0B2] space-y-1.5 list-decimal list-inside">
            <li>Tap Generate GitHub Token above, scroll down on GitHub, and click Generate token.</li>
            <li>Copy your ghp_... token and paste it in Step 02 below.</li>
          </ol>
        </section>

        {/* Step 2: Paste Token & Build APK */}
        <form onSubmit={(e) => void handleBuildApp(e)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-1.5">
              <label htmlFor="gh-token-input" className="block text-xs font-semibold text-white">
                02. Paste GitHub Token
              </label>
              <div className="flex items-stretch">
                <input
                  id="gh-token-input"
                  type={showToken ? 'text' : 'password'}
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                  autoComplete="off"
                  className="flex-1 min-w-0 px-3.5 py-2.5 text-sm rounded-l-xl bg-[#090B0E] border border-white/15 text-white placeholder:text-[#64748B] focus:outline-none focus:border-white/40"
                />
                <button
                  type="button"
                  onClick={() => setShowToken((v) => !v)}
                  aria-label={showToken ? 'Hide token' : 'Show token'}
                  className="px-3 border-y border-r border-white/15 bg-[#161B23] text-white/80 hover:text-white cursor-pointer"
                >
                  {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => void handlePasteClipboard()}
                  className="px-3.5 rounded-r-xl border-y border-r border-white/15 bg-[#1E2430] hover:bg-[#272F3E] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ClipboardPaste className="w-3.5 h-3.5" />
                  <span>Paste</span>
                </button>
              </div>
              {pasteHint && <p className="text-xs text-[#94A0B2]">{pasteHint}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="gh-repo-input" className="block text-xs font-semibold text-white">
                Repository Name
              </label>
              <input
                id="gh-repo-input"
                type="text"
                value={repoName}
                onChange={(e) => setRepoName(e.target.value)}
                placeholder="spark3d-launcher-apk"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#090B0E] border border-white/15 text-white focus:outline-none focus:border-white/40"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <label className="inline-flex items-center gap-2 text-xs text-[#94A0B2] cursor-pointer">
              <input
                type="checkbox"
                checked={isPrivate}
                onChange={(e) => setIsPrivate(e.target.checked)}
                className="accent-white"
              />
              <span>Create as Private Repository</span>
            </label>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="/api/export-project-zip"
                download="Spark3D-Launcher-Android.zip"
                className="min-h-[42px] px-4 rounded-xl bg-[#1A1F28] hover:bg-[#232A36] border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Project ZIP</span>
              </a>

              <button
                type="submit"
                disabled={submitting}
                className="min-h-[42px] px-5 rounded-xl bg-white hover:bg-slate-200 disabled:opacity-60 text-[#090B0E] text-xs font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{phaseLabel || 'Building...'}</span>
                  </>
                ) : (
                  <>
                    <UploadCloud className="w-4 h-4" />
                    <span>Build Android APK</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3.5 rounded-xl border border-red-500/30 bg-red-950/40 text-xs text-red-200">
              {errorMsg}
            </div>
          )}

          {buildResult && (
            <div className="p-5 rounded-xl border border-white/15 bg-[#090B0E] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>
                      Uploaded {buildResult.filesUploaded} files to {buildResult.owner}/{buildResult.repo}
                    </span>
                  </div>
                  <p className="text-xs text-[#94A0B2]">
                    GitHub Actions is compiling Spark3D-Launcher.apk for your Tecno Spark 30 Pro.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void fetchLiveStatus(buildResult.owner, buildResult.repo, token)}
                    className="px-3 py-1.5 rounded-lg border border-white/15 text-xs font-semibold text-white hover:bg-[#1A1F28] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${polling ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>
                  <a
                    href={buildResult.actionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-[#1E2430] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#272F3E]"
                  >
                    <span>GitHub Actions</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {liveStatus && (
                <div className="border-t border-white/[0.08] pt-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-white">
                      Status: {liveStatus.status}
                      {liveStatus.conclusion ? ` · ${liveStatus.conclusion}` : ''}
                      {liveStatus.currentStepName ? ` — ${liveStatus.currentStepName}` : ''}
                    </span>
                    <span className="font-mono-num text-[#94A0B2]">
                      {liveStatus.completedSteps}/{liveStatus.totalSteps} steps
                    </span>
                  </div>

                  <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-white transition-all duration-300"
                      style={{
                        width: `${Math.min(
                          100,
                          Math.round(
                            (liveStatus.completedSteps / Math.max(1, liveStatus.totalSteps)) * 100
                          )
                        )}%`,
                      }}
                    />
                  </div>

                  {liveStatus.failedStepName && (
                    <p className="text-xs text-red-300">
                      Failed step: {liveStatus.failedStepName}. Open GitHub Actions for build logs.
                    </p>
                  )}

                  {liveStatus.artifactId && (
                    <button
                      type="button"
                      disabled={downloadingApk}
                      onClick={() => void handleDownloadApk()}
                      className="w-full sm:w-auto min-h-[44px] px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      {downloadingApk ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Smartphone className="w-4 h-4" />
                      )}
                      <span>
                        {downloadingApk
                          ? 'Downloading APK...'
                          : `Download Android APK (${liveStatus.artifactName || 'Spark3D-Launcher.apk'})`}
                      </span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
