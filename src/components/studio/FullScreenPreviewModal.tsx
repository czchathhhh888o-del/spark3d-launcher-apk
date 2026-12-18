import React from 'react';
import { Compass, Smartphone, X } from 'lucide-react';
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
  onApplyWallpaper: () => void;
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
  onApplyWallpaper,
  onClose,
}: FullScreenPreviewModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full-Screen Tecno Spark 30 Pro Preview"
      className="fixed inset-0 z-50 bg-[#050608] flex flex-col justify-between p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 z-50">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleGyro}
            className={`min-h-[40px] px-3.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 border cursor-pointer transition-colors ${
              gyroActive
                ? 'bg-white text-black border-white'
                : 'bg-[#12161E] text-white border-white/15 hover:bg-[#1A202C]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>{gyroActive ? 'Gyroscope Active' : 'Enable Phone Gyro'}</span>
          </button>

          <button
            type="button"
            onClick={() => onUpdateConfig({ characterOverApps: !config.characterOverApps })}
            className="min-h-[40px] px-3.5 rounded-lg bg-[#12161E] border border-white/15 text-xs font-semibold text-white cursor-pointer hover:bg-[#1A202C]"
          >
            {config.characterOverApps ? 'Over Apps: ON' : 'Over Apps: OFF'}
          </button>

          {isNativeAndroid && (
            <button
              type="button"
              onClick={onApplyWallpaper}
              className="min-h-[40px] px-3.5 rounded-lg bg-white text-black text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Apply Wallpaper</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Exit full-screen preview"
          className="min-h-[40px] px-3.5 rounded-lg bg-[#12161E] border border-white/15 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#1A202C]"
        >
          <X className="w-4 h-4" />
          <span>Close</span>
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center min-h-0">
        <SparkPhoneSimulator
          config={config}
          threeRef={threeRef}
          onSelectScreenMode={(mode) => onUpdateConfig({ screenMode: mode })}
          onUpdateConfig={onUpdateConfig}
          gyroActive={gyroActive}
          installedApps={installedApps}
          fullScreen
        />
      </div>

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
    </div>
  );
}
