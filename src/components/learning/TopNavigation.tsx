import React, { useEffect, useState } from 'react';
import { Moon, Sun, Volume2, Eye, EyeOff, Square, Github } from 'lucide-react';
import type { StudioTab } from '../../types/learning';
import type { BarIconStyle, HeaderAccentBar } from '../../lib/themeEngine';
import {
  getSpeechEngineMode,
  getSpeechState,
  NATURAL_VOICE_OPTIONS,
  setSelectedVoiceId,
  setSpeechEngineMode,
  speakEnglish,
  stopSpeaking,
  subscribeSpeechState,
  type NaturalVoiceId,
  type SpeechEngineMode,
  type SpeechPlaybackState,
} from '../../lib/speechEngine';
import {
  BarPalettePrismIcon,
  BolBrandEmblem,
  NavTabIcon,
} from './BolIcons';

interface TopNavigationProps {
  activeTab: StudioTab;
  onSelectTab: (tab: StudioTab) => void;
  onStartDailyPractice: () => void;
  showRoman: boolean;
  onToggleRoman: () => void;
  highlightSilent: boolean;
  onToggleSilent: () => void;
  speechRate: 0.75 | 1;
  onChangeSpeechRate: (rate: 0.75 | 1) => void;
  voiceId: NaturalVoiceId;
  onChangeVoiceId: (voiceId: NaturalVoiceId) => void;
  isDark: boolean;
  onToggleDark: () => void;
  iconStyle: BarIconStyle;
  headerAccent: HeaderAccentBar;
  activeThemeName: string;
  onOpenCustomizer: () => void;
  onOpenAppCenter: (tab?: 'online' | 'github') => void;
}

const NAV_ITEMS: Array<{ id: StudioTab; label: string }> = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'lessons', label: 'Lessons' },
  { id: 'speak', label: 'Speak Lab' },
  { id: 'grammar', label: 'Tenses' },
  { id: 'vocab', label: 'Vocabulary' },
  { id: 'tools50', label: '50+ Tools' },
  { id: 'exam', label: 'Book Test' },
];

export const TopNavigation: React.FC<TopNavigationProps> = ({
  activeTab,
  onSelectTab,
  onStartDailyPractice,
  showRoman,
  onToggleRoman,
  highlightSilent,
  onToggleSilent,
  speechRate,
  onChangeSpeechRate,
  voiceId,
  onChangeVoiceId,
  isDark,
  onToggleDark,
  iconStyle,
  headerAccent,
  activeThemeName,
  onOpenCustomizer,
  onOpenAppCenter,
}) => {
  const [speechState, setSpeechState] = useState<SpeechPlaybackState>(() =>
    getSpeechState()
  );
  const [engineMode, setEngineMode] = useState<SpeechEngineMode>(() =>
    getSpeechEngineMode()
  );

  useEffect(() => {
    return subscribeSpeechState(setSpeechState);
  }, []);

  const handleEngineModeChange = (nextMode: SpeechEngineMode) => {
    setSpeechEngineMode(nextMode);
    setEngineMode(nextMode);
    speakEnglish('Voice ready', speechRate);
  };

  const previewVoice = (targetVoice: NaturalVoiceId) => {
    const option = NATURAL_VOICE_OPTIONS.find((v) => v.id === targetVoice);
    const teacherName = option?.label.split(' ')[0] || 'your teacher';
    speakEnglish(`Hello! I am ${teacherName}, your English teacher.`, speechRate);
  };

  const handleVoiceChange = (nextVoice: NaturalVoiceId) => {
    setSelectedVoiceId(nextVoice);
    if (engineMode !== 'natural') {
      setSpeechEngineMode('natural');
      setEngineMode('natural');
    }
    onChangeVoiceId(nextVoice);
    previewVoice(nextVoice);
  };

  return (
    <>
      {/* Strictly 3-Zone Top Navigation Contract */}
      <header className="sticky top-0 z-40 studio-surface border-b backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Signature Brand Emblem + Wordmark (single line, zero pills) */}
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-lg"
          >
            <BolBrandEmblem className="w-8 h-8 shrink-0" />
            <span>BolEnglish</span>
          </button>

          {/* Zone 2: Custom Crafted Bar Icons + Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-4 lg:gap-6 text-sm font-medium overflow-x-auto"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`group inline-flex items-center gap-1.5 py-2 border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                    active
                      ? 'border-[var(--accent-primary)] text-[var(--accent-primary)] font-semibold'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <NavTabIcon
                    tab={item.id}
                    active={active}
                    iconStyle={iconStyle}
                    className={`w-4 h-4 transition-transform duration-150 group-hover:-translate-y-0.5 ${
                      active ? 'scale-105' : 'opacity-85 group-hover:opacity-100'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={onStartDailyPractice}
              className="studio-accent-bg px-4 py-2 text-xs font-semibold text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-primary)]"
            >
              Daily Practice
            </button>
          </div>
        </div>
        {headerAccent === 'lattice' && <div className="studio-lattice-strip" />}
      </header>

      {/* Secondary Workspace Controls & Mobile Navigation Bar */}
      <div className="border-b studio-surface-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Mobile Tab Bar with Bespoke Icons */}
          <div className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-0.5 studio-scroll w-full">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'studio-accent-bg text-white shadow-xs'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-800/80'
                  }`}
                >
                  <NavTabIcon
                    tab={item.id}
                    active={active}
                    iconStyle={iconStyle}
                    className="w-3.5 h-3.5 shrink-0"
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Learning Workspace Controls */}
          <div className="flex flex-wrap items-center gap-2 ml-auto">
            {/* Active Speech Indicator & Stop Button */}
            {speechState.status !== 'idle' && (
              <button
                type="button"
                onClick={stopSpeaking}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-rose-600 hover:bg-rose-700 text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Square className="w-3 h-3 fill-current" />
                <span>{speechState.status === 'loading' ? 'Loading...' : 'Stop Voice'}</span>
              </button>
            )}

            {/* Studio Themes & Look Customizer Trigger */}
            <button
              type="button"
              onClick={onOpenCustomizer}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-[var(--border-hairline)] bg-[var(--surface-bg)] text-slate-800 dark:text-slate-100 hover:border-[var(--accent-primary)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Customize studio theme, bar icons, font & corners"
            >
              <BarPalettePrismIcon
                className="w-3.5 h-3.5 text-[var(--accent-primary)]"
                active={true}
                iconStyle={iconStyle}
              />
              <span>Theme: {activeThemeName}</span>
            </button>

            {/* 1-Tap GitHub Token, APK Builder & Online/Offline Mode */}
            <button
              type="button"
              onClick={() => onOpenAppCenter('github')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-[var(--border-hairline)] bg-[var(--surface-bg)] text-slate-800 dark:text-slate-100 hover:border-[var(--accent-primary)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="GitHub Token generate/paste, APK build & Online/Offline settings"
            >
              <Github className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              <span>App &amp; GitHub</span>
            </button>

            {/* Roman Urdu Meaning Toggle */}
            <button
              type="button"
              onClick={onToggleRoman}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                showRoman
                  ? 'bg-[var(--surface-bg)] border-[var(--border-hairline)] text-slate-900 dark:text-slate-100'
                  : 'bg-transparent border-[var(--border-hairline)] text-slate-500 dark:text-slate-400'
              }`}
              title="Roman Urdu / Hindi matlab dikhayein ya chhupayein"
            >
              {showRoman ? (
                <Eye className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" />
              )}
              <span>Roman Urdu: {showRoman ? 'On' : 'Off'}</span>
            </button>

            {/* Silent Letter Highlight Toggle */}
            <button
              type="button"
              onClick={onToggleSilent}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                highlightSilent
                  ? 'bg-[var(--surface-bg)] border-[var(--border-hairline)] text-slate-900 dark:text-slate-100'
                  : 'bg-transparent border-[var(--border-hairline)] text-slate-500 dark:text-slate-400'
              }`}
              title="Silent letters highlight karein (jaise Know mein K)"
            >
              <span>Silent Letters: {highlightSilent ? 'On' : 'Off'}</span>
            </button>

            {/* Speech Speed Segmented Control */}
            <div className="flex items-center p-0.5 rounded-md bg-slate-200/80 dark:bg-slate-800 border border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() => onChangeSpeechRate(0.75)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                  speechRate === 0.75
                    ? 'bg-[var(--surface-bg)] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                0.75x Slow
              </button>
              <button
                type="button"
                onClick={() => onChangeSpeechRate(1)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                  speechRate === 1
                    ? 'bg-[var(--surface-bg)] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                1.0x Normal
              </button>
            </div>

            {/* Natural vs Device Voice Mode */}
            <div className="flex items-center p-0.5 rounded-md bg-slate-200/80 dark:bg-slate-800 border border-[var(--border-hairline)]">
              <button
                type="button"
                onClick={() => handleEngineModeChange('natural')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  engineMode === 'natural'
                    ? 'bg-[var(--surface-bg)] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Natural Voice
              </button>
              <button
                type="button"
                onClick={() => handleEngineModeChange('device')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  engineMode === 'device'
                    ? 'bg-[var(--surface-bg)] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Phone Voice
              </button>
            </div>

            {/* Teacher Voice Selector */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-bg)]">
              <button
                type="button"
                onClick={() => previewVoice(voiceId)}
                title="Test current teacher voice"
                aria-label="Test current teacher voice"
                className="text-[var(--accent-primary)] cursor-pointer shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
              <select
                aria-label="Select teacher voice"
                value={voiceId}
                onChange={(e) => handleVoiceChange(e.target.value as NaturalVoiceId)}
                className="text-xs font-medium bg-transparent text-slate-800 dark:text-slate-100 focus:outline-none cursor-pointer"
              >
                {NATURAL_VOICE_OPTIONS.map((v) => (
                  <option key={v.id} value={v.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100">
                    {v.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Light / Dark Theme Switch */}
            <button
              type="button"
              onClick={onToggleDark}
              aria-label="Toggle color theme"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[var(--border-hairline)] bg-[var(--surface-bg)] text-slate-700 dark:text-slate-200 hover:border-[var(--accent-primary)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
        {speechState.errorNotice && (
          <div className="max-w-7xl mx-auto px-4 sm:px-8 pb-2 text-xs text-amber-700 dark:text-amber-400">
            {speechState.errorNotice}
          </div>
        )}
      </div>
    </>
  );
};
