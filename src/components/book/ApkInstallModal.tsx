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
  FolderGit2,
  KeyRound,
  Loader2,
  Package,
  RefreshCw,
  Smartphone,
  WifiOff,
  X,
} from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../../hooks/usePWAInstall';
import { apiUrl, safeFetchJson } from '../../lib/apiBase';

interface ApkInstallModalProps {
  isOpen: boolean;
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

const DEFAULT_SHARED_URL =
  'https://ais-pre-b72ybk6np22imhvmupgq6b-769945232374.asia-northeast1.run.app';

const GITHUB_TOKEN_CREATE_URL =
  'https://github.com/settings/tokens/new?scopes=repo,workflow&description=SpeakUp-Android-APK-Builder';

function formatElapsed(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const OfflineStatusBanner: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-16 left-4 z-40 flex items-center gap-2 rounded-xl bg-[#B45309] px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
      <WifiOff className="w-3.5 h-3.5" />
      <span>Offline Mode — SpeakUp offline chal rahi hai</span>
    </div>
  );
};

export const ApkInstallModal: React.FC<ApkInstallModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [copiedKey, setCopiedKey] = useState<'url' | 'cmd' | null>(null);

  // GitHub Token -> Build -> Download APK state (kept in memory only)
  const [ghToken, setGhToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [repoName, setRepoName] = useState('speakup-english-book');
  const [pushLoading, setPushLoading] = useState(false);
  const [pushStage, setPushStage] = useState<'idle' | 'prep' | 'upload'>('idle');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [pushError, setPushError] = useState('');
  const [pushResult, setPushResult] = useState<GitHubPushState | null>(null);
  const [buildStatus, setBuildStatus] = useState<GitHubBuildStatusState | null>(null);
  const [statusLoading, setStatusLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);

  const liveUrl =
    typeof window !== 'undefined' &&
    window.location.origin &&
    !window.location.origin.includes('localhost') &&
    !window.location.origin.includes('127.0.0.1')
      ? window.location.origin
      : DEFAULT_SHARED_URL;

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

  // Live elapsed timer while uploading or cloud-compiling APK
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

  // Auto-poll GitHub Actions build every 5 seconds until completed
  useEffect(() => {
    if (!isOpen || !pushResult || !ghToken.trim()) return;
    if (buildStatus?.status === 'completed' && buildStatus.artifactId) return;

    const timer = window.setInterval(() => {
      void fetchBuildStatus(pushResult.owner, pushResult.repo, ghToken);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isOpen, pushResult, ghToken, buildStatus?.status, buildStatus?.artifactId]);

  if (!isOpen) return null;

  const copyText = async (text: string, key: 'url' | 'cmd') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handlePasteToken = async () => {
    try {
      const clip = await navigator.clipboard.readText();
      if (clip.trim()) {
        setGhToken(clip.trim());
        setPushError('');
      }
    } catch {
      setPushError('Browser ne auto-paste block kiya hai — box mein click karke khud Paste karein.');
    }
  };

  const handlePushAndBuildApk = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = ghToken.trim();
    if (!token) {
      setPushError('Pehle Step 1 se GitHub Token generate karein aur yahan paste karein.');
      return;
    }

    const cleanRepo = repoName.trim() || 'bolo-english-book';
    setPushLoading(true);
    setPushStage('prep');
    setElapsedSec(0);
    setPushError('');
    setPushResult(null);
    setBuildStatus(null);

    try {
      // Stage 1: Verify token & create repo (~1-2 seconds)
      const prepResult = await safeFetchJson<{ error?: string } & Record<string, unknown>>(
        '/api/github-prep',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            token,
            repoName: cleanRepo,
            isPrivate: false,
          }),
          signal: AbortSignal.timeout(25000),
        }
      );
      if (!prepResult.ok || !prepResult.data) {
        throw new Error(prepResult.error || 'GitHub token verify nahi hua.');
      }

      // Stage 2: Fast packfile upload of active Bolo files (~4-8 seconds)
      setPushStage('upload');
      const pushRes = await safeFetchJson<GitHubPushState & { error?: string }>(
        '/api/push-to-github',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            token,
            repoName: cleanRepo,
            isPrivate: false,
            prep: prepResult.data,
          }),
          signal: AbortSignal.timeout(65000),
        }
      );
      if (!pushRes.ok || !pushRes.data) {
        throw new Error(pushRes.error || 'GitHub push failed.');
      }

      setPushResult(pushRes.data);
      await fetchBuildStatus(pushRes.data.owner, pushRes.data.repo, token);
    } catch (err) {
      if (err instanceof Error && err.name === 'TimeoutError') {
        setPushError(
          'GitHub server ne jawab dene mein zyada waqt liya — dobara "Build & APK Banayein" dabayein.'
        );
      } else {
        setPushError(
          err instanceof Error
            ? err.message
            : 'GitHub par code upload karne mein masla aaya.'
        );
      }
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
      const fileName = nameMatch?.[1] || 'SpeakUp-English.apk';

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
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto book-scroll rounded-2xl border border-[#CBD5E1] dark:border-[#1E293B] bg-[#FFFCF5] dark:bg-[#151923] text-[#0F172A] dark:text-[#F8FAFC] shadow-2xl p-5 sm:p-6 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E2E8F0] dark:border-[#1E293B]">
          <div className="flex items-center gap-3">
            <img
              src="/src/assets/images/speakup_3d_app_icon_1797245363053.jpg"
              alt="SpeakUp 3D Icon"
              className="w-11 h-11 rounded-xl border border-[#0EA5E9]/50 shrink-0 object-cover"
            />
            <div>
              <h2 className="font-book text-xl font-bold text-[#0F172A] dark:text-[#FFFCF5]">
                GitHub APK Download &amp; Phone Install
              </h2>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                GitHub Token generate karke yahin paste karein aur SpeakUp ki asli .apk file download karein
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close APK modal"
            className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg hover:bg-[#E5E9F0] dark:hover:bg-[#1E293B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Option 1: GitHub Token Generate -> Paste -> Download .APK */}
        <div className="rounded-xl border-2 border-[#1E40AF]/35 dark:border-[#60A5FA]/35 bg-[#EFF6FF]/75 dark:bg-[#172554]/60 p-4 space-y-3.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-[#1E40AF] dark:text-[#60A5FA]" />
              <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#FFFCF5]">
                GitHub Token Se Direct .APK File Download Karein
              </h3>
            </div>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#1E40AF] text-white">
              Real Android APK
            </span>
          </div>

          {/* Step 1: Generate GitHub Token */}
          <div className="rounded-lg border border-[#BFDBFE] dark:border-[#1E40AF] bg-white dark:bg-[#0F172A] p-3 space-y-2">
            <p className="text-xs font-bold text-[#0F172A] dark:text-[#FFFCF5]">
              Step 1: GitHub Token Generate Karein
            </p>
            <p className="text-[11px] text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              Neeche button dabayein — GitHub khul jayega jahan <strong>repo</strong> aur <strong>workflow</strong> pehle se tick honge. Bas neeche green <strong>&quot;Generate token&quot;</strong> button dabaa kar code copy kar lein.
            </p>
            <a
              href={GITHUB_TOKEN_CREATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[38px] px-4 py-2 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] dark:bg-[#F59E0B] dark:hover:bg-[#D97706] text-white dark:text-[#0F172A] text-xs font-bold transition-colors"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>GitHub Token Generate Karein</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Step 2: Paste Token Right Below & Push/Build */}
          <form onSubmit={handlePushAndBuildApk} className="rounded-lg border border-[#BFDBFE] dark:border-[#1E40AF] bg-white dark:bg-[#0F172A] p-3 space-y-2.5">
            <p className="text-xs font-bold text-[#0F172A] dark:text-[#FFFCF5]">
              Step 2: Apna GitHub Token Yahan Paste Karein
            </p>

            <div className="flex items-center gap-1.5">
              <div className="relative flex-1">
                <input
                  type={showToken ? 'text' : 'password'}
                  value={ghToken}
                  onChange={(e) => {
                    setGhToken(e.target.value);
                    setPushError('');
                  }}
                  placeholder="ghp_xxxxxxxxxxxx ya github_pat_..."
                  aria-label="Paste GitHub Personal Access Token"
                  autoComplete="off"
                  className="w-full h-10 pl-3 pr-9 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#FFFCF5] dark:bg-[#151923] text-xs font-formula text-[#0F172A] dark:text-[#FFFCF5] focus:outline-none focus:border-[#1E40AF]"
                />
                <button
                  type="button"
                  onClick={() => setShowToken((v) => !v)}
                  aria-label={showToken ? 'Hide token' : 'Show token'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
                >
                  {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <button
                type="button"
                onClick={handlePasteToken}
                className="h-10 px-3 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                <ClipboardPaste className="w-3.5 h-3.5 text-[#1E40AF] dark:text-[#60A5FA]" />
                <span>Paste</span>
              </button>
            </div>

            {ghToken.trim().length > 10 && !pushLoading && !pushResult && (
              <p className="text-[11px] font-semibold text-[#15803D] dark:text-[#4ADE80]">
                ✓ Token paste ho gaya — ab neeche &quot;Build &amp; APK Banayein&quot; button dabayein.
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={repoName}
                onChange={(e) => setRepoName(e.target.value)}
                placeholder="bolo-english-book"
                aria-label="GitHub repository name"
                className="sm:w-44 h-10 px-3 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#FFFCF5] dark:bg-[#151923] text-xs font-formula text-[#0F172A] dark:text-[#FFFCF5]"
              />
              <button
                type="submit"
                disabled={pushLoading}
                className="flex-1 min-h-[40px] px-4 py-2 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] disabled:opacity-60 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {pushLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>
                      {pushStage === 'prep'
                        ? `1/2 Token Verify Ho Raha Hai (${formatElapsed(elapsedSec)})...`
                        : `2/2 Files Upload Ho Rahi Hain (${formatElapsed(elapsedSec)})...`}
                    </span>
                  </>
                ) : (
                  <>
                    <Package className="w-4 h-4" />
                    <span>Step 3: Build &amp; APK Banayein</span>
                  </>
                )}
              </button>
            </div>

            {pushLoading && (
              <div className="rounded-md bg-[#EFF6FF] dark:bg-[#1E293B] px-3 py-2 text-[11px] text-[#1E40AF] dark:text-[#93C5FD] space-y-1">
                <p className="font-semibold">
                  {pushStage === 'prep'
                    ? '• Step 1: GitHub account aur repo check ho raha hai (1–2 sec)...'
                    : '• Step 2: Sirf Bolo book ki zaroori files GitHub par upload ho rahi hain (5–10 sec)...'}
                </p>
              </div>
            )}

            {pushError && (
              <p className="text-xs font-medium text-[#DC2626] dark:text-[#FB7185] leading-snug">
                {pushError}
              </p>
            )}
          </form>

          {/* Step 3 Live GitHub Build Monitor & Direct APK Download */}
          {pushResult && (
            <div
              className={`rounded-lg border p-3.5 space-y-2.5 ${
                buildStatus?.status === 'completed' && buildStatus.conclusion !== 'success'
                  ? 'border-[#FECACA] dark:border-[#9F1239] bg-[#FEF2F2] dark:bg-[#3B1119]/50'
                  : 'border-[#86EFAC] dark:border-[#166534] bg-[#F0FDF4] dark:bg-[#0B2214]/60'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1 text-xs min-w-0 flex-1">
                  <p
                    className={`font-bold inline-flex items-center gap-1.5 ${
                      buildStatus?.status === 'completed' && buildStatus.conclusion !== 'success'
                        ? 'text-[#DC2626] dark:text-[#FB7185]'
                        : 'text-[#15803D] dark:text-[#4ADE80]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      Upload Mukammal! ({pushResult.owner}/{pushResult.repo})
                    </span>
                  </p>
                  <p className="text-[11px] text-[#334155] dark:text-[#CBD5E1]">
                    {buildStatus?.artifactId
                      ? `APK Taiyar Hai! (${sizeMb ? `${sizeMb} MB` : 'Signed APK'})`
                      : buildStatus?.status === 'completed' && buildStatus.conclusion !== 'success'
                        ? `Build fail hui (${buildStatus.failedStepName || buildStatus.conclusion || 'error'}) — dubara "Build & APK Banayein" dabayein ya GitHub Actions dekhein.`
                        : `Cloud par Android APK ban rahi hai (${formatElapsed(elapsedSec)}) — ${
                            buildStatus?.currentStepName || 'GitHub build shuru ho rahi hai...'
                          }`}
                  </p>

                  {!buildStatus?.artifactId && buildStatus?.status !== 'completed' && (
                    <div className="pt-1 space-y-1">
                      <div className="h-1.5 w-full rounded-full bg-white/90 dark:bg-[#0F172A] overflow-hidden border border-[#86EFAC]/60">
                        <div
                          className="h-full bg-[#15803D] dark:bg-[#4ADE80] transition-all duration-500"
                          style={{
                            width: `${Math.max(
                              12,
                              Math.round(
                                ((buildStatus?.completedSteps || 1) /
                                  (buildStatus?.totalSteps || 10)) *
                                  100
                              )
                            )}%`,
                          }}
                        />
                      </div>
                      <p className="text-[10px] text-[#475569] dark:text-[#94A3B8]">
                        Step {buildStatus?.completedSteps ?? 0} / {buildStatus?.totalSteps ?? 10} · Har 5 sec mein auto-update ho raha hai (aam taur par 2–3 minute lagte hain).
                      </p>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    fetchBuildStatus(pushResult.owner, pushResult.repo, ghToken.trim())
                  }
                  disabled={statusLoading}
                  className="h-8 px-2.5 rounded-md border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <RefreshCw className={`w-3 h-3 ${statusLoading ? 'animate-spin' : ''}`} />
                  <span>Check</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {buildStatus?.artifactId && (
                  <button
                    type="button"
                    onClick={handleDownloadBuiltApk}
                    disabled={downloadLoading}
                    className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    {downloadLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Download className="w-4 h-4" />
                    )}
                    <span>SpeakUp-English.apk Download Karein</span>
                  </button>
                )}

                <a
                  href={buildStatus?.runUrl || pushResult.actionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-xs font-semibold text-[#0F172A] dark:text-[#FFFCF5]"
                >
                  <span>GitHub Actions Kholein</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Option 2: Instant Phone Install (Offline PWA) */}
        <div className="rounded-xl border border-[#CBD5E1] dark:border-[#1E293B] bg-white/95 dark:bg-[#19202D] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-[#1E40AF] dark:text-[#60A5FA]" />
              <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#FFFCF5]">
                Bina Token Ke: Phone Mein Seedha Install Karein (Offline App)
              </h3>
            </div>
          </div>

          {isInstalled ? (
            <p className="text-xs font-medium text-[#15803D] dark:text-[#4ADE80]">
              Shabash! SpeakUp app pehle hi aapke phone par install hai aur offline kaam karti hai.
            </p>
          ) : isInstallable ? (
            <button
              type="button"
              onClick={install}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs sm:text-sm font-semibold cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Abhi Phone App Install Karein</span>
            </button>
          ) : isIOS ? (
            <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              iPhone / iPad mein Safari ke neeche <strong>Share</strong> dabayein, phir <strong>Add to Home Screen</strong> chunein.
            </p>
          ) : (
            <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
              Android Chrome mein upar <strong>3 Dots (⋮)</strong> menu khol kar <strong>&quot;Install app&quot;</strong> dabayein — bina token ke offline phone app ban jayegi.
            </p>
          )}
        </div>

        {/* Option 3: Quick PWABuilder Link */}
        <div className="rounded-xl border border-[#CBD5E1] dark:border-[#1E293B] bg-white/95 dark:bg-[#19202D] p-4 space-y-2.5">
          <p className="text-xs font-bold text-[#0F172A] dark:text-[#FFFCF5]">
            Alternative: PWABuilder Se 1-Minute APK
          </p>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={liveUrl}
              aria-label="Live app URL for APK builder"
              className="flex-1 min-w-0 h-9 px-2.5 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#FFFCF5] dark:bg-[#0F172A] text-xs font-formula text-[#0F172A] dark:text-[#E2E8F0]"
            />
            <button
              type="button"
              onClick={() => copyText(liveUrl, 'url')}
              className="h-9 px-3 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              {copiedKey === 'url' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#15803D]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
            <a
              href={`https://www.pwabuilder.com/?url=${encodeURIComponent(liveUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-3 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A] text-xs font-bold inline-flex items-center gap-1 shrink-0"
            >
              <span>PWABuilder</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
