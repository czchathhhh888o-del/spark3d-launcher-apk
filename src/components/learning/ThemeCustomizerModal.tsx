import React from 'react';
import { Check, Moon, RotateCcw, Sun, X } from 'lucide-react';
import {
  getDefaultCustomization,
  getThemePreset,
  STUDIO_THEMES,
  type BarIconStyle,
  type CornerStyle,
  type FontMood,
  type HeaderAccentBar,
  type StudioCustomization,
  type TextScale,
} from '../../lib/themeEngine';
import {
  BarBookIcon,
  BarHomeIcon,
  BarMicWaveIcon,
  BarPalettePrismIcon,
  BarSealCheckIcon,
  BarTimelineIcon,
  BarToolsCompassIcon,
  BolBrandEmblem,
} from './BolIcons';

interface ThemeCustomizerModalProps {
  isOpen: boolean;
  isDark: boolean;
  customization: StudioCustomization;
  onChangeCustomization: (next: StudioCustomization) => void;
  onToggleDark: (dark: boolean) => void;
  onClose: () => void;
}

const ICON_STYLE_OPTIONS: Array<{
  id: BarIconStyle;
  label: string;
  desc: string;
}> = [
  { id: 'crest', label: 'Signature Crest', desc: 'Dual-tone stroke + accent tint' },
  { id: 'line', label: 'Minimal Line', desc: 'Clean editorial hairline' },
  { id: 'filled', label: 'Craft Filled', desc: 'Rich architectural fill' },
];

const FONT_MOOD_OPTIONS: Array<{
  id: FontMood;
  label: string;
  sample: string;
}> = [
  { id: 'modern', label: 'Modern Studio', sample: 'Bricolage + Jakarta' },
  { id: 'editorial', label: 'Classic Book', sample: 'Playfair Serif + Sans' },
  { id: 'clean', label: 'Crisp Clean', sample: 'Outfit Geometric' },
];

const CORNER_OPTIONS: Array<{ id: CornerStyle; label: string }> = [
  { id: 'crisp', label: 'Sharp Editorial' },
  { id: 'soft', label: 'Soft Studio' },
  { id: 'pillow', label: 'Pillow Smooth' },
];

const SCALE_OPTIONS: Array<{ id: TextScale; label: string }> = [
  { id: 'compact', label: 'Compact' },
  { id: 'standard', label: 'Standard' },
  { id: 'large', label: 'Large Book' },
];

const ACCENT_BAR_OPTIONS: Array<{ id: HeaderAccentBar; label: string }> = [
  { id: 'lattice', label: 'Geometric Lattice Strip' },
  { id: 'clean', label: 'Clean Hairline' },
];

export const ThemeCustomizerModal: React.FC<ThemeCustomizerModalProps> = ({
  isOpen,
  isDark,
  customization,
  onChangeCustomization,
  onToggleDark,
  onClose,
}) => {
  if (!isOpen) return null;

  const activePreset = getThemePreset(customization.themeId);

  const updateField = <K extends keyof StudioCustomization>(
    key: K,
    value: StudioCustomization[K]
  ) => {
    onChangeCustomization({ ...customization, [key]: value });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
    >
      <div className="studio-surface border w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl rounded-2xl">
        {/* Modal Header */}
        <div className="px-5 sm:px-7 py-4 border-b border-[var(--border-hairline)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <BolBrandEmblem className="w-9 h-9 shrink-0" />
            <div className="min-w-0">
              <h2
                id="customizer-title"
                className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white truncate"
              >
                Studio Theme &amp; Look Customizer
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Apni pasand ka rang, bar icons, font aur card style chunein
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close customizer"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Controls */}
        <div className="p-5 sm:p-7 overflow-y-auto studio-scroll space-y-7">
          {/* Live Bar & Icon Craft Preview */}
          <div className="studio-surface-muted border rounded-xl overflow-hidden">
            <div className="px-4 py-3 flex items-center justify-between gap-4 bg-[var(--surface-bg)]">
              <div className="flex items-center gap-2.5 min-w-0">
                <BolBrandEmblem className="w-7 h-7 shrink-0" />
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white whitespace-nowrap">
                  BolEnglish
                </span>
              </div>
              <div className="flex items-center gap-3 overflow-x-auto">
                {[
                  { Icon: BarHomeIcon, label: 'Home', active: true },
                  { Icon: BarBookIcon, label: 'Lessons', active: false },
                  { Icon: BarMicWaveIcon, label: 'Speak', active: false },
                  { Icon: BarTimelineIcon, label: 'Tenses', active: false },
                  { Icon: BarToolsCompassIcon, label: 'Tools', active: false },
                  { Icon: BarSealCheckIcon, label: 'Exam', active: false },
                ].map(({ Icon, label, active }) => (
                  <div
                    key={label}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap ${
                      active
                        ? 'text-[var(--accent-primary)]'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    <Icon
                      className="w-4 h-4"
                      active={active}
                      iconStyle={customization.iconStyle}
                    />
                    <span className="hidden sm:inline">{label}</span>
                  </div>
                ))}
              </div>
            </div>
            {customization.headerAccent === 'lattice' && (
              <div className="studio-lattice-strip" />
            )}
            <div className="px-4 py-2 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between gap-2">
              <span>
                Active Theme: <strong className="text-slate-900 dark:text-white">{activePreset.name}</strong> · {activePreset.urduTitle}
              </span>
              <span className="hidden sm:inline text-[var(--accent-primary)] font-semibold">
                Live Preview
              </span>
            </div>
          </div>

          {/* 1. Color Theme Gallery (6 Signature Themes) */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  01. Signature Color Themes
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Har theme Light aur Dark dono modes ke liye balanced banayi gayi hai
                </p>
              </div>
              {/* Light / Dark Mode Switch */}
              <div className="flex items-center p-0.5 rounded-lg bg-slate-200/70 dark:bg-slate-800 border border-[var(--border-hairline)] shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleDark(false)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    !isDark
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>Day</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleDark(true)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    isDark
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5 text-sky-400" />
                  <span>Night</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {STUDIO_THEMES.map((theme) => {
                const selected = customization.themeId === theme.id;
                const canvasColor = isDark ? theme.canvasDark : theme.canvasLight;
                const accentColor = isDark ? theme.accentDark : theme.accentLight;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => updateField('themeId', theme.id)}
                    className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer space-y-2.5 ${
                      selected
                        ? 'border-[var(--accent-primary)] ring-2 ring-[var(--accent-soft)] bg-[var(--surface-bg)]'
                        : 'border-[var(--border-hairline)] bg-[var(--surface-bg)] hover:border-slate-400 dark:hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-5 h-5 rounded-md border border-black/10 dark:border-white/15"
                          style={{ backgroundColor: canvasColor }}
                          aria-hidden="true"
                        />
                        <span
                          className="w-5 h-5 rounded-md"
                          style={{ backgroundColor: accentColor }}
                          aria-hidden="true"
                        />
                        <span
                          className="w-2.5 h-5 rounded-sm"
                          style={{ backgroundColor: theme.latticeStops[2] }}
                          aria-hidden="true"
                        />
                      </div>
                      {selected && (
                        <span
                          className="w-5 h-5 rounded-full inline-flex items-center justify-center text-white"
                          style={{ backgroundColor: theme.accentLight }}
                        >
                          <Check className="w-3 h-3" />
                        </span>
                      )}
                    </div>

                    <div>
                      <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {theme.name}
                      </div>
                      <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                        {theme.urduTitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Bespoke Bar Icon Style & Strip */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                02. Bar Icon Craft Style
              </h3>
              <div className="space-y-2">
                {ICON_STYLE_OPTIONS.map((opt) => {
                  const active = customization.iconStyle === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateField('iconStyle', opt.id)}
                      className={`w-full flex items-center justify-between gap-3 p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                          : 'border-[var(--border-hairline)] bg-[var(--surface-bg)] hover:border-slate-400'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-[var(--surface-bg)] border border-[var(--border-hairline)] inline-flex items-center justify-center text-[var(--accent-primary)]">
                          <BarPalettePrismIcon
                            className="w-4 h-4"
                            active={true}
                            iconStyle={opt.id}
                          />
                        </span>
                        <div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white">
                            {opt.label}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {opt.desc}
                          </div>
                        </div>
                      </div>
                      {active && <Check className="w-4 h-4 text-[var(--accent-primary)] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Book Font & Header Lattice Strip */}
            <div className="space-y-5">
              <div className="space-y-2.5">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  03. Typography Mood
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {FONT_MOOD_OPTIONS.map((opt) => {
                    const active = customization.fontMood === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateField('fontMood', opt.id)}
                        className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                            : 'border-[var(--border-hairline)] bg-[var(--surface-bg)]'
                        }`}
                      >
                        <div className="text-xs font-bold text-slate-900 dark:text-white">
                          {opt.label}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {opt.sample}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  04. Header Bar Accent
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {ACCENT_BAR_OPTIONS.map((opt) => {
                    const active = customization.headerAccent === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateField('headerAccent', opt.id)}
                        className={`p-2.5 rounded-xl border text-xs font-semibold text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-slate-900 dark:text-white'
                            : 'border-[var(--border-hairline)] bg-[var(--surface-bg)] text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 5. Card Shape & Reading Comfort Size */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2.5">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                05. Card Corner Shape
              </h3>
              <div className="flex flex-wrap gap-2">
                {CORNER_OPTIONS.map((opt) => {
                  const active = customization.cornerStyle === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateField('cornerStyle', opt.id)}
                      className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-slate-900 dark:text-white'
                          : 'border-[var(--border-hairline)] bg-[var(--surface-bg)] text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                06. Reading Text Size
              </h3>
              <div className="flex flex-wrap gap-2">
                {SCALE_OPTIONS.map((opt) => {
                  const active = customization.textScale === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateField('textScale', opt.id)}
                      className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-slate-900 dark:text-white'
                          : 'border-[var(--border-hairline)] bg-[var(--surface-bg)] text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Footer Actions */}
        <div className="px-5 sm:px-7 py-4 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3 bg-[var(--surface-muted)]">
          <button
            type="button"
            onClick={() => {
              onChangeCustomization(getDefaultCustomization());
              onToggleDark(false);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-bg)] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-slate-400 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="studio-accent-bg text-white px-5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            Apply &amp; Close
          </button>
        </div>
      </div>
    </div>
  );
};
