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
} from 'lucide-react';
import type { LanguageMode } from '../types/library';

interface GitHubApkBuilderViewProps {
  language: LanguageMode;
  embedded?: boolean;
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
  'https://github.com/settings/tokens/new?description=100-Wisdom-Books-App&scopes=repo,workflow';

export const GitHubApkBuilderView: React.FC<GitHubApkBuilderViewProps> = ({
  language,
  embedded = false,
}) => {
  const [token, setToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [repoName, setRepoName] = useState('100-wisdom-books-compendium');
  const [isPrivate, setIsPrivate] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [phaseLabel, setPhaseLabel] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [pasteHint, setPasteHint] = useState('');

  const [buildResult, setBuildResult] = useState<BuildResultState | null>(null);
  const [liveStatus, setLiveStatus] = useState<LiveBuildStatus | null>(null);
  const [polling, setPolling] = useState(false);
  const [downloadingApk, setDownloadingApk] = useState(false);

  const showEn = language === 'both' || language === 'en';
  const showUr = language === 'both' || language === 'ur';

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
      setPasteHint('Clipboard empty — long-press or Ctrl+V inside the token box.');
    } catch {
      setPasteHint('Tap the token box and paste (Ctrl+V / Long-press Paste).');
    }
  };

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
    if (!polling || !buildResult || !token.trim()) return;
    const timer = window.setInterval(() => {
      void fetchLiveStatus(buildResult.owner, buildResult.repo, token);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [polling, buildResult, token]);

  const handleBuildApp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setBuildResult(null);
    setLiveStatus(null);

    const cleanToken = token.trim();
    const cleanRepo = repoName.trim() || '100-wisdom-books-compendium';

    if (!cleanToken) {
      setErrorMsg(
        'Please paste your GitHub token first. (پہلے اوپر بٹن سے GitHub ٹوکن بنا کر یہاں پیسٹ کریں۔)'
      );
      return;
    }

    setSubmitting(true);
    try {
      setPhaseLabel('Step 1/2: Connecting GitHub & preparing repository...');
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

      setPhaseLabel('Step 2/2: Uploading 100 Wisdom Books app & starting APK build...');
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
      setErrorMsg(err instanceof Error ? err.message : 'Unable to start GitHub build.');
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
      const fileName = match?.[1] || '100-Wisdom-Books.apk';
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

  const containerClasses = embedded
    ? 'space-y-8'
    : 'max-w-5xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-8';

  return (
    <div className={containerClasses}>
      {/* Header */}
      <header className="border-b border-stone-200 dark:border-[#293337] pb-6 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9A3412] dark:text-[#E59866]">
          <Github className="w-4 h-4" />
          <span>GitHub Token Generator &amp; Application Builder</span>
        </div>

        {showEn && (
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#1C2B2D] dark:text-[#F4EFE6]">
            Generate GitHub Token &amp; Build Your App
          </h2>
        )}
        {showUr && (
          <h3
            dir="rtl"
            className="font-urdu-title text-xl sm:text-3xl font-bold text-stone-800 dark:text-[#FCD34D]"
          >
            گِٹ ہب ٹوکن بنائیں، پیسٹ کریں اور اپنی ایپلیکیشن تیار کریں
          </h3>
        )}
      </header>

      {/* Step 1: 1-Click GitHub Token Generator */}
      <section className="bg-[#FFFDFA] dark:bg-[#161C1E] border border-stone-200 dark:border-[#293337] p-6 sm:p-8 space-y-5 book-folio-shadow">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 dark:border-[#293337] pb-5">
          <div className="space-y-1.5">
            <div className="text-xs font-display font-bold uppercase tracking-widest text-[#9A3412] dark:text-[#E59866]">
              Step 01 · Generate Token
            </div>
            {showEn && (
              <h3 className="font-display text-xl font-bold text-[#1C2B2D] dark:text-[#F4EFE6]">
                One-Click GitHub Token Generator
              </h3>
            )}
            {showUr && (
              <p dir="rtl" className="font-urdu-body text-base text-stone-700 dark:text-stone-300">
                اس بٹن پر کلک کر کے GitHub سے فوراً ٹوکن بنائیں (تمام ضروری اجازتیں پہلے سے منتخب ہوں گی)۔
              </p>
            )}
          </div>

          <a
            href={GITHUB_TOKEN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#1C2B2D] hover:bg-[#263A3D] text-[#FCD34D] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <Github className="w-4 h-4" />
            <KeyRound className="w-4 h-4" />
            <span>Generate GitHub Token</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-stone-700 dark:text-stone-300">
          {showEn && (
            <ol className="space-y-2 list-decimal list-inside font-serif-book">
              <li>
                Tap <strong>Generate GitHub Token</strong> above — GitHub opens with{' '}
                <code className="px-1.5 py-0.5 bg-stone-100 dark:bg-[#111517] text-xs">repo</code> and{' '}
                <code className="px-1.5 py-0.5 bg-stone-100 dark:bg-[#111517] text-xs">workflow</code> selected.
              </li>
              <li>
                Scroll down on GitHub and click <strong>Generate token</strong>.
              </li>
              <li>
                Copy your <code className="px-1.5 py-0.5 bg-stone-100 dark:bg-[#111517] text-xs">ghp_...</code> token and paste it in Step 02 below.
              </li>
            </ol>
          )}
          {showUr && (
            <ol dir="rtl" className="space-y-2 list-decimal list-inside font-urdu-body text-[15px]">
              <li>اوپر بٹن پر کلک کریں؛ GitHub پر <strong>repo</strong> اور <strong>workflow</strong> خود بخود منتخب ہوں گے۔</li>
              <li>نیچے جا کر سبز رنگ کا <strong>Generate token</strong> بٹن دبائیں۔</li>
              <li>ملنے والا <strong>ghp_...</strong> ٹوکن کاپی کر کے نیچے خانے میں پیسٹ کر دیں۔</li>
            </ol>
          )}
        </div>
      </section>

      {/* Step 2: Paste Token & Build Application */}
      <form
        onSubmit={(e) => void handleBuildApp(e)}
        className="bg-[#FFFDFA] dark:bg-[#161C1E] border border-stone-200 dark:border-[#293337] p-6 sm:p-8 space-y-6 book-folio-shadow"
      >
        <div className="space-y-1">
          <div className="text-xs font-display font-bold uppercase tracking-widest text-[#9A3412] dark:text-[#E59866]">
            Step 02 · Paste &amp; Build
          </div>
          {showEn && (
            <h3 className="font-display text-xl font-bold text-[#1C2B2D] dark:text-[#F4EFE6]">
              Paste Token &amp; Build Your Application
            </h3>
          )}
          {showUr && (
            <p dir="rtl" className="font-urdu-body text-base text-stone-700 dark:text-stone-300">
              یہاں اپنا گِٹ ہب ٹوکن پیسٹ کریں اور بٹن دبائیں تاکہ آپ کی <strong>100 Wisdom Books</strong> ایپلیکیشن تیار ہو جائے۔
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 space-y-1.5">
            <label
              htmlFor="github-pat-input"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300"
            >
              Paste GitHub Token (یہاں ٹوکن پیسٹ کریں)
            </label>
            <div className="flex items-stretch">
              <input
                id="github-pat-input"
                type={showToken ? 'text' : 'password'}
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                autoComplete="off"
                className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-[#F8F5EE] dark:bg-[#111517] border border-stone-300 dark:border-[#344044] text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-[#1C2B2D] dark:focus:border-[#FCD34D]"
              />
              <button
                type="button"
                onClick={() => setShowToken((v) => !v)}
                className="px-3 border-y border-r border-stone-300 dark:border-[#344044] bg-[#F3EFE6] dark:bg-[#1B2225] text-stone-700 dark:text-stone-200 hover:text-[#1C2B2D] cursor-pointer"
                aria-label={showToken ? 'Hide token' : 'Show token'}
              >
                {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => void handlePasteClipboard()}
                className="inline-flex items-center gap-1.5 px-3.5 border-y border-r border-stone-300 dark:border-[#344044] bg-[#1C2B2D] text-[#FCD34D] text-xs font-semibold hover:bg-[#263A3D] cursor-pointer whitespace-nowrap shrink-0"
              >
                <ClipboardPaste className="w-3.5 h-3.5" />
                <span>Paste</span>
              </button>
            </div>
            {pasteHint && (
              <p className="text-xs text-stone-500 dark:text-stone-400">{pasteHint}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="github-repo-input"
              className="block text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300"
            >
              Repository Name
            </label>
            <input
              id="github-repo-input"
              type="text"
              value={repoName}
              onChange={(e) => setRepoName(e.target.value)}
              placeholder="100-wisdom-books-compendium"
              className="w-full px-3.5 py-2.5 text-sm bg-[#F8F5EE] dark:bg-[#111517] border border-stone-300 dark:border-[#344044] text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#1C2B2D] dark:focus:border-[#FCD34D]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-stone-200 dark:border-[#293337]">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-stone-700 dark:text-stone-300 cursor-pointer">
            <input
              type="checkbox"
              checked={isPrivate}
              onChange={(e) => setIsPrivate(e.target.checked)}
              className="accent-[#1C2B2D]"
            />
            <span>Create as Private Repository (پرائیویٹ رکھیں)</span>
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/api/export-project-zip"
              download="100-Wisdom-Books-Android.zip"
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-stone-300 dark:border-[#344044] hover:bg-stone-100 dark:hover:bg-[#1D2528] text-xs font-semibold text-stone-800 dark:text-stone-200 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Project ZIP</span>
            </a>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] disabled:opacity-60 text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{phaseLabel || 'Building...'}</span>
                </>
              ) : (
                <>
                  <UploadCloud className="w-4 h-4" />
                  <span>Build Application (ایپ تیار کریں)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="p-4 border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/40 text-sm text-red-800 dark:text-red-200">
            {errorMsg}
          </div>
        )}

        {/* Live Build Status & Direct APK Download */}
        {buildResult && (
          <div className="border border-stone-300 dark:border-[#344044] bg-[#F3EFE6] dark:bg-[#111517] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-bold text-[#1C2B2D] dark:text-[#FCD34D]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    Uploaded {buildResult.filesUploaded} files to {buildResult.owner}/{buildResult.repo}
                  </span>
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300">
                  GitHub Actions is compiling your signed Android APK (100-Wisdom-Books.apk).
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void fetchLiveStatus(buildResult.owner, buildResult.repo, token)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-stone-300 dark:border-[#344044] text-xs font-semibold text-stone-800 dark:text-stone-200 hover:bg-white dark:hover:bg-[#1D2528] cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${polling ? 'animate-spin' : ''}`} />
                  <span>Refresh Status</span>
                </button>
                <a
                  href={buildResult.actionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1C2B2D] text-[#FCD34D] text-xs font-semibold hover:bg-[#263A3D]"
                >
                  <span>GitHub Actions</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {liveStatus && (
              <div className="border-t border-stone-200 dark:border-[#293337] pt-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-stone-800 dark:text-stone-200">
                    Status: {liveStatus.status}
                    {liveStatus.conclusion ? ` · ${liveStatus.conclusion}` : ''}
                    {liveStatus.currentStepName ? ` — ${liveStatus.currentStepName}` : ''}
                  </span>
                  <span className="tabular-nums font-semibold text-[#9A3412] dark:text-[#E59866]">
                    {liveStatus.completedSteps}/{liveStatus.totalSteps} steps
                  </span>
                </div>

                <div className="h-1.5 w-full bg-stone-200 dark:bg-[#263034] overflow-hidden">
                  <div
                    className="h-full bg-[#1C2B2D] dark:bg-[#FCD34D] transition-all duration-300"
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
                  <p className="text-xs text-red-700 dark:text-red-300">
                    Failed step: {liveStatus.failedStepName}. Open GitHub Actions for build log.
                  </p>
                )}

                {liveStatus.artifactId && (
                  <button
                    type="button"
                    disabled={downloadingApk}
                    onClick={() => void handleDownloadApk()}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold transition-colors cursor-pointer"
                  >
                    {downloadingApk ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Smartphone className="w-4 h-4" />
                    )}
                    <span>
                      {downloadingApk
                        ? 'Downloading APK...'
                        : `Download Android APK (${liveStatus.artifactName || '100-Wisdom-Books.apk'})`}
                    </span>
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </form>
    </div>
  );
};
