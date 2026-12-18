import React, { useEffect, useRef, useState } from 'react';
import { Compass, Github, Layers, Lock, Smartphone } from 'lucide-react';
import { DEFAULT_THEME_CONFIG, THEME_PRESETS, type PhoneAppItem } from './data/themePresets';
import type { ThemeConfig, ThemePresetId } from './types/theme';
import { SparkPhoneSimulator } from './components/studio/SparkPhoneSimulator';
import { ThemeCustomizerPanel } from './components/studio/ThemeCustomizerPanel';
import { SetupGuideModal } from './components/studio/SetupGuideModal';
import { FullScreenPreviewModal } from './components/studio/FullScreenPreviewModal';
import { GitHubApkModal } from './components/studio/GitHubApkModal';
import type { ThreePopOutHandle } from './components/studio/ThreePopOutLayer';
import {
  exportAmoledWallpaperPng,
  exportCharacterCutoutPng,
  renderAmoledWallpaperDataUrl,
} from './lib/themeExporter';
import {
  applyWallpaperToAndroid,
  fetchInstalledAndroidApps,
  isNativeAndroidApp,
  openAndroidDefaultLauncherSettings,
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
  const [isNativeAndroid] = useState<boolean>(() => isNativeAndroidApp());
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

  async function handleApplyOrDownloadWallpaper() {
    if (isNativeAndroid) {
      const dataUrl = await renderAmoledWallpaperDataUrl(config);
      const applied = dataUrl ? applyWallpaperToAndroid(dataUrl, 'both') : false;
      setExportMessage(
        applied
          ? 'Applied to Home & Lock Screen!'
          : 'Could not set wallpaper — check permissions'
      );
    } else {
      const ok = await exportAmoledWallpaperPng(config);
      setExportMessage(ok ? 'Downloaded 1080×2436 AMOLED Wallpaper' : 'Wallpaper export failed');
    }
    window.setTimeout(() => setExportMessage(null), 3200);
  }

  function handleExportCutout() {
    const ok = exportCharacterCutoutPng(
      () => threeRef.current?.captureTransparentPng() ?? null,
      config.presetId
    );
    setExportMessage(ok ? 'Downloaded transparent 3D overlay PNG' : '3D PNG capture unavailable');
    window.setTimeout(() => setExportMessage(null), 3200);
  }

  function handleSyncPhoneApps() {
    const apps = fetchInstalledAndroidApps();
    setInstalledApps(apps);
    setExportMessage(
      apps.length > 0 ? `Synced ${apps.length} installed phone apps` : 'No installed apps returned'
    );
    window.setTimeout(() => setExportMessage(null), 3000);
  }

  function handleOpenLauncherSettings() {
    openAndroidDefaultLauncherSettings();
  }

  const activePreset = THEME_PRESETS.find((p) => p.id === config.presetId) || THEME_PRESETS[0];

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
            <button
              type="button"
              onClick={() => setApkModalOpen(true)}
              className="text-[#94A0B2] hover:text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              Build Android APK
            </button>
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
            onClick={() => setFullScreenOpen(true)}
            className="min-h-[38px] px-4 rounded-lg bg-white text-[#090B0E] hover:bg-slate-200 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            Full-Screen Test
          </button>
        </div>
      </header>

      {/* Main Studio Workspace */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Studio Header & Quick Actions Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-white/[0.08]">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs text-[#94A0B2] font-mono-num">
              Tecno Spark 30 Pro · 6.78&quot; AMOLED 120Hz · 1080 × 2436
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              Spider-Man &amp; 3D Pop-Out AMOLED Theme Studio
            </h1>
            <p className="text-sm text-[#94A0B2]">
              Customize 3D characters that float above your app icons, upload your own Spider-Man
              photos, or build the installable Android Launcher APK with your GitHub token.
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

            {!isNativeAndroid && (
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
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_480px] gap-8 items-start">
          {/* Left: Live Tecno Spark 30 Pro 3D Stage */}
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
              Tilt the phone to test 3D parallax, tap any app icon underneath, or open the App Drawer
              from the widget grid icon.
            </p>
          </section>

          {/* Right: Customization Panel */}
          <aside aria-label="Theme Customization Controls" className="space-y-4">
            <ThemeCustomizerPanel
              config={config}
              isNativeAndroid={isNativeAndroid}
              onUpdateConfig={updateConfig}
              onSelectPreset={selectPreset}
              onResetCurrent={resetCurrent}
              onApplyOrDownloadWallpaper={() => void handleApplyOrDownloadWallpaper()}
              onExportCutout={handleExportCutout}
              onOpenApkBuilder={() => setApkModalOpen(true)}
              onSyncPhoneApps={handleSyncPhoneApps}
              onOpenLauncherSettings={handleOpenLauncherSettings}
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
            <button
              type="button"
              onClick={() => setApkModalOpen(true)}
              className="text-white/80 hover:text-white cursor-pointer"
            >
              Build Android APK
            </button>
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
        onApplyWallpaper={() => void handleApplyOrDownloadWallpaper()}
        onClose={() => setFullScreenOpen(false)}
      />
    </div>
  );
}

export default App;
