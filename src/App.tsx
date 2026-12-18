import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Compass,
  Eye,
  Github,
  Layers,
  Lock,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { DEFAULT_THEME_CONFIG, THEME_PRESETS, type PhoneAppItem } from './data/themePresets';
import type { ThemeConfig, ThemePresetId } from './types/theme';
import { SparkPhoneSimulator } from './components/studio/SparkPhoneSimulator';
import { ThemeCustomizerPanel } from './components/studio/ThemeCustomizerPanel';
import { SetupGuideModal } from './components/studio/SetupGuideModal';
import { FullScreenPreviewModal } from './components/studio/FullScreenPreviewModal';
import { GitHubApkModal } from './components/studio/GitHubApkModal';
import { ThreePopOutLayer, type ThreePopOutHandle } from './components/studio/ThreePopOutLayer';
import {
  exportAmoledWallpaperPng,
  exportCharacterCutoutPng,
  renderAmoledWallpaperDataUrl,
  renderCharacterCutoutDataUrl,
  renderCompositeWallpaperDataUrl,
} from './lib/themeExporter';
import {
  applyWallpaperToAndroid,
  fetchInstalledAndroidApps,
  hasAndroidOverlayPermission,
  isAndroidOverAppsOverlayRunning,
  isNativeAndroidApp,
  launchNativeLiveWallpaper,
  openAndroidDefaultLauncherSettings,
  requestAndroidOverlayPermission,
  saveNativeThemeAssets,
  startAndroidOverAppsOverlay,
  stopAndroidOverAppsOverlay,
} from './lib/nativeAndroidBridge';

const STORAGE_KEY = 'spark3d_tecno_theme_config_v2';

function loadSavedConfig(): ThemeConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_THEME_CONFIG;
    return { ...DEFAULT_THEME_CONFIG, ...(JSON.parse(raw) as Partial<ThemeConfig>) };
  } catch {
    return DEFAULT_THEME_CONFIG;
  }
}

export function App() {
  const [config, setConfig] = useState<ThemeConfig>(() => loadSavedConfig());
  const [guideOpen, setGuideOpen] = useState(false);
  const [apkModalOpen, setApkModalOpen] = useState(false);
  const [fullScreenOpen, setFullScreenOpen] = useState(false);
  const [gyroActive, setGyroActive] = useState(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);
  const [applyingAction, setApplyingAction] = useState<string | null>(null);
  const [isNativeAndroid] = useState<boolean>(() => isNativeAndroidApp());
  const [overAppsActive, setOverAppsActive] = useState<boolean>(() =>
    isAndroidOverAppsOverlayRunning()
  );
  const [installedApps, setInstalledApps] = useState<PhoneAppItem[]>(() =>
    isNativeAndroidApp() ? fetchInstalledAndroidApps() : []
  );

  const threeRef = useRef<ThreePopOutHandle | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore quota errors on very large custom image uploads
    }
  }, [config]);

  const showToast = useCallback((msg: string, duration = 3400) => {
    setExportMessage(msg);
    window.setTimeout(() => {
      setExportMessage((curr) => (curr === msg ? null : curr));
    }, duration);
  }, []);

  // Sync overlay running status when returning from Android system settings
  useEffect(() => {
    if (!isNativeAndroid) return;
    const onFocus = () => {
      setOverAppsActive(isAndroidOverAppsOverlayRunning());
    };
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
  }, [isNativeAndroid]);

  const syncAssetsToAndroidStore = useCallback(async (): Promise<boolean> => {
    const [wallpaperUrl, charUrl] = await Promise.all([
      renderAmoledWallpaperDataUrl(config),
      renderCharacterCutoutDataUrl(config),
    ]);
    return saveNativeThemeAssets({
      wallpaperDataUrl: wallpaperUrl || '',
      characterDataUrl: charUrl || '',
      accentHex: config.accentColor,
      scale: config.characterScale,
      offsetX: config.characterOffsetX,
      offsetY: config.characterOffsetY,
      depth: config.popOutDepth,
      overlayOpacity: config.overlayOpacity,
      particleEffect: config.particleEffect,
      includeCharacterInWallpaper: true,
    });
  }, [config]);

  // If the floating Over-Apps overlay is active on Android and the user tweaks the theme, refresh live
  useEffect(() => {
    if (!isNativeAndroid || !overAppsActive) return;
    const timer = window.setTimeout(() => {
      void syncAssetsToAndroidStore();
    }, 320);
    return () => window.clearTimeout(timer);
  }, [isNativeAndroid, overAppsActive, syncAssetsToAndroidStore]);

  function updateConfig(patch: Partial<ThemeConfig>) {
    setConfig((prev) => ({ ...prev, ...patch }));
  }

  function selectPreset(id: ThemePresetId) {
    const preset = THEME_PRESETS.find((p) => p.id === id);
    if (!preset) return;
    setConfig((prev) => ({
      ...prev,
      presetId: preset.id,
      backdropPresetId: preset.id,
      customBackdropDataUrl: null,
      customOverlayDataUrl: null,
      accentColor: preset.defaultAccent,
      characterScale: preset.defaultScale,
      characterOffsetX: preset.defaultOffsetX,
      characterOffsetY: preset.defaultOffsetY,
      popOutDepth: preset.defaultPopOutDepth,
      particleEffect: preset.defaultParticleEffect,
    }));
  }

  function resetCurrent() {
    const preset = THEME_PRESETS.find((p) => p.id === config.presetId) || THEME_PRESETS[0];
    setConfig({
      ...DEFAULT_THEME_CONFIG,
      presetId: preset.id,
      backdropPresetId: preset.id,
      accentColor: preset.defaultAccent,
      characterScale: preset.defaultScale,
      characterOffsetX: preset.defaultOffsetX,
      characterOffsetY: preset.defaultOffsetY,
      popOutDepth: preset.defaultPopOutDepth,
      particleEffect: preset.defaultParticleEffect,
    });
  }

  async function handleToggleGyro() {
    if (gyroActive) {
      setGyroActive(false);
      return;
    }
    const devOrient = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };
    if (devOrient && typeof devOrient.requestPermission === 'function') {
      try {
        const res = await devOrient.requestPermission();
        if (res === 'granted') {
          setGyroActive(true);
        }
      } catch {
        setGyroActive(false);
      }
    } else {
      setGyroActive(true);
    }
  }

  async function handleApplyLiveWallpaper() {
    if (!isNativeAndroid) {
      setApkModalOpen(true);
      return;
    }
    setApplyingAction('live');
    try {
      await syncAssetsToAndroidStore();
      const opened = launchNativeLiveWallpaper();
      showToast(
        opened
          ? 'Tap "Set wallpaper" to apply 3D parallax to your real phone!'
          : 'Could not open Android Live Wallpaper picker'
      );
    } finally {
      setApplyingAction(null);
    }
  }

  async function handleToggleOverAppsOverlay() {
    if (!isNativeAndroid) {
      setApkModalOpen(true);
      return;
    }
    if (overAppsActive) {
      stopAndroidOverAppsOverlay();
      setOverAppsActive(false);
      showToast('Floating Over-Apps 3D character turned off');
      return;
    }

    if (!hasAndroidOverlayPermission()) {
      requestAndroidOverlayPermission();
      showToast('Allow "Display over other apps" for Spark3D, then tap again', 4500);
      return;
    }

    setApplyingAction('overlay');
    try {
      await syncAssetsToAndroidStore();
      const started = startAndroidOverAppsOverlay();
      setOverAppsActive(started);
      showToast(
        started
          ? '3D character is now floating over your real phone apps!'
          : 'Could not start Over-Apps overlay — verify overlay permission'
      );
    } finally {
      setApplyingAction(null);
    }
  }

  async function handleApplyOrDownloadWallpaper() {
    if (isNativeAndroid) {
      setApplyingAction('static');
      try {
        const charUrl = await renderCharacterCutoutDataUrl(config);
        const compositeUrl = await renderCompositeWallpaperDataUrl(config, charUrl);
        const applied = compositeUrl ? applyWallpaperToAndroid(compositeUrl, 'both') : false;
        showToast(
          applied
            ? 'Applied 3D wallpaper to your real Home & Lock Screen!'
            : 'Could not set wallpaper — check permissions'
        );
      } finally {
        setApplyingAction(null);
      }
    } else {
      const ok = await exportAmoledWallpaperPng(config);
      showToast(ok ? 'Downloaded 1080×2436 AMOLED Wallpaper' : 'Wallpaper export failed');
    }
  }

  async function handleExportCutout() {
    const ok = await exportCharacterCutoutPng(config, () =>
      threeRef.current?.captureTransparentPng() ?? null
    );
    showToast(ok ? 'Downloaded transparent 3D overlay PNG' : '3D PNG capture unavailable');
  }

  function handleSyncPhoneApps() {
    const apps = fetchInstalledAndroidApps();
    setInstalledApps(apps);
    showToast(
      apps.length > 0 ? `Synced ${apps.length} installed phone apps` : 'No installed apps returned'
    );
  }

  function handleOpenLauncherSettings() {
    openAndroidDefaultLauncherSettings();
  }

  const activePreset = THEME_PRESETS.find((p) => p.id === config.presetId) || THEME_PRESETS[0];
  const backdropPreset =
    THEME_PRESETS.find((p) => p.id === config.backdropPresetId) || activePreset;
  const activeBackdropUrl = config.customBackdropDataUrl || backdropPreset.backdropUrl;

  return (
    <div className="min-h-screen flex flex-col bg-[#090B0E] text-[#F4F6F8]">
      {/* Strictly 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#090B0E]/90 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <span className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0">
            Spark3D Studio
          </span>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary studio navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => updateConfig({ screenMode: 'home' })}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                config.screenMode === 'home' ? 'text-white' : 'text-[#94A0B2] hover:text-white'
              }`}
            >
              Home Screen
            </button>
            <button
              type="button"
              onClick={() => updateConfig({ screenMode: 'lock' })}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                config.screenMode === 'lock' ? 'text-white' : 'text-[#94A0B2] hover:text-white'
              }`}
            >
              Lock Screen
            </button>
            <button
              type="button"
              onClick={() => updateConfig({ screenMode: 'exploded' })}
              className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                config.screenMode === 'exploded' ? 'text-white' : 'text-[#94A0B2] hover:text-white'
              }`}
            >
              3D Layers
            </button>
            {!isNativeAndroid && (
              <button
                type="button"
                onClick={() => setApkModalOpen(true)}
                className="text-[#94A0B2] hover:text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                Build Android APK
              </button>
            )}
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="text-[#94A0B2] hover:text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              Setup Guide
            </button>
          </nav>

          {/* Zone 3: Single Primary Action CTA */}
          <button
            type="button"
            onClick={() =>
              isNativeAndroid ? void handleApplyLiveWallpaper() : setFullScreenOpen(true)
            }
            className="min-h-[38px] px-4 rounded-lg bg-white text-[#090B0E] hover:bg-slate-200 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            {isNativeAndroid ? 'Apply Live 3D' : 'Full-Screen Test'}
          </button>
        </div>
      </header>

      {/* Main Studio Workspace */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-6">
        {/* Studio Header & Quick Actions Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs text-[#94A0B2] font-mono-num">
              Tecno Spark 30 Pro · 6.78&quot; AMOLED 120Hz · 1080 × 2436
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              {isNativeAndroid
                ? 'Apply Real 3D Themes To Your Phone'
                : '3D Pop-Out AMOLED Theme Studio'}
            </h1>
            <p className="text-sm text-[#94A0B2]">
              {isNativeAndroid
                ? 'Pick any 8K character or upload your photo, then set it directly as your real Live 3D Parallax Wallpaper or float it over your real Tecno apps.'
                : 'Design 3D characters that float over your real Tecno Spark 30 Pro apps, upload custom photos, and build your installable Android APK with your GitHub token.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleGyro}
              className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border cursor-pointer transition-colors ${
                gyroActive
                  ? 'bg-white text-[#090B0E] border-white'
                  : 'bg-[#11141A] text-white border-white/10 hover:border-white/25'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{gyroActive ? 'Gyro Active' : 'Enable Gyro'}</span>
            </button>

            {isNativeAndroid ? (
              <button
                type="button"
                onClick={() => setFullScreenOpen(true)}
                className="min-h-[40px] px-3.5 rounded-lg bg-[#151A24] hover:bg-[#1C2330] border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Real 3D Home</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setApkModalOpen(true)}
                className="min-h-[40px] px-3.5 rounded-lg bg-[#151A24] hover:bg-[#1C2330] border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Get Android APK</span>
              </button>
            )}
          </div>
        </div>

        {/* Two-Column Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_480px] gap-6 sm:gap-8 items-start">
          {/* Left: Real Native Phone Theme Card on Android APK, or Phone Simulator on Desktop */}
          {isNativeAndroid ? (
            <section
              aria-label="Active 3D Theme Card"
              className="bg-[#0D1015] border border-white/[0.08] rounded-2xl overflow-hidden flex flex-col"
            >
              {/* Live Frameless 3D Backdrop + Character Stage (NO fake phone bezel!) */}
              <div className="relative w-full h-[360px] sm:h-[440px] bg-black overflow-hidden">
                <img
                  src={activeBackdropUrl}
                  alt={backdropPreset.name}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover opacity-90"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background: `radial-gradient(circle at 50% 48%, ${config.accentColor}22, transparent 62%), linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 45%, rgba(9,11,14,0.95) 100%)`,
                  }}
                />
                <ThreePopOutLayer
                  ref={threeRef}
                  presetId={config.presetId}
                  accentColor={config.accentColor}
                  popOutDepth={config.popOutDepth}
                  scale={config.characterScale}
                  offsetX={config.characterOffsetX}
                  offsetY={config.characterOffsetY}
                  tiltX={0}
                  tiltY={0}
                  particleDensity={config.particleDensity}
                  particleEffect={config.particleEffect}
                  autoFloat={config.autoFloat}
                  isOverApps
                  customOverlayDataUrl={config.customOverlayDataUrl}
                  customOverlayMode={config.customOverlayMode}
                  customOverlayBlendDark={config.customOverlayBlendDark}
                />

                <div className="absolute bottom-4 inset-x-4 z-40 flex items-end justify-between gap-3 pointer-events-none">
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono-num text-white/70">
                      Active 3D Theme · {config.particleEffect}
                    </p>
                    <h2 className="font-display text-lg font-bold text-white truncate">
                      {config.customOverlayDataUrl ? 'Custom 3D Photo' : activePreset.name}
                    </h2>
                  </div>
                  <span
                    className="w-3 h-3 rounded-full shrink-0 mb-1"
                    style={{ backgroundColor: config.accentColor }}
                  />
                </div>
              </div>

              {/* Instant Real-Phone Apply Actions right below the live render */}
              <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-[#0B0E13] border-t border-white/[0.06]">
                <button
                  type="button"
                  disabled={Boolean(applyingAction)}
                  onClick={() => void handleApplyLiveWallpaper()}
                  className="min-h-[44px] px-4 rounded-xl bg-white text-[#090B0E] hover:bg-slate-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>Set Live 3D Wallpaper</span>
                </button>
                <button
                  type="button"
                  disabled={Boolean(applyingAction)}
                  onClick={() => void handleToggleOverAppsOverlay()}
                  className={`min-h-[44px] px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer border ${
                    overAppsActive
                      ? 'bg-emerald-950/75 border-emerald-400/50 text-emerald-100'
                      : 'bg-[#171E2B] border-sky-400/35 text-sky-100'
                  }`}
                >
                  <Eye className="w-4 h-4 shrink-0" />
                  <span>{overAppsActive ? 'Stop Floating Over Apps' : 'Float 3D Over Real Apps'}</span>
                </button>
              </div>
            </section>
          ) : (
            <section
              aria-label="Tecno Spark 30 Pro Live Simulator"
              className="bg-[#0D1015] border border-white/[0.08] rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-between gap-4 min-h-[630px]"
            >
              <div className="w-full flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-[#94A0B2]">
                  <span className="font-semibold text-white">
                    {config.customOverlayDataUrl ? 'Custom 3D Upload' : activePreset.name}
                  </span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>{config.characterOverApps ? 'Foreground Over Apps' : 'Behind Apps'}</span>
                </div>

                <div className="flex items-center gap-1 p-1 rounded-lg bg-[#090B0E] border border-white/[0.07]">
                  <button
                    type="button"
                    onClick={() => updateConfig({ screenMode: 'home' })}
                    className={`min-h-[34px] px-3 rounded-md text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      config.screenMode === 'home'
                        ? 'bg-[#1B2029] text-white'
                        : 'text-[#94A0B2] hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Home</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => updateConfig({ screenMode: 'lock' })}
                    className={`min-h-[34px] px-3 rounded-md text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      config.screenMode === 'lock'
                        ? 'bg-[#1B2029] text-white'
                        : 'text-[#94A0B2] hover:text-white'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Lock</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => updateConfig({ screenMode: 'exploded' })}
                    className={`min-h-[34px] px-3 rounded-md text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      config.screenMode === 'exploded'
                        ? 'bg-[#1B2029] text-white'
                        : 'text-[#94A0B2] hover:text-white'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>3D Layers</span>
                  </button>
                </div>
              </div>

              <SparkPhoneSimulator
                config={config}
                threeRef={threeRef}
                onSelectScreenMode={(mode) => updateConfig({ screenMode: mode })}
                onUpdateConfig={updateConfig}
                gyroActive={gyroActive}
                installedApps={installedApps}
              />

              <p className="text-xs text-[#94A0B2] text-center">
                Browser preview studio · Build the Android APK to apply Live 3D Wallpaper &amp;
                Over-Apps floating characters directly onto your Tecno Spark 30 Pro.
              </p>
            </section>
          )}

          {/* Right: Customization Panel */}
          <aside aria-label="Theme Customization Controls" className="space-y-4">
            <ThemeCustomizerPanel
              config={config}
              isNativeAndroid={isNativeAndroid}
              overAppsActive={overAppsActive}
              applyingAction={applyingAction}
              onUpdateConfig={updateConfig}
              onSelectPreset={selectPreset}
              onResetCurrent={resetCurrent}
              onApplyLiveWallpaper={() => void handleApplyLiveWallpaper()}
              onToggleOverAppsOverlay={() => void handleToggleOverAppsOverlay()}
              onApplyOrDownloadWallpaper={() => void handleApplyOrDownloadWallpaper()}
              onExportCutout={() => void handleExportCutout()}
              onOpenApkBuilder={() => setApkModalOpen(true)}
              onSyncPhoneApps={handleSyncPhoneApps}
              onOpenLauncherSettings={handleOpenLauncherSettings}
              onOpenFullScreenLauncher={() => setFullScreenOpen(true)}
              exportMessage={exportMessage}
            />
          </aside>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/[0.06] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#94A0B2]">
          <span>Spark3D Launcher · Built for Tecno Spark 30 Pro (6.78&quot; 120Hz AMOLED)</span>
          <div className="flex items-center gap-4">
            {!isNativeAndroid && (
              <button
                type="button"
                onClick={() => setApkModalOpen(true)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                Build Android APK
              </button>
            )}
            <button
              type="button"
              onClick={() => setGuideOpen(true)}
              className="text-white/80 hover:text-white cursor-pointer"
            >
              Setup Guide
            </button>
          </div>
        </div>
      </footer>

      <SetupGuideModal
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        onOpenApkBuilder={() => setApkModalOpen(true)}
      />

      <GitHubApkModal open={apkModalOpen} onClose={() => setApkModalOpen(false)} />

      <FullScreenPreviewModal
        open={fullScreenOpen}
        config={config}
        threeRef={threeRef}
        gyroActive={gyroActive}
        isNativeAndroid={isNativeAndroid}
        installedApps={installedApps}
        onToggleGyro={() => void handleToggleGyro()}
        onUpdateConfig={updateConfig}
        onApplyLiveWallpaper={() => void handleApplyLiveWallpaper()}
        onClose={() => setFullScreenOpen(false)}
      />
    </div>
  );
}

export default App;
