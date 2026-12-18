import React from 'react';
import { X } from 'lucide-react';

interface SetupGuideModalProps {
  open: boolean;
  onClose: () => void;
  onOpenApkBuilder: () => void;
}

export function SetupGuideModal({ open, onClose, onOpenApkBuilder }: SetupGuideModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tecno Spark 30 Pro 3D Theme Setup Guide"
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-2xl bg-[#11141A] border border-white/15 rounded-2xl p-6 sm:p-8 space-y-6 max-h-[88vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-mono-num text-[#94A0B2]">
              Tecno Spark 30 Pro · HiOS 14.5 · 6.78&quot; 120Hz AMOLED
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Apply Live 3D Themes Directly On Your Real Phone
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close guide"
            className="w-10 h-10 rounded-lg bg-[#1A1F28] border border-white/10 text-white flex items-center justify-center hover:bg-[#232A36] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 text-sm text-[#CBD5E1] leading-relaxed">
          <div className="p-4 rounded-xl bg-[#090B0E] border border-white/[0.08] space-y-2">
            <h3 className="font-display font-semibold text-white">
              01. Apply Live 3D Wallpaper to Your Real Home &amp; Lock Screen
            </h3>
            <p className="text-xs sm:text-sm text-[#94A0B2]">
              Inside the <strong className="text-white">Spark3D-Launcher.apk</strong> app on your
              Tecno Spark 30 Pro, pick any theme or upload your own photo and tap{' '}
              <strong className="text-white">Apply Live 3D Wallpaper</strong>. Android opens the
              native wallpaper setter with real gyroscope 3D parallax and floating particles directly
              on your real HiOS Home and Lock Screen.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#090B0E] border border-white/[0.08] space-y-2">
            <h3 className="font-display font-semibold text-white">
              02. Float the 3D Character Over Your Real Tecno Apps
            </h3>
            <p className="text-xs sm:text-sm text-[#94A0B2]">
              Tap <strong className="text-white">Float 3D Character Over Real Apps</strong> and allow
              &quot;Display over other apps&quot; once. The 3D character floats right over your real
              HiOS app icons and apps while every tap passes straight through untouched.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#090B0E] border border-white/[0.08] space-y-2">
            <h3 className="font-display font-semibold text-white">
              03. Optional Full-Screen Edge-to-Edge 3D Home Launcher
            </h3>
            <p className="text-xs sm:text-sm text-[#94A0B2]">
              Want Spark3D&apos;s frosted dock, editorial depth clock, and all installed phone apps
              without any borders? Tap <strong className="text-white">3D Home Screen</strong> or{' '}
              <strong className="text-white">Set Default Launcher</strong> in the Android app.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenApkBuilder();
            }}
            className="min-h-[42px] px-4 rounded-xl bg-[#1A1F28] border border-white/15 text-white text-xs font-semibold hover:bg-[#232A36] cursor-pointer"
          >
            Open APK Builder
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-5 rounded-xl bg-white text-[#090B0E] text-xs font-semibold hover:bg-slate-200 cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
