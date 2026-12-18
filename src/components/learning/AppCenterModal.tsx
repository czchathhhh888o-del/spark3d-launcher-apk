import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ClipboardPaste,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Github,
  Globe,
  KeyRound,
  Loader2,
  Package,
  RefreshCw,
  Server,
  Smartphone,
  UploadCloud,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../../hooks/usePWAInstall';
import {
  apiUrl,
  checkOnlineServerHealth,
  getConnectionMode,
  getCustomApiBaseUrl,
  getResolvedLiveServerUrl,
  safeFetchJson,
  setConnectionMode,
  setCustomApiBaseUrl,
  type AppConnectionMode,
} from '../../lib/apiBase';

interface AppCenterModalProps {
  isOpen: boolean;
  initialTab?: 'online' | 'github';
  onClose: () => void;
}

interface GitHubPushState {
  owner: string;
  repo: string;
  repoUrl: string;
  actionsUrl: string;
  filesUploaded: number;
}

interface GitHubBuildStatusState {
  status: string;
  conclusion: string | null;
  runUrl: string;
  currentStepName?: string | null;
  failedStepName?: string | null;
  completedSteps?: number;
  totalSteps?: number;
  artifactId: number | null;
  artifactName: string | null;
  artifactSizeBytes: number | null;
}

const GITHUB_TOKEN_CREATE_URL =
  'https://github.com/settings/tokens/new?scopes=repo,workflow&description=BolEnglish-Android-APK';

function formatElapsed(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const AppCenterModal: React.FC<AppCenterModalProps> = ({
  isOpen,
  initialTab = 'online',
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'online' | 'github'>(initialTab);
  const browserOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, isInIframe, install } = usePWAInstall();

  // Online / Offline & Server URL state
  const [connMode, setConnMode] = useState<AppConnectionMode>(() => getConnectionMode());
  const [serverUrlInput, setServerUrlInput] = useState<string>(() => getResolvedLiveServerUrl());
  const [healthState, setHealthState] = useState<{
    checking: boolean;
    reachable: boolean | null;
    latencyMs?: number;
    error?: string;
  }>({ checking: false, reachable: null });
  const [copiedFlag, setCopiedFlag] = useState<string | null>(null);
  const [urlHint, setUrlHint] = useState('');

  // GitHub Token & APK Builder state
  const [ghToken, setGhToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [tokenHint, setTokenHint] = useState('');
  const [repoName, setRepoName] = useState('bolenglish-studio');
  const [isPrivate, setIsPrivate] = useState(false);

  const [pushLoading, setPushLoading] = useState(false);
  const [pushStage, setPushStage] = useState<'idle' | 'prep' | 'upload'>('idle');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [pushError, setPushError] = useState('');
  const [pushResult, setPushResult] = useState<GitHubPushState | null>(null);
  const [buildStatus, setBuildStatus] = useState<GitHubBuildStatusState | null>(null);
  const [statusLoading, setStatusLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setConnMode(getConnectionMode());
      setServerUrlInput(getCustomApiBaseUrl() || getResolvedLiveServerUrl());
      void handleTestServer(getCustomApiBaseUrl() || getResolvedLiveServerUrl());
    }
  }, [isOpen, initialTab]);

  const isMonitoringBuild =
    isOpen &&
    (pushLoading ||
      Boolean(pushResult && !(buildStatus?.status === 'completed' && buildStatus.artifactId)));

  useEffect(() => {
    if (!isMonitoringBuild) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isMonitoringBuild]);

  const fetchBuildStatus = async (owner: string, repo: string, token: string) => {
    setStatusLoading(true);
    try {
      const result = await safeFetchJson<GitHubBuildStatusState & { error?: string }>(
        '/api/github-apk-status',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ owner, repo, token }),
          signal: AbortSignal.timeout(15000),
        }
      );
      if (!result.ok || !result.data) {
        throw new Error(result.error || 'Status check failed');
      }
      setBuildStatus(result.data);
    } catch (err) {
      if (err instanceof Error && err.name !== 'TimeoutError') {
        setPushError(err.message || 'Unable to check GitHub build status.');
      }
    } finally {
      setStatusLoading(false);
    }
  };

  useEffect(() => {
    if (!isOpen || !pushResult || !ghToken.trim()) return;
    if (buildStatus?.status === 'completed' && buildStatus.artifactId) return;

    const timer = window.setInterval(() => {
      void fetchBuildStatus(pushResult.owner, pushResult.repo, ghToken.trim());
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isOpen, pushResult, ghToken, buildStatus?.status, buildStatus?.artifactId]);

  if (!isOpen) return null;

  async function handleTestServer(urlToTest?: string) {
    setHealthState({ checking: true, reachable: null });
    const clean = (urlToTest ?? serverUrlInput).trim().replace(/\/+$/, '');
    const res = await checkOnlineServerHealth(clean || undefined);
    setHealthState({
      checking: false,
      reachable: res.reachable,
      latencyMs: res.latencyMs,
      error: res.error,
    });
  }

  const copyValue = async (text: string, tag: string) => {
    if (!text.trim()) return;
    try {
      await navigator.clipboard.writeText(text.trim());
      setCopiedFlag(tag);
      window.setTimeout(() => setCopiedFlag(null), 2000);
    } catch {
      if (tag === 'token') {
        setTokenHint('Browser ne auto-copy roka — input mein Ctrl+C se copy karein.');
      }
    }
  };

  const handlePasteInto = async (target: 'token' | 'url') => {
    try {
      const clip = await navigator.clipboard.readText();
      if (!clip.trim()) {
        if (target === 'token') setTokenHint('Clipboard khaali hai.');
        else setUrlHint('Clipboard khaali hai.');
        return;
      }
      if (target === 'token') {
        setGhToken(clip.trim());
        setPushError('');
        setTokenHint('GitHub token paste ho gaya!');
      } else {
        setServerUrlInput(clip.trim());
        setUrlHint('URL paste ho gaya — ab Save & Test dabayein.');
      }
    } catch {
      if (target === 'token') {
        setTokenHint('Box mein click kar ke khud Paste (Ctrl+V / Long-press) karein.');
      } else {
        setUrlHint('URL box mein click kar ke Paste karein.');
      }
    }
  };

  const handleSaveServerUrl = async () => {
    const clean = serverUrlInput.trim().replace(/\/+$/, '');
    setCustomApiBaseUrl(clean);
    setUrlHint(
      clean
        ? 'Online server URL save ho gaya! Downloaded app ab is URL se online connect hogi.'
        : 'Default server URL set ho gaya.'
    );
    await handleTestServer(clean);
  };

  const handleChangeConnMode = (next: AppConnectionMode) => {
    setConnectionMode(next);
    setConnMode(next);
    if (next === 'auto') {
      void handleTestServer();
    }
  };

  const handlePushAndBuildApk = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = ghToken.trim();
    if (!token) {
      setPushError('Pehle Step 1 se GitHub Token generate karein aur Step 2 mein paste karein.');
      return;
    }

    const cleanRepo = repoName.trim() || 'bolenglish-studio';
    const liveBackend = (serverUrlInput || getResolvedLiveServerUrl()).trim().replace(/\/+$/, '');
    setPushLoading(true);
    setPushStage('prep');
    setElapsedSec(0);
    setPushError('');
    setPushResult(null);
    setBuildStatus(null);

    try {
      const prepResult = await safeFetchJson<{ error?: string } & Record<string, unknown>>(
        '/api/github-prep',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            token,
            repoName: cleanRepo,
            isPrivate,
            apiBaseUrl: liveBackend,
          }),
          signal: AbortSignal.timeout(25000),
        }
      );
      if (!prepResult.ok || !prepResult.data) {
        throw new Error(prepResult.error || 'GitHub token verify nahi hua.');
      }

      setPushStage('upload');
      const pushRes = await safeFetchJson<GitHubPushState & { error?: string }>(
        '/api/push-to-github',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            token,
            repoName: cleanRepo,
            isPrivate,
            apiBaseUrl: liveBackend,
            prep: prepResult.data,
          }),
          signal: AbortSignal.timeout(65000),
        }
      );
      if (!pushRes.ok || !pushRes.data) {
        throw new Error(pushRes.error || 'GitHub upload failed.');
      }

      setPushResult(pushRes.data);
      await fetchBuildStatus(pushRes.data.owner, pushRes.data.repo, token);
    } catch (err) {
      setPushError(
        err instanceof Error
          ? err.message
          : 'GitHub par code upload karne mein masla aaya.'
      );
    } finally {
      setPushLoading(false);
      setPushStage('idle');
    }
  };

  const handleDownloadBuiltApk = async () => {
    if (!pushResult || !buildStatus?.artifactId || !ghToken.trim()) return;
    setDownloadLoading(true);
    setPushError('');
    try {
      const res = await fetch(apiUrl('/api/github-apk-download'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: ghToken.trim(),
          owner: pushResult.owner,
          repo: pushResult.repo,
          artifactId: buildStatus.artifactId,
        }),
      });
      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errData.error || 'APK download failed.');
      }
      const blob = await res.blob();
      const cd = res.headers.get('Content-Disposition') || '';
      const nameMatch = cd.match(/filename="?([^"]+)"?/i);
      const fileName = nameMatch?.[1] || 'BolEnglish-Studio.apk';

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setPushError(
        err instanceof Error ? err.message : 'APK file download karne mein masla aaya.'
      );
    } finally {
      setDownloadLoading(false);
    }
  };

  const sizeMb = buildStatus?.artifactSizeBytes
    ? (buildStatus.artifactSizeBytes / (1024 * 1024)).toFixed(1)
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto studio-scroll rounded-2xl border border-[var(--border-hairline)] studio-surface text-slate-900 dark:text-slate-100 shadow-2xl p-5 sm:p-7 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
          <div className="space-y-1">
            <div className="text-xs font-bold text-[var(--accent-primary)]">
              APP DOWNLOAD · ONLINE + OFFLINE SYNC · GITHUB BUILDER
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              App Center &amp; Online Mode Settings
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Download ke baad app ko Online aur Offline dono tarah chalayein, ya GitHub Token generate/paste kar ke APK banayein.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close App Center"
            className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2-Tab Switch */}
        <div className="flex flex-wrap gap-1 p-1 studio-surface-muted rounded-lg border border-[var(--border-hairline)]">
          <button
            type="button"
            onClick={() => setActiveTab('online')}
            className={`flex-1 min-w-[160px] px-4 py-2 text-xs font-bold rounded-md cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 ${
              activeTab === 'online'
                ? 'studio-accent-bg text-white'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>Online + Offline &amp; Phone Install</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('github')}
            className={`flex-1 min-w-[160px] px-4 py-2 text-xs font-bold rounded-md cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 ${
              activeTab === 'github'
                ? 'studio-accent-bg text-white'
                : 'text-slate-700 dark:text-slate-300'
            }`}
          >
            <Github className="w-4 h-4" />
            <span>GitHub Token &amp; APK Builder</span>
          </button>
        </div>

        {/* TAB 1: ONLINE + OFFLINE & PWA INSTALL */}
        {activeTab === 'online' && (
          <div className="space-y-5">
            {/* Live Online / Offline Switch */}
            <div className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {connMode === 'offline' ? (
                    <WifiOff className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  ) : browserOnline ? (
                    <Wifi className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <WifiOff className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                  )}
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {connMode === 'offline'
                      ? 'Offline Only Mode Active (Data Saver)'
                      : browserOnline
                      ? 'Online Mode Ready (Auto Online + Offline Backup)'
                      : 'Internet Band Hai — Offline Book Chal Rahi Hai'}
                  </span>
                </div>

                <div className="flex items-center p-0.5 rounded-lg bg-slate-200/80 dark:bg-slate-900 border border-slate-300/60 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => handleChangeConnMode('auto')}
                    className={`px-3 py-1.5 text-xs font-bold rounded-md cursor-pointer whitespace-nowrap shrink-0 ${
                      connMode === 'auto'
                        ? 'bg-[#0284C7] text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Online (Auto)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleChangeConnMode('offline')}
                    className={`px-3 py-1.5 text-xs font-bold rounded-md cursor-pointer whitespace-nowrap shrink-0 ${
                      connMode === 'offline'
                        ? 'bg-amber-600 text-white'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Offline Only
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Download hone ke baad bhi <strong>Online (Auto)</strong> chunein: jab internet on hoga to Natural AI Voice aur Online server chalega, aur internet band hone par 4,140 words, kitabein, puzzles aur test bina ruke offline chalenge.
              </p>
            </div>

            {/* Live Server URL Configuration for Downloaded APKs/PWAs */}
            <div className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                  <Server className="w-4 h-4 text-[#0284C7]" />
                  <span>Downloaded App Ke Liye Live Online Server URL</span>
                </div>

                {healthState.checking ? (
                  <span className="text-xs text-[#0284C7] inline-flex items-center gap-1">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Checking...</span>
                  </span>
                ) : healthState.reachable === true ? (
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    ✓ Online Connected ({healthState.latencyMs}ms)
                  </span>
                ) : healthState.reachable === false ? (
                  <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                    Offline / Unreachable ({healthState.error || 'No signal'})
                  </span>
                ) : null}
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  value={serverUrlInput}
                  onChange={(e) => {
                    setServerUrlInput(e.target.value);
                    setUrlHint('');
                  }}
                  placeholder="https://your-published-app.run.app"
                  aria-label="Live online server URL"
                  className="flex-1 min-w-0 h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-formula text-slate-900 dark:text-white"
                />
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => void handlePasteInto('url')}
                    className="h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  >
                    <ClipboardPaste className="w-3.5 h-3.5 text-[#0284C7]" />
                    <span>Paste</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void copyValue(serverUrlInput, 'url')}
                    className="h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                  >
                    {copiedFlag === 'url' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleSaveServerUrl()}
                    className="h-10 px-4 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    Save &amp; Test
                  </button>
                </div>
              </div>
              {urlHint && (
                <p className="text-xs text-[#0284C7] dark:text-[#38BDF8] font-medium">{urlHint}</p>
              )}
            </div>

            {/* Instant Phone Install (PWA) */}
            <div className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Smartphone className="w-4 h-4 text-[#0284C7]" />
                <span>Phone / Laptop Par Install Karein (Online + Offline PWA)</span>
              </div>

              {isInstalled ? (
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  ✓ BolEnglish pehle hi aapke device par installed hai aur Online + Offline dono mode mein chalti hai.
                </p>
              ) : isInstallable ? (
                <button
                  type="button"
                  onClick={() => void install()}
                  className="min-h-[42px] px-5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Abhi App Install Karein</span>
                </button>
              ) : isInIframe ? (
                <div className="space-y-2.5">
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    Preview frame ke andar install blocked hota hai — pehle browser ke naye tab mein kholein, phir <strong>Install App</strong> dabayein:
                  </p>
                  <a
                    href={typeof window !== 'undefined' ? window.location.href : '/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-lg bg-[#0284C7] text-white text-xs font-bold"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Browser Tab Mein Kholein</span>
                  </a>
                </div>
              ) : isIOS ? (
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  iPhone / iPad mein Safari ke neeche <strong>Share</strong> icon dabayein aur{' '}
                  <strong>Add to Home Screen</strong> chunein.
                </p>
              ) : (
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Chrome ke top-right <strong>3 Dots (⋮)</strong> menu se{' '}
                  <strong>&quot;Install app&quot;</strong> / <strong>&quot;Add to Home screen&quot;</strong> dabayein.
                </p>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: GITHUB TOKEN (GENERATE / COPY / PASTE) & APK BUILDER */}
        {activeTab === 'github' && (
          <div className="space-y-5">
            {/* Step 1: Generate Token */}
            <div className="p-4 sm:p-5 rounded-xl border border-[var(--border-hairline)] studio-surface-muted space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[var(--accent-primary)]">
                    STEP 1 · GITHUB TOKEN YAHAN SE GENERATE KAREIN
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Neeche button dabane par GitHub Token page khulega (<code>repo</code> aur <code>workflow</code> pehle se tick honge). Wahan green <strong>Generate token</strong> daba kar <code>ghp_...</code> code copy kar lein.
                  </p>
                </div>

                <a
                  href={GITHUB_TOKEN_CREATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-accent-bg min-h-[40px] px-4 rounded-lg text-white text-xs font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>Open GitHub Token Generator</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  readOnly
                  value={GITHUB_TOKEN_CREATE_URL}
                  aria-label="GitHub token generator link"
                  className="flex-1 min-w-0 h-9 px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-bg)] text-[11px] font-formula text-slate-700 dark:text-slate-200"
                />
                <button
                  type="button"
                  onClick={() => void copyValue(GITHUB_TOKEN_CREATE_URL, 'gen-link')}
                  className="h-9 px-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-bg)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedFlag === 'gen-link' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Link Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Step 2: Copy / Paste Token & Push */}
            <form
              onSubmit={(e) => void handlePushAndBuildApk(e)}
              className="p-4 sm:p-5 rounded-xl border border-[var(--border-hairline)] space-y-4"
            >
              <div className="text-xs font-bold text-[var(--accent-primary)]">
                STEP 2 · YAHAN TOKEN PASTE KAREIN AUR APK BANAYEIN
              </div>

              <div className="p-3 rounded-lg border border-[var(--border-hairline)] studio-surface-muted text-xs text-slate-600 dark:text-slate-300 space-y-1">
                <div className="font-bold text-slate-900 dark:text-white">
                  Online + Offline Dual Mode APK Auto-Setup
                </div>
                <p>
                  APK banate waqt aapka Live Server URL (<code className="font-formula text-[11px]">{(serverUrlInput || getResolvedLiveServerUrl()).trim()}</code>) automatically APK mein save ho jayega — taake phone par download ke baad bhi <strong>Online AI Voice/Call</strong> aur <strong>Offline Books/4,140 Words/50+ Tools</strong> dono chalein.
                </p>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="bolenglish-gh-token"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  GitHub Personal Access Token (ghp_... / github_pat_...)
                </label>
                <div className="flex flex-wrap sm:flex-nowrap items-stretch gap-1.5">
                  <div className="relative flex-1 min-w-[200px]">
                    <input
                      id="bolenglish-gh-token"
                      type={showToken ? 'text' : 'password'}
                      value={ghToken}
                      onChange={(e) => {
                        setGhToken(e.target.value);
                        setPushError('');
                        setTokenHint('');
                      }}
                      placeholder="ghp_xxxxxxxxxxxx"
                      autoComplete="off"
                      className="w-full h-10 pl-3 pr-9 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-formula text-slate-900 dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowToken((v) => !v)}
                      aria-label={showToken ? 'Hide token' : 'Show token'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handlePasteInto('token')}
                    className="h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <ClipboardPaste className="w-3.5 h-3.5 text-[#0284C7]" />
                    <span>Paste</span>
                  </button>

                  <button
                    type="button"
                    disabled={!ghToken.trim()}
                    onClick={() => void copyValue(ghToken, 'token')}
                    className="h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 disabled:opacity-45 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedFlag === 'token' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#0284C7]" />
                        <span>Copy Token</span>
                      </>
                    )}
                  </button>
                </div>
                {tokenHint && (
                  <p className="text-xs text-[#0284C7] dark:text-[#38BDF8] font-medium">
                    {tokenHint}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
                <div className="space-y-1.5">
                  <label
                    htmlFor="bolenglish-repo-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    GitHub Repository Name
                  </label>
                  <input
                    id="bolenglish-repo-name"
                    type="text"
                    value={repoName}
                    onChange={(e) => setRepoName(e.target.value)}
                    placeholder="bolenglish-studio"
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-formula text-slate-900 dark:text-white"
                  />
                </div>

                <label className="inline-flex items-center gap-2 h-10 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPrivate}
                    onChange={(e) => setIsPrivate(e.target.checked)}
                    className="accent-[#0284C7]"
                  />
                  <span>Private Repo Banayein</span>
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <a
                  href={apiUrl('/api/export-project-zip')}
                  download="BolEnglish-Studio-Source.zip"
                  className="min-h-[42px] px-4 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Source ZIP</span>
                </a>

                <button
                  type="submit"
                  disabled={pushLoading}
                  className="min-h-[42px] px-5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] disabled:opacity-60 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {pushLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>
                        {pushStage === 'prep'
                          ? `Verify (${formatElapsed(elapsedSec)})...`
                          : `Uploading (${formatElapsed(elapsedSec)})...`}
                      </span>
                    </>
                  ) : (
                    <>
                      <UploadCloud className="w-4 h-4" />
                      <span>Push &amp; Build Android APK</span>
                    </>
                  )}
                </button>
              </div>

              {pushError && (
                <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
                  {pushError}
                </div>
              )}

              {pushResult && (
                <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1 text-xs">
                      <div className="font-bold text-emerald-800 dark:text-emerald-300 inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          Upload Complete: {pushResult.owner}/{pushResult.repo}
                        </span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300">
                        {buildStatus?.artifactId
                          ? `APK Taiyar Hai! (${sizeMb ? `${sizeMb} MB` : 'Signed APK'})`
                          : `Cloud par APK ban rahi hai (${formatElapsed(elapsedSec)}) — ${
                              buildStatus?.currentStepName || 'Starting GitHub workflow...'
                            }`}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={statusLoading}
                      onClick={() =>
                        void fetchBuildStatus(pushResult.owner, pushResult.repo, ghToken.trim())
                      }
                      className="h-8 px-2.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0"
                    >
                      <RefreshCw className={`w-3 h-3 ${statusLoading ? 'animate-spin' : ''}`} />
                      <span>Check</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {buildStatus?.artifactId && (
                      <button
                        type="button"
                        disabled={downloadLoading}
                        onClick={() => void handleDownloadBuiltApk()}
                        className="min-h-[40px] px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
                      >
                        {downloadLoading ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Package className="w-4 h-4" />
                        )}
                        <span>Download BolEnglish.apk</span>
                      </button>
                    )}

                    <a
                      href={buildStatus?.runUrl || pushResult.actionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[38px] px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold inline-flex items-center gap-1.5"
                    >
                      <span>GitHub Actions</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
