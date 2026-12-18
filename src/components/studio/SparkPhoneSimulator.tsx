import React, { useEffect, useRef, useState } from 'react';
import {
  BatteryCharging,
  Camera,
  Clock,
  Fingerprint,
  Folder,
  Globe,
  Grid,
  Image as ImageIcon,
  Layers,
  MapPin,
  MessageCircle,
  Music,
  Pause,
  Phone,
  Play,
  Settings,
  Sparkles,
  Wifi,
  X,
  Youtube,
} from 'lucide-react';
import {
  DOCK_APPS,
  HOME_GRID_APPS,
  THEME_PRESETS,
  type PhoneAppItem,
} from '../../data/themePresets';
import type { IconPackStyle, IconShape, ThemeConfig } from '../../types/theme';
import { isNativeAndroidApp, launchAndroidApp } from '../../lib/nativeAndroidBridge';
import { ThreePopOutLayer, type ThreePopOutHandle } from './ThreePopOutLayer';

interface SparkPhoneSimulatorProps {
  config: ThemeConfig;
  threeRef: React.RefObject<ThreePopOutHandle | null>;
  onSelectScreenMode: (mode: ThemeConfig['screenMode']) => void;
  onUpdateConfig: (patch: Partial<ThemeConfig>) => void;
  gyroActive: boolean;
  installedApps: PhoneAppItem[];
  fullScreen?: boolean;
  frameless?: boolean;
}

const APP_ICONS: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  gallery: ImageIcon,
  youtube: Youtube,
  spotify: Music,
  maps: MapPin,
  files: Folder,
  clock: Clock,
  themes: Sparkles,
  settings: Settings,
  phone: Phone,
  whatsapp: MessageCircle,
  camera: Camera,
  chrome: Globe,
};

function getShapeClasses(shape: IconShape): string {
  switch (shape) {
    case 'circle':
      return 'rounded-full';
    case 'sharp':
      return 'rounded-md';
    case 'hex':
      return 'rounded-xl rotate-3';
    default:
      return 'rounded-[15px]';
  }
}

function getIconTileStyle(style: IconPackStyle, tint: string, accentColor: string): React.CSSProperties {
  switch (style) {
    case 'frosted-glass':
      return {
        background: 'rgba(255, 255, 255, 0.09)',
        backdropFilter: 'blur(14px)',
        border: '1px solid rgba(255, 255, 255, 0.16)',
        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.45)',
      };
    case 'obsidian-matte':
      return {
        background: 'linear-gradient(145deg, #171A21, #0B0D11)',
        border: '1px solid rgba(255, 255, 255, 0.09)',
        boxShadow: '0 8px 18px rgba(0, 0, 0, 0.65)',
      };
    case 'minimal-line':
      return {
        background: 'transparent',
        border: '1px solid transparent',
      };
    case 'rim-glow':
      return {
        background: 'rgba(13, 16, 22, 0.88)',
        border: `1px solid ${accentColor}88`,
        boxShadow: `0 0 14px ${accentColor}30, inset 0 1px 0 ${tint}30`,
      };
  }
}

export function SparkPhoneSimulator({
  config,
  threeRef,
  onSelectScreenMode,
  gyroActive,
  installedApps,
  fullScreen = false,
  frameless = false,
}: SparkPhoneSimulatorProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isMusicPlaying, setIsMusicPlaying] = useState(true);
  const [openedAppToast, setOpenedAppToast] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [now, setNow] = useState<Date>(() => new Date());
  const [backdropError, setBackdropError] = useState(false);

  const characterPreset = THEME_PRESETS.find((p) => p.id === config.presetId) || THEME_PRESETS[0];
  const backdropPreset =
    THEME_PRESETS.find((p) => p.id === config.backdropPresetId) || characterPreset;
  const activeBackdropUrl = config.customBackdropDataUrl || backdropPreset.backdropUrl;

  useEffect(() => {
    setBackdropError(false);
  }, [activeBackdropUrl]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!gyroActive || typeof window === 'undefined') return;
    const handleOrientation = (event: DeviceOrientationEvent) => {
      const gamma = event.gamma ?? 0;
      const beta = event.beta ?? 0;
      const nx = Math.max(-1, Math.min(1, gamma / 28));
      const ny = Math.max(-1, Math.min(1, (beta - 40) / 28));
      setTilt({ x: nx, y: ny });
    };
    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [gyroActive]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (gyroActive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  }

  function handlePointerLeave() {
    if (!gyroActive) {
      setTilt({ x: 0, y: 0 });
    }
  }

  function handleAppTap(app: PhoneAppItem) {
    if (isNativeAndroidApp() && app.packageName) {
      const launched = launchAndroidApp(app.packageName);
      if (launched) return;
    }

    const message = `${app.label} tapped · 3D subject stays above icons`;
    setOpenedAppToast(message);
    window.setTimeout(() => {
      setOpenedAppToast((curr) => (curr === message ? null : curr));
    }, 2200);
  }

  const hours = now.getHours().toString().padStart(2, '0');
  const mins = now.getMinutes().toString().padStart(2, '0');
  const dateLabel = now.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const isExploded = config.screenMode === 'exploded';
  const depthFactor = config.popOutDepth / 100;

  const chassisRotateY = frameless
    ? 0
    : isExploded
      ? -24 + tilt.x * 8
      : tilt.x * (6 + depthFactor * 7);
  const chassisRotateX = frameless
    ? 0
    : isExploded
      ? 14 - tilt.y * 6
      : -tilt.y * (5 + depthFactor * 6);

  const zBack = isExploded ? -48 : -16;
  const zClock = isExploded ? 8 : 2;
  const zApps = isExploded ? 64 : 18;

  const clockClass =
    config.clockStyle === 'editorial'
      ? 'font-display font-bold tracking-tight'
      : config.clockStyle === 'architectural'
        ? 'font-sans font-light tracking-[0.06em]'
        : 'font-mono-num font-semibold tracking-tight';

  const shapeClass = getShapeClasses(config.iconShape);
  const gridApps = installedApps.length >= 8 ? installedApps.slice(0, 8) : HOME_GRID_APPS;
  const dockApps = installedApps.length >= 12 ? installedApps.slice(8, 12) : DOCK_APPS;
  const allDrawerApps = installedApps.length > 0 ? installedApps : [...HOME_GRID_APPS, ...DOCK_APPS];
  const hideFakeStatusBar = frameless && isNativeAndroidApp();

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`perspective-phone relative flex items-center justify-center select-none ${
        frameless ? 'w-full h-full' : fullScreen ? 'w-full h-full' : 'w-full py-3 sm:py-5'
      }`}
    >
      {/* Ambient Glow Behind Chassis */}
      {!frameless && (
        <div
          aria-hidden="true"
          className="absolute w-72 h-72 rounded-full blur-[95px] opacity-30 pointer-events-none transition-colors duration-300"
          style={{ backgroundColor: config.accentColor }}
        />
      )}

      {/* Tecno Spark 30 Pro Chassis (or edge-to-edge frameless real screen) */}
      <div
        className={`preserve-3d relative transition-transform duration-200 ease-out ${
          frameless ? 'w-full h-full' : ''
        }`}
        style={
          frameless
            ? undefined
            : {
                width: fullScreen ? 'min(94vw, 380px)' : 'min(86vw, 336px)',
                aspectRatio: '9 / 19.6',
                transform: `rotateX(${chassisRotateX}deg) rotateY(${chassisRotateY}deg)`,
              }
        }
      >
        {!frameless && (
          <>
            <div
              aria-hidden="true"
              className="absolute -right-[3px] top-[24%] w-[3px] h-14 rounded-r-sm bg-zinc-600/80"
            />
            <div
              aria-hidden="true"
              className="absolute -right-[3px] top-[37%] w-[3px] h-9 rounded-r-sm bg-zinc-500/90"
            />
          </>
        )}

        {/* Titanium Bezel (skipped in frameless real-phone mode) */}
        <div
          className={
            frameless
              ? 'preserve-3d relative w-full h-full'
              : `preserve-3d relative w-full h-full rounded-[42px] p-[9px] bg-gradient-to-b from-[#2A2F3A] via-[#151820] to-[#0D0F14] shadow-[0_32px_90px_-15px_rgba(0,0,0,0.85)] border border-white/15 ${
                  isExploded ? 'ring-1 ring-white/15' : ''
                }`
          }
        >
          {/* AMOLED Screen */}
          <div
            className={`preserve-3d relative w-full h-full bg-black ${
              frameless ? '' : 'rounded-[34px]'
            } ${isExploded ? 'overflow-visible' : 'overflow-hidden'}`}
          >
            {/* LAYER 0: AMOLED Backdrop */}
            <div
              className={`absolute inset-0 overflow-hidden transition-transform duration-200 ease-out ${
                frameless ? '' : 'rounded-[34px]'
              }`}
              style={{
                transform: `translateZ(${zBack}px) translate(${-tilt.x * 10 * depthFactor}px, ${
                  -tilt.y * 10 * depthFactor
                }px) scale(1.06)`,
              }}
            >
              {!backdropError ? (
                <img
                  src={activeBackdropUrl}
                  alt={backdropPreset.name}
                  referrerPolicy="no-referrer"
                  onError={() => setBackdropError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div
                  className="w-full h-full"
                  style={{
                    background: `radial-gradient(circle at 50% 78%, ${config.accentColor}30, #000000 68%)`,
                  }}
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 50% 42%, ${config.accentColor}16, transparent 60%), linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, transparent 35%, rgba(0,0,0,0.72) 100%)`,
                }}
              />
              {isExploded && (
                <span className="absolute top-3 left-3 text-[10px] font-mono-num text-white/75 bg-black/70 px-2 py-0.5 rounded border border-white/15">
                  01 · AMOLED Backdrop
                </span>
              )}
            </div>

            {/* Punch-Hole + Status Bar (omitted on native Android frameless screen) */}
            {!hideFakeStatusBar && (
              <div className="absolute top-0 inset-x-0 z-40 px-5 pt-2.5 flex items-center justify-between text-[11px] font-medium text-white/90 pointer-events-none">
                <span className="font-mono-num tracking-tight">
                  {hours}:{mins}
                </span>
                <div
                  aria-label="Front Camera"
                  className="w-3.5 h-3.5 rounded-full bg-[#050608] ring-1 ring-white/15 shadow-inner flex items-center justify-center"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#1E293B]" />
                </div>
                <div className="flex items-center gap-1.5 font-mono-num text-[10px]">
                  <Wifi className="w-3 h-3" />
                  <span>5G</span>
                  <BatteryCharging className="w-3.5 h-3.5" style={{ color: config.accentColor }} />
                </div>
              </div>
            )}

            {/* LAYER 1: Editorial Depth Clock */}
            <div
              className={`absolute inset-x-0 z-10 pointer-events-none flex flex-col items-center transition-all duration-300 ${
                config.screenMode === 'lock' ? 'top-[10%]' : 'top-[8%]'
              }`}
              style={{
                transform: `translateZ(${zClock}px) translate(${-tilt.x * 4 * depthFactor}px, ${
                  -tilt.y * 4 * depthFactor
                }px)`,
              }}
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/70 font-medium mb-0.5">
                {dateLabel}
              </p>
              <div
                className={`${clockClass} text-white leading-none select-none tabular-nums ${
                  config.screenMode === 'lock' ? 'text-[76px]' : 'text-[56px]'
                }`}
                style={{ textShadow: '0 12px 32px rgba(0,0,0,0.85)' }}
              >
                {hours}
                <span style={{ color: config.accentColor }}>:</span>
                {mins}
              </div>
              {isExploded && (
                <span className="mt-2 text-[10px] font-mono-num text-white/80 bg-black/75 px-2 py-0.5 rounded border border-white/15">
                  02 · Depth Clock
                </span>
              )}
            </div>

            {/* LAYER 2: Interactive Home Screen / Lock Screen / App Drawer */}
            <div
              className="absolute inset-0 z-20 flex flex-col justify-end px-3.5 pb-4 transition-transform duration-200 ease-out"
              style={{ transform: `translateZ(${zApps}px)` }}
            >
              {isExploded && (
                <div className="mb-auto mt-28 flex justify-end">
                  <span className="text-[10px] font-mono-num text-white/80 bg-black/75 px-2 py-0.5 rounded border border-white/15">
                    03 · Apps &amp; Frosted Dock
                  </span>
                </div>
              )}

              {config.screenMode === 'lock' ? (
                <div className="space-y-4 pb-2">
                  {config.showWidgets && (
                    <div
                      className="rounded-2xl p-3 border border-white/15 text-white"
                      style={{
                        background: 'rgba(15, 18, 25, 0.52)',
                        backdropFilter: `blur(${config.dockBlur}px)`,
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] uppercase tracking-wider text-white/60">
                            {config.statusTag || 'Spark 30 Pro · 120Hz'}
                          </p>
                          <p className="text-xs font-semibold truncate mt-0.5">
                            {characterPreset.name} 3D Theme Active
                          </p>
                        </div>
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: config.accentColor }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col items-center gap-1.5 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectScreenMode('home')}
                      aria-label="Unlock to Home Screen"
                      className="w-14 h-14 rounded-full border border-white/25 bg-black/55 backdrop-blur-md flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                      style={{
                        boxShadow: `0 0 24px ${config.accentColor}40`,
                        borderColor: `${config.accentColor}88`,
                      }}
                    >
                      <Fingerprint className="w-7 h-7" style={{ color: config.accentColor }} />
                    </button>
                    <span className="text-[10px] text-white/70 tracking-wide">
                      Tap sensor to unlock
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {config.showWidgets && (
                    <div
                      className="rounded-2xl px-3.5 py-2.5 border border-white/15 flex items-center justify-between gap-2"
                      style={{
                        background: 'rgba(14, 17, 24, 0.56)',
                        backdropFilter: `blur(${config.dockBlur}px)`,
                      }}
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] text-white/60 font-mono-num truncate">
                          {config.statusTag || 'Spark 30 Pro · 120Hz'}
                        </p>
                        <p className="text-xs font-semibold text-white truncate">
                          {characterPreset.name}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setDrawerOpen((prev) => !prev)}
                          aria-label="Open App Drawer"
                          className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
                        >
                          <Grid className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsMusicPlaying((prev) => !prev)}
                          aria-label={isMusicPlaying ? 'Pause audio' : 'Play audio'}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-black cursor-pointer active:scale-95 transition-transform"
                          style={{ backgroundColor: config.accentColor }}
                        >
                          {isMusicPlaying ? (
                            <Pause className="w-3.5 h-3.5 fill-current" />
                          ) : (
                            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 4x2 App Grid */}
                  <div className="grid grid-cols-4 gap-x-2.5 gap-y-3 px-0.5">
                    {gridApps.map((app) => {
                      const Icon = APP_ICONS[app.id] || Layers;
                      return (
                        <button
                          key={app.id}
                          type="button"
                          onClick={() => handleAppTap(app)}
                          className="group flex flex-col items-center gap-1 cursor-pointer active:scale-90 transition-transform"
                        >
                          <div
                            className={`relative w-12 h-12 ${shapeClass} flex items-center justify-center transition-transform group-hover:scale-105 overflow-hidden`}
                            style={getIconTileStyle(config.iconStyle, app.tint, config.accentColor)}
                          >
                            {app.iconDataUrl ? (
                              <img
                                src={app.iconDataUrl}
                                alt={app.label}
                                className={`w-7 h-7 object-contain ${
                                  config.iconShape === 'hex' ? '-rotate-3' : ''
                                }`}
                              />
                            ) : (
                              <Icon
                                className={`w-5 h-5 ${config.iconShape === 'hex' ? '-rotate-3' : ''}`}
                                style={{
                                  color:
                                    config.iconStyle === 'minimal-line'
                                      ? '#F8FAFC'
                                      : config.iconStyle === 'rim-glow'
                                        ? config.accentColor
                                        : app.tint,
                                }}
                              />
                            )}
                            {app.badge && (
                              <span
                                className="absolute -top-1 -right-1 px-1 min-w-[16px] h-4 rounded-full text-[9px] font-bold flex items-center justify-center text-black"
                                style={{ backgroundColor: config.accentColor }}
                              >
                                {app.badge}
                              </span>
                            )}
                          </div>
                          {config.iconLabelsVisible && (
                            <span className="text-[10px] text-white/85 font-medium truncate max-w-[54px]">
                              {app.label}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Frosted Bottom Dock */}
                  <div
                    className="rounded-[24px] px-3 py-2.5 border border-white/15 grid grid-cols-4 gap-2"
                    style={{
                      background: 'rgba(18, 22, 30, 0.56)',
                      backdropFilter: `blur(${config.dockBlur}px)`,
                    }}
                  >
                    {dockApps.map((app) => {
                      const Icon = APP_ICONS[app.id] || Layers;
                      return (
                        <button
                          key={app.id}
                          type="button"
                          onClick={() => handleAppTap(app)}
                          className="relative flex flex-col items-center justify-center cursor-pointer active:scale-90 transition-transform"
                          aria-label={app.label}
                        >
                          <div
                            className={`relative w-12 h-12 ${shapeClass} flex items-center justify-center overflow-hidden`}
                            style={getIconTileStyle(config.iconStyle, app.tint, config.accentColor)}
                          >
                            {app.iconDataUrl ? (
                              <img
                                src={app.iconDataUrl}
                                alt={app.label}
                                className="w-7 h-7 object-contain"
                              />
                            ) : (
                              <Icon
                                className="w-5 h-5"
                                style={{
                                  color:
                                    config.iconStyle === 'minimal-line'
                                      ? '#F8FAFC'
                                      : config.iconStyle === 'rim-glow'
                                        ? config.accentColor
                                        : app.tint,
                                }}
                              />
                            )}
                            {app.badge && (
                              <span
                                className="absolute -top-1 -right-1 px-1 min-w-[16px] h-4 rounded-full text-[9px] font-bold flex items-center justify-center text-black"
                                style={{ backgroundColor: config.accentColor }}
                              >
                                {app.badge}
                              </span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Bottom Nav Pill */}
              <div className="pt-2.5 flex justify-center">
                <button
                  type="button"
                  onClick={() => setDrawerOpen((prev) => !prev)}
                  aria-label="Toggle app drawer"
                  className="w-24 h-1.5 rounded-full bg-white/40 hover:bg-white/70 cursor-pointer"
                />
              </div>
            </div>

            {/* App Drawer Overlay (Inside Phone) */}
            {drawerOpen && config.screenMode === 'home' && (
              <div className="absolute inset-x-2.5 bottom-4 top-20 z-25 rounded-3xl bg-[#0B0E14]/92 backdrop-blur-xl border border-white/15 p-3.5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">
                    Installed Apps ({allDrawerApps.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="w-7 h-7 rounded-full bg-white/10 text-white flex items-center justify-center cursor-pointer"
                    aria-label="Close app drawer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-2.5 overflow-y-auto pr-1">
                  {allDrawerApps.map((app) => {
                    const Icon = APP_ICONS[app.id] || Layers;
                    return (
                      <button
                        key={`drawer-${app.id}`}
                        type="button"
                        onClick={() => handleAppTap(app)}
                        className="flex flex-col items-center gap-1 cursor-pointer active:scale-90 transition-transform"
                      >
                        <div
                          className={`w-11 h-11 ${shapeClass} flex items-center justify-center`}
                          style={getIconTileStyle(config.iconStyle, app.tint, config.accentColor)}
                        >
                          {app.iconDataUrl ? (
                            <img src={app.iconDataUrl} alt={app.label} className="w-6 h-6 object-contain" />
                          ) : (
                            <Icon className="w-4 h-4" style={{ color: app.tint }} />
                          )}
                        </div>
                        <span className="text-[9px] text-white/80 truncate max-w-[50px]">
                          {app.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* LAYER 3: 3D POP-OUT CHARACTER OVER APPS */}
            <ThreePopOutLayer
              ref={threeRef}
              presetId={config.presetId}
              accentColor={config.accentColor}
              popOutDepth={isExploded ? Math.max(config.popOutDepth, 130) : config.popOutDepth}
              scale={config.characterScale}
              offsetX={config.characterOffsetX}
              offsetY={config.characterOffsetY}
              tiltX={tilt.x}
              tiltY={tilt.y}
              particleDensity={config.particleDensity}
              particleEffect={config.particleEffect}
              autoFloat={config.autoFloat}
              isOverApps={config.characterOverApps || isExploded}
              customOverlayDataUrl={config.customOverlayDataUrl}
              customOverlayMode={config.customOverlayMode}
              customOverlayBlendDark={config.customOverlayBlendDark}
            />

            {isExploded && (
              <div
                className="absolute bottom-14 left-3 z-40 pointer-events-none"
                style={{ transform: 'translateZ(130px)' }}
              >
                <span
                  className="text-[10px] font-mono-num text-black font-semibold px-2 py-0.5 rounded"
                  style={{ backgroundColor: config.accentColor }}
                >
                  04 · 3D Subject (Over Apps)
                </span>
              </div>
            )}

            {openedAppToast && (
              <div className="absolute top-12 inset-x-4 z-40 pointer-events-none flex justify-center">
                <div className="px-3 py-1.5 rounded-xl bg-black/85 border border-white/20 backdrop-blur-md text-[11px] font-medium text-white shadow-lg">
                  {openedAppToast}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
