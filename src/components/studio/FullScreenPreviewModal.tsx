import React from 'react';
import { Compass, Layers, Sparkles, X } from 'lucide-react';
import type { PhoneAppItem } from '../../data/themePresets';
import type { ThemeConfig } from '../../types/theme';
import { SparkPhoneSimulator } from './SparkPhoneSimulator';
import type { ThreePopOutHandle } from './ThreePopOutLayer';

interface FullScreenPreviewModalProps {
  open: boolean;
  config: ThemeConfig;
  threeRef: React.RefObject<ThreePopOutHandle | null>;
  gyroActive: boolean;
  isNativeAndroid: boolean;
  installedApps: PhoneAppItem[];
  onToggleGyro: () => void;
  onUpdateConfig: (patch: Partial<ThemeConfig>) => void;
  onApplyLiveWallpaper: () => void;
  onClose: () => void;
}

export function FullScreenPreviewModal({
  open,
  config,
  threeRef,
  gyroActive,
  isNativeAndroid,
  installedApps,
  onToggleGyro,
  onUpdateConfig,
  onApplyLiveWallpaper,
  onClose,
}: FullScreenPreviewModalProps) {
  if (!open) return null;

  // On native Android or small mobile viewports, go completely frameless edge-to-edge
  const isMobileViewport =
    typeof window !== 'undefined' ? window.innerWidth < 768 : isNativeAndroid;
  const frameless = isNativeAndroid || isMobileViewport;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full-Screen Edge-to-Edge 3D Home"
      className={`fixed inset-0 z-50 bg-black flex flex-col justify-between ${
        frameless ? 'p-0' : 'p-4 bg-[#050608]'
      }`}
    >
      {/* Floating compact controls bar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 z-50 ${
          frameless ? 'absolute top-3 inset-x-3 pointer-events-none' : ''
        }`}
      >
        <div className="flex flex-wrap items-center gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={onToggleGyro}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border cursor-pointer transition-colors backdrop-blur-md ${
              gyroActive
                ? 'bg-white text-black border-white'
                : 'bg-black/65 text-white border-white/15 hover:bg-black/80'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>{gyroActive ? 'Gyro On' : 'Gyro'}</span>
          </button>

          <button
            type="button"
            onClick={() => onUpdateConfig({ characterOverApps: !config.characterOverApps })}
            className="min-h-[38px] px-3 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-xs font-semibold text-white cursor-pointer hover:bg-black/80 inline-flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{config.characterOverApps ? 'Over Apps' : 'Behind'}</span>
          </button>

          {isNativeAndroid && (
            <button
              type="button"
              onClick={onApplyLiveWallpaper}
              className="min-h-[38px] px-3 rounded-lg bg-white text-black text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Set Live Wallpaper</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Exit full-screen mode"
          className="pointer-events-auto min-h-[38px] px-3 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer hover:bg-black/80"
        >
          <X className="w-4 h-4" />
          <span>{isNativeAndroid ? 'Studio' : 'Close'}</span>
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center min-h-0 w-full h-full">
        <SparkPhoneSimulator
          config={config}
          threeRef={threeRef}
          onSelectScreenMode={(mode) => onUpdateConfig({ screenMode: mode })}
          onUpdateConfig={onUpdateConfig}
          gyroActive={gyroActive}
          installedApps={installedApps}
          fullScreen
          frameless={frameless}
        />
      </div>

      {!frameless && (
        <div className="flex justify-center gap-2 z-50">
          {(['home', 'lock', 'exploded'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => onUpdateConfig({ screenMode: mode })}
              className={`min-h-[38px] px-4 rounded-lg text-xs font-semibold capitalize cursor-pointer transition-colors ${
                config.screenMode === mode
                  ? 'bg-white text-black'
                  : 'bg-[#12161E] text-[#94A0B2] border border-white/10 hover:text-white'
              }`}
            >
              {mode === 'exploded' ? '3D Layers' : `${mode} Screen`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
