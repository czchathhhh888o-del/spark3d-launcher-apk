import React, { useState } from 'react';
import {
  Download,
  Eye,
  ImagePlus,
  Layers,
  Palette,
  RotateCcw,
  Sliders,
  Smartphone,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { ACCENT_SWATCHES, THEME_PRESETS } from '../../data/themePresets';
import type {
  ClockTypography,
  IconPackStyle,
  IconShape,
  ParticleEffect,
  ThemeConfig,
  ThemePresetId,
} from '../../types/theme';

interface ThemeCustomizerPanelProps {
  config: ThemeConfig;
  isNativeAndroid: boolean;
  overAppsActive: boolean;
  applyingAction: string | null;
  onUpdateConfig: (patch: Partial<ThemeConfig>) => void;
  onSelectPreset: (id: ThemePresetId) => void;
  onResetCurrent: () => void;
  onApplyLiveWallpaper: () => void;
  onToggleOverAppsOverlay: () => void;
  onApplyOrDownloadWallpaper: () => void;
  onExportCutout: () => void;
  onOpenApkBuilder: () => void;
  onSyncPhoneApps: () => void;
  onOpenLauncherSettings: () => void;
  onOpenFullScreenLauncher: () => void;
  exportMessage: string | null;
}

type StudioTab = 'themes' | 'popout' | 'interface' | 'photos';

export function ThemeCustomizerPanel({
  config,
  isNativeAndroid,
  overAppsActive,
  applyingAction,
  onUpdateConfig,
  onSelectPreset,
  onResetCurrent,
  onApplyLiveWallpaper,
  onToggleOverAppsOverlay,
  onApplyOrDownloadWallpaper,
  onExportCutout,
  onOpenApkBuilder,
  onSyncPhoneApps,
  onOpenLauncherSettings,
  onOpenFullScreenLauncher,
  exportMessage,
}: ThemeCustomizerPanelProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('themes');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'spider' | 'scifi'>('all');

  const filteredPresets = THEME_PRESETS.filter((p) =>
    categoryFilter === 'all' ? true : p.category === categoryFilter
  );

  function handleFileUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'backdrop' | 'overlay'
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (!result) return;
      if (target === 'backdrop') {
        onUpdateConfig({ customBackdropDataUrl: result });
      } else {
        onUpdateConfig({ customOverlayDataUrl: result, characterOverApps: true });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  return (
    <div className="bg-[#11141A] border border-white/[0.08] rounded-2xl p-5 sm:p-6 space-y-5">
      {/* Segmented Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Theme customization sections"
        className="grid grid-cols-4 gap-1 p-1 bg-[#090B0E] rounded-xl border border-white/[0.06]"
      >
        {(
          [
            { id: 'themes', label: 'Themes', icon: Sparkles },
            { id: 'photos', label: 'Photos', icon: ImagePlus },
            { id: 'popout', label: '3D Pop', icon: Layers },
            { id: 'interface', label: 'UI & Icons', icon: Palette },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                active
                  ? 'bg-[#1D222B] text-white border border-white/10'
                  : 'text-[#94A0B2] hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Signature Over-Apps Toggle */}
      <div className="p-3.5 rounded-xl bg-[#0B0E13] border border-white/[0.08] flex items-center justify-between gap-4">
        <div className="min-w-0 space-y-0.5">
          <p className="text-sm font-semibold text-white">3D Subject Over Apps</p>
          <p className="text-xs text-[#94A0B2]">
            {config.characterOverApps
              ? 'On · Character floats in front of your apps & dock'
              : 'Off · Subject sits behind app icons'}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={config.characterOverApps}
          onClick={() => onUpdateConfig({ characterOverApps: !config.characterOverApps })}
          className={`min-h-[38px] px-4 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            config.characterOverApps
              ? 'text-black'
              : 'bg-[#1B2029] text-white border border-white/15 hover:bg-[#232934]'
          }`}
          style={config.characterOverApps ? { backgroundColor: config.accentColor } : undefined}
        >
          {config.characterOverApps ? 'Over Apps' : 'Behind Apps'}
        </button>
      </div>

      {/* TAB 1: 10 THEMES (6 SPIDER-MAN + 4 SCI-FI) */}
      {activeTab === 'themes' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[#94A0B2]">Collection</span>
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#090B0E] border border-white/[0.06]">
              {(
                [
                  { id: 'all', label: 'All (10)' },
                  { id: 'spider', label: 'Heroes (6)' },
                  { id: 'scifi', label: 'Sci-Fi (4)' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCategoryFilter(f.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                    categoryFilter === f.id
                      ? 'bg-[#1D222B] text-white'
                      : 'text-[#94A0B2] hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[310px] overflow-y-auto pr-1">
            {filteredPresets.map((preset) => {
              const selected = config.presetId === preset.id && !config.customOverlayDataUrl;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectPreset(preset.id)}
                  className={`group text-left rounded-xl p-2.5 border transition-all cursor-pointer flex items-center gap-3 ${
                    selected
                      ? 'bg-[#181D26] border-white/35'
                      : 'bg-[#0C0F14] border-white/[0.07] hover:border-white/20'
                  }`}
                >
                  <div className="w-12 h-16 rounded-lg overflow-hidden bg-black shrink-0 border border-white/10">
                    <img
                      src={preset.characterImageUrl}
                      alt={preset.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: preset.defaultAccent }}
                      />
                      <h3 className="font-display text-xs font-bold text-white truncate">
                        {preset.name}
                      </h3>
                    </div>
                    <p className="text-[11px] text-[#94A0B2] leading-snug line-clamp-2">
                      {preset.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Studio Rim Light Color */}
          <div className="space-y-2 pt-2 border-t border-white/[0.07]">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-white">Studio Rim Light Color</span>
              <span className="font-mono-num text-[#94A0B2]">{config.accentColor}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {ACCENT_SWATCHES.map((swatch) => {
                const active = config.accentColor.toLowerCase() === swatch.hex.toLowerCase();
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    aria-label={swatch.name}
                    onClick={() => onUpdateConfig({ accentColor: swatch.hex })}
                    className={`w-8 h-8 rounded-lg cursor-pointer transition-transform ${
                      active
                        ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#11141A]'
                        : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: WALLPAPER GALLERY + CUSTOM PHOTO UPLOAD */}
      {activeTab === 'photos' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-white">
              Mix &amp; Match Wallpaper Gallery (Spider-Man &amp; AMOLED)
            </p>
            <div className="grid grid-cols-5 gap-2">
              {THEME_PRESETS.map((preset) => {
                const active =
                  !config.customBackdropDataUrl && config.backdropPresetId === preset.id;
                return (
                  <button
                    key={`wp-${preset.id}`}
                    type="button"
                    onClick={() =>
                      onUpdateConfig({
                        backdropPresetId: preset.id,
                        customBackdropDataUrl: null,
                      })
                    }
                    title={preset.name}
                    className={`aspect-[9/16] rounded-lg overflow-hidden border cursor-pointer transition-transform ${
                      active
                        ? 'border-white ring-2 ring-white/40 scale-105'
                        : 'border-white/10 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={preset.backdropUrl}
                      alt={preset.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Upload Own Photos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/[0.07]">
            <div className="p-3 rounded-xl bg-[#0B0E13] border border-white/[0.08] space-y-2">
              <p className="text-xs font-semibold text-white">Custom Background Photo</p>
              <p className="text-[11px] text-[#94A0B2]">
                Use any Spider-Man or personal photo from your phone gallery.
              </p>
              <div className="flex items-center gap-2">
                <label className="flex-1 min-h-[36px] px-3 rounded-lg bg-[#1A1F28] hover:bg-[#232A36] border border-white/15 text-xs font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer">
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>Choose Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, 'backdrop')}
                    className="hidden"
                  />
                </label>
                {config.customBackdropDataUrl && (
                  <button
                    type="button"
                    onClick={() => onUpdateConfig({ customBackdropDataUrl: null })}
                    aria-label="Clear custom background"
                    className="w-9 h-9 rounded-lg bg-red-950/50 border border-red-500/30 text-red-300 flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-[#0B0E13] border border-white/[0.08] space-y-2">
              <p className="text-xs font-semibold text-white">Custom 3D Pop-Out Image</p>
              <p className="text-[11px] text-[#94A0B2]">
                Upload a Spider-Man PNG or photo to float over your apps.
              </p>
              <div className="flex items-center gap-2">
                <label className="flex-1 min-h-[36px] px-3 rounded-lg bg-[#1A1F28] hover:bg-[#232A36] border border-white/15 text-xs font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer">
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>Upload Cutout</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, 'overlay')}
                    className="hidden"
                  />
                </label>
                {config.customOverlayDataUrl && (
                  <button
                    type="button"
                    onClick={() => onUpdateConfig({ customOverlayDataUrl: null })}
                    aria-label="Clear custom 3D cutout"
                    className="w-9 h-9 rounded-lg bg-red-950/50 border border-red-500/30 text-red-300 flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {config.customOverlayDataUrl && (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  onUpdateConfig({
                    customOverlayMode:
                      config.customOverlayMode === 'cutout' ? 'depth-card' : 'cutout',
                  })
                }
                className="min-h-[36px] px-3 rounded-lg bg-[#181D26] border border-white/15 text-xs font-medium text-white cursor-pointer"
              >
                Mode: {config.customOverlayMode === 'cutout' ? 'Free Cutout' : '3D Depth Card'}
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdateConfig({ customOverlayBlendDark: !config.customOverlayBlendDark })
                }
                className="min-h-[36px] px-3 rounded-lg bg-[#181D26] border border-white/15 text-xs font-medium text-white cursor-pointer"
              >
                Remove Dark BG: {config.customOverlayBlendDark ? 'On' : 'Off'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: 3D POP-OUT CONTROLS */}
      {activeTab === 'popout' && (
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="popout-depth" className="font-medium text-white">
                3D Pop-Out Depth
              </label>
              <span className="font-mono-num text-[#94A0B2]">{config.popOutDepth}%</span>
            </div>
            <input
              id="popout-depth"
              type="range"
              min={0}
              max={100}
              value={config.popOutDepth}
              onChange={(e) => onUpdateConfig({ popOutDepth: Number(e.target.value) })}
              className="studio-range w-full"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="char-scale" className="font-medium text-white">
                Subject Scale
              </label>
              <span className="font-mono-num text-[#94A0B2]">
                {config.characterScale.toFixed(2)}×
              </span>
            </div>
            <input
              id="char-scale"
              type="range"
              min={75}
              max={135}
              value={Math.round(config.characterScale * 100)}
              onChange={(e) => onUpdateConfig({ characterScale: Number(e.target.value) / 100 })}
              className="studio-range w-full"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="offset-x" className="font-medium text-white">
                  Horizontal X
                </label>
                <span className="font-mono-num text-[#94A0B2]">{config.characterOffsetX}</span>
              </div>
              <input
                id="offset-x"
                type="range"
                min={-45}
                max={45}
                value={config.characterOffsetX}
                onChange={(e) => onUpdateConfig({ characterOffsetX: Number(e.target.value) })}
                className="studio-range w-full"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="offset-y" className="font-medium text-white">
                  Vertical Y
                </label>
                <span className="font-mono-num text-[#94A0B2]">{config.characterOffsetY}</span>
              </div>
              <input
                id="offset-y"
                type="range"
                min={-55}
                max={75}
                value={config.characterOffsetY}
                onChange={(e) => onUpdateConfig({ characterOffsetY: Number(e.target.value) })}
                className="studio-range w-full"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-medium text-white block">3D Particle Effect</span>
            <div className="grid grid-cols-4 gap-1.5">
              {(
                [
                  { id: 'websilk', label: 'Web-Silk' },
                  { id: 'embers', label: 'Embers' },
                  { id: 'sparks', label: 'Sparks' },
                  { id: 'dust', label: 'Dust' },
                ] as { id: ParticleEffect; label: string }[]
              ).map((eff) => (
                <button
                  key={eff.id}
                  type="button"
                  onClick={() => onUpdateConfig({ particleEffect: eff.id })}
                  className={`min-h-[34px] rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
                    config.particleEffect === eff.id
                      ? 'bg-[#1D222B] text-white border-white/30'
                      : 'bg-[#0C0F14] text-[#94A0B2] border-white/[0.07]'
                  }`}
                >
                  {eff.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="overlay-opacity" className="font-medium text-white">
                Over-Apps Visibility
              </label>
              <span className="font-mono-num text-[#94A0B2]">
                {Math.round(config.overlayOpacity * 100)}%
              </span>
            </div>
            <input
              id="overlay-opacity"
              type="range"
              min={45}
              max={100}
              value={Math.round(config.overlayOpacity * 100)}
              onChange={(e) => onUpdateConfig({ overlayOpacity: Number(e.target.value) / 100 })}
              className="studio-range w-full"
            />
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="particles" className="font-medium text-white">
                  Particle Density
                </label>
                <span className="font-mono-num text-[#94A0B2]">{config.particleDensity}%</span>
              </div>
              <input
                id="particles"
                type="range"
                min={0}
                max={100}
                value={config.particleDensity}
                onChange={(e) => onUpdateConfig({ particleDensity: Number(e.target.value) })}
                className="studio-range w-full"
              />
            </div>
            <button
              type="button"
              onClick={() => onUpdateConfig({ autoFloat: !config.autoFloat })}
              className={`min-h-[36px] px-3.5 rounded-lg text-xs font-semibold cursor-pointer shrink-0 ${
                config.autoFloat
                  ? 'bg-white text-black'
                  : 'bg-[#1B2029] text-[#94A0B2] border border-white/10'
              }`}
            >
              {config.autoFloat ? 'Float: On' : 'Float: Off'}
            </button>
          </div>
        </div>
      )}

      {/* TAB 4: ICONS, SHAPES, CLOCK & WIDGETS */}
      {activeTab === 'interface' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-medium text-white">App Icon Style</p>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'frosted-glass', label: 'Frosted Glass' },
                  { id: 'obsidian-matte', label: 'Obsidian Matte' },
                  { id: 'minimal-line', label: 'Minimal Line' },
                  { id: 'rim-glow', label: 'Rim Glow' },
                ] as { id: IconPackStyle; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onUpdateConfig({ iconStyle: item.id })}
                  className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border text-left cursor-pointer ${
                    config.iconStyle === item.id
                      ? 'bg-[#1D222B] text-white border-white/30'
                      : 'bg-[#0C0F14] text-[#94A0B2] border-white/[0.07]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <p className="text-xs font-medium text-white">Icon Shape</p>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: 'squircle', label: 'Squircle' },
                    { id: 'circle', label: 'Circle' },
                    { id: 'sharp', label: 'Sharp' },
                    { id: 'hex', label: 'Tilt' },
                  ] as { id: IconShape; label: string }[]
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onUpdateConfig({ iconShape: s.id })}
                    className={`min-h-[34px] px-2 rounded-lg text-[11px] font-medium border cursor-pointer ${
                      config.iconShape === s.id
                        ? 'bg-[#1D222B] text-white border-white/30'
                        : 'bg-[#0C0F14] text-[#94A0B2] border-white/[0.07]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-medium text-white">Clock Font</p>
              <div className="grid grid-cols-1 gap-1.5">
                {(
                  [
                    { id: 'editorial', label: 'Editorial' },
                    { id: 'architectural', label: 'Thin Light' },
                    { id: 'kinetic', label: 'Mono' },
                  ] as { id: ClockTypography; label: string }[]
                ).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onUpdateConfig({ clockStyle: c.id })}
                    className={`min-h-[30px] px-2.5 rounded-lg text-[11px] font-medium border text-left cursor-pointer ${
                      config.clockStyle === c.id
                        ? 'bg-[#1D222B] text-white border-white/30'
                        : 'bg-[#0C0F14] text-[#94A0B2] border-white/[0.07]'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="status-tag-input" className="text-xs font-medium text-white block">
              Custom Widget Status Label
            </label>
            <input
              id="status-tag-input"
              type="text"
              maxLength={32}
              value={config.statusTag}
              onChange={(e) => onUpdateConfig({ statusTag: e.target.value })}
              placeholder="Spark 30 Pro · 120Hz"
              className="w-full px-3 py-2 rounded-lg bg-[#090B0E] border border-white/10 text-xs text-white focus:outline-none focus:border-white/35"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onUpdateConfig({ showWidgets: !config.showWidgets })}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border cursor-pointer ${
                config.showWidgets
                  ? 'bg-[#1D222B] text-white border-white/25'
                  : 'bg-[#0C0F14] text-[#94A0B2] border-white/[0.07]'
              }`}
            >
              {config.showWidgets ? 'Widgets: Shown' : 'Widgets: Hidden'}
            </button>
            <button
              type="button"
              onClick={() => onUpdateConfig({ iconLabelsVisible: !config.iconLabelsVisible })}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-medium border cursor-pointer ${
                config.iconLabelsVisible
                  ? 'bg-[#1D222B] text-white border-white/25'
                  : 'bg-[#0C0F14] text-[#94A0B2] border-white/[0.07]'
              }`}
            >
              {config.iconLabelsVisible ? 'App Names: On' : 'App Names: Off'}
            </button>
          </div>
        </div>
      )}

      {/* Real Phone Actions & APK Export Bar */}
      <div className="pt-4 border-t border-white/[0.08] space-y-2.5">
        {isNativeAndroid ? (
          <>
            <button
              type="button"
              disabled={Boolean(applyingAction)}
              onClick={onApplyLiveWallpaper}
              className="w-full min-h-[46px] px-4 rounded-xl bg-white text-[#090B0E] hover:bg-slate-200 disabled:opacity-60 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>
                {applyingAction === 'live'
                  ? 'Preparing 3D Wallpaper...'
                  : 'Apply Live 3D Wallpaper (Home & Lock)'}
              </span>
            </button>

            <button
              type="button"
              disabled={Boolean(applyingAction)}
              onClick={onToggleOverAppsOverlay}
              className={`w-full min-h-[44px] px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-colors border ${
                overAppsActive
                  ? 'bg-emerald-950/70 border-emerald-400/50 text-emerald-100 hover:bg-emerald-900/70'
                  : 'bg-[#192130] border-sky-400/35 text-sky-100 hover:bg-[#222C3F]'
              }`}
            >
              <Eye className="w-4 h-4 shrink-0" />
              <span>
                {applyingAction === 'overlay'
                  ? 'Loading 3D Character...'
                  : overAppsActive
                    ? 'Floating 3D Over Real Apps: ACTIVE (Tap to Stop)'
                    : 'Float 3D Character Over Real Apps'}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={Boolean(applyingAction)}
                onClick={onApplyOrDownloadWallpaper}
                className="min-h-[40px] px-3 rounded-xl bg-[#1A1F28] hover:bg-[#232A36] border border-white/15 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                <span>Static Wallpaper</span>
              </button>
              <button
                type="button"
                onClick={onOpenFullScreenLauncher}
                className="min-h-[40px] px-3 rounded-xl bg-[#1A1F28] hover:bg-[#232A36] border border-white/15 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Smartphone className="w-3.5 h-3.5 shrink-0" />
                <span>3D Home Screen</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onSyncPhoneApps}
                className="min-h-[38px] px-3 rounded-xl bg-[#111620] hover:bg-[#19202E] border border-white/10 text-[#CBD5E1] text-xs font-medium cursor-pointer"
              >
                Sync Installed Apps
              </button>
              <button
                type="button"
                onClick={onOpenLauncherSettings}
                className="min-h-[38px] px-3 rounded-xl bg-[#111620] hover:bg-[#19202E] border border-white/10 text-amber-200 text-xs font-medium cursor-pointer"
              >
                Set Default Launcher
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onApplyOrDownloadWallpaper}
                className="min-h-[44px] px-4 rounded-xl bg-white text-[#090B0E] hover:bg-slate-200 text-xs font-semibold flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Download Wallpaper PNG</span>
              </button>
              <button
                type="button"
                onClick={onExportCutout}
                className="min-h-[44px] px-4 rounded-xl bg-[#1A1F28] hover:bg-[#232A36] border border-white/15 text-white text-xs font-semibold flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-colors"
              >
                <Sliders className="w-4 h-4 shrink-0" />
                <span>Download 3D Cutout PNG</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenApkBuilder}
              className="w-full min-h-[44px] px-4 rounded-xl border border-white/20 bg-[#151A24] hover:bg-[#1C2330] text-white text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Smartphone className="w-4 h-4 shrink-0" />
              <span>Build &amp; Download Android APK via GitHub Token</span>
            </button>
          </>
        )}

        <div className="flex items-center justify-between gap-3 text-xs text-[#94A0B2]">
          <span className="truncate">
            {exportMessage || 'Tecno Spark 30 Pro · 1080 × 2436 AMOLED'}
          </span>
          <button
            type="button"
            onClick={onResetCurrent}
            className="inline-flex items-center gap-1 text-white/75 hover:text-white cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
}
