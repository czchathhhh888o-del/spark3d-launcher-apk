import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Github,
  Headphones,
  HelpCircle,
  Mic,
  PhoneCall,
  Puzzle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { getDailyMission } from '../../data/studyPlan365';
import { speakEnglish } from '../../lib/speechEngine';
import type { BarIconStyle } from '../../lib/themeEngine';
import type { LearnerLevel, LearnerProgress, StudioTab } from '../../types/learning';
import { SilentText } from '../book/SilentText';
import { BarPalettePrismIcon } from './BolIcons';
import type { GrammarSubTab } from './GrammarBuilderView';
import type { SpeakSubTab } from './SpeakLabView';

interface DashboardViewProps {
  progress: LearnerProgress;
  onChangeLevel: (level: LearnerLevel) => void;
  onSelectTab: (tab: StudioTab) => void;
  onOpenLessonPage: (pageNumber: number) => void;
  onOpenGrammarTab: (sub: GrammarSubTab) => void;
  onOpenSpeakTab: (sub: SpeakSubTab) => void;
  onOpenAppCenter: (tab?: 'online' | 'github') => void;
  onOpenCustomizer: () => void;
  activeThemeName: string;
  iconStyle: BarIconStyle;
  onChangeStudyDay: (day: number) => void;
  onCompleteStudyDay: (day: number) => void;
  onToggleSaveWord: (word: string) => void;
  onInspectWord: (word: string) => void;
}

const LEVEL_OPTIONS: Array<{ id: LearnerLevel; label: string; hint: string }> = [
  { id: 'beginner', label: 'Beginner · Zero Se', hint: 'A-Z Phonics, Silent Letters & Simple Sentences' },
  { id: 'daily', label: 'Daily Bol-Chaal', hint: 'Ghar, Market, Doctor, Dost & Fast English' },
  { id: 'fluent', label: 'Confident Speaker', hint: '12 Tenses, Office English & Real Stories' },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  progress,
  onChangeLevel,
  onSelectTab,
  onOpenLessonPage,
  onOpenGrammarTab,
  onOpenSpeakTab,
  onOpenAppCenter,
  onOpenCustomizer,
  activeThemeName,
  iconStyle,
  onChangeStudyDay,
  onCompleteStudyDay,
  onToggleSaveWord,
  onInspectWord,
}) => {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const mission = getDailyMission(progress.studyDay);
  const isDayDone = progress.completedStudyDays.includes(mission.day);
  const activeLevelInfo =
    LEVEL_OPTIONS.find((opt) => opt.id === progress.level) || LEVEL_OPTIONS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-10">
      {/* 2-Column Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Column: Core Promise & Level Entry */}
        <div className="lg:col-span-7 flex flex-col justify-between studio-card border p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Roman Urdu &amp; Hindi Guide · Audio Pronunciation · Mic Practice
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1] text-balance">
              English Bolna Aur Samajhna Seekhein — Step by Step
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Bilkul zero se shuru karein ya rozmarra bol-chaal behtar banayein. Har English jumle ka Roman Urdu matlab, bolne ka sahih tareeqa, aur live mic check ek hi jagah par.
            </p>
          </div>

          {/* Interactive Level Selector */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Apna Level Chunein
            </div>
            <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 w-fit">
              {LEVEL_OPTIONS.map((opt) => {
                const active = progress.level === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeLevel(opt.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Focus: {activeLevelInfo.hint}
            </p>
          </div>

          {/* Primary Action + Secondary Action */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenLessonPage(mission.recommendedPage.pageNumber)}
              className="studio-accent-bg inline-flex items-center gap-2 px-5 py-3 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Aaj Ka Sabak Shuru Karein</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('speak')}
              className="inline-flex items-center gap-2 px-5 py-3 studio-surface-muted hover:opacity-90 text-slate-900 dark:text-slate-100 text-sm font-semibold rounded-lg border border-[var(--border-hairline)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Mic className="w-4 h-4 text-[var(--accent-primary)]" />
              <span>Mic Speaking Practice</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('tools50')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>50+ Tools &amp; Games</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('exam')}
              className="inline-flex items-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Real Book Test</span>
            </button>
          </div>
        </div>

        {/* Right Column: Bespoke Study Visual with Measured Scrim */}
        <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 min-h-[280px] flex flex-col justify-end">
          {!heroImgFailed ? (
            <img
              src="/src/assets/images/english_hero_studio_1797417370330.jpg"
              alt="Sunlit English learning study desk with notebook and headphones"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-sky-900 to-slate-950" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent" />
          <div className="relative z-10 p-6 text-white space-y-2">
            <div className="text-xs font-medium text-sky-300 tabular-nums">
              Day {mission.day} of 365 · Month {mission.monthPlan.month}
            </div>
            <h2 className="font-display text-xl font-bold leading-snug">
              {mission.monthPlan.title}
            </h2>
            <p className="text-xs text-slate-200 leading-relaxed">
              {mission.monthPlan.romanSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* 1-Tap Direct Shortcuts */}
      <section aria-label="Quick 1-tap shortcuts" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <button
          type="button"
          onClick={() => onSelectTab('exam')}
          className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 rounded-xl p-4 space-y-1.5 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
            <ClipboardCheck className="w-4 h-4" />
            <span>1-Tap Imtihan</span>
          </div>
          <div className="font-display text-base font-bold text-slate-900 dark:text-white">
            Real Book Test
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Check karein kitna yaad raha
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenGrammarTab('cancould')}
          className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0284C7] rounded-xl p-4 space-y-1.5 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
            <HelpCircle className="w-4 h-4" />
            <span>Mukammal Guide</span>
          </div>
          <div className="font-display text-base font-bold text-slate-900 dark:text-white">
            Can vs Could
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            5 haalatein + galtiyan + quiz
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenGrammarTab('puzzle')}
          className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0284C7] rounded-xl p-4 space-y-1.5 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
            <Puzzle className="w-4 h-4" />
            <span>125 Rounds + Traps</span>
          </div>
          <div className="font-display text-base font-bold text-slate-900 dark:text-white">
            Sentence Puzzle
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Lafz jod kar jumle banayein
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('vocab')}
          className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0284C7] rounded-xl p-4 space-y-1.5 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
            <BookOpen className="w-4 h-4" />
            <span>Movies &amp; Daily Talk</span>
          </div>
          <div className="font-display text-base font-bold text-slate-900 dark:text-white">
            4,140+ Words
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            3,000+ zaroori spoken lafz
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenSpeakTab('phone')}
          className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0284C7] rounded-xl p-4 space-y-1.5 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
            <PhoneCall className="w-4 h-4" />
            <span>Calls &amp; 3 Tones</span>
          </div>
          <div className="font-display text-base font-bold text-slate-900 dark:text-white">
            Phone Call Sim
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Delivery, Doctor, Office &amp; Dost
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenSpeakTab('dictation')}
          className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0284C7] rounded-xl p-4 space-y-1.5 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
            <Headphones className="w-4 h-4" />
            <span>Dictation + 6s Fast</span>
          </div>
          <div className="font-display text-base font-bold text-slate-900 dark:text-white">
            Listen &amp; Type
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Sun kar likhein + Movie Slang
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenGrammarTab('expander')}
          className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0284C7] rounded-xl p-4 space-y-1.5 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
            <Sparkles className="w-4 h-4" />
            <span>Wh + Spot Mistake</span>
          </div>
          <div className="font-display text-base font-bold text-slate-900 dark:text-white">
            Sentence Expander
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            2 lafz se poora jumla banayein
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('tools50')}
          className="text-left bg-white dark:bg-slate-900 border border-indigo-400/50 hover:border-indigo-500 rounded-xl p-4 space-y-1.5 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 dark:text-indigo-400">
            <Sparkles className="w-4 h-4" />
            <span>Naya Mega Studio</span>
          </div>
          <div className="font-display text-base font-bold text-slate-900 dark:text-white">
            50+ Helpful Tools
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Email, Airport, Blitz, Idioms &amp; More
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenAppCenter('github')}
          className="text-left studio-card studio-accent-border border p-4 space-y-1.5 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent-primary)]">
            <Github className="w-4 h-4" />
            <span>Online + Offline APK</span>
          </div>
          <div className="font-display text-base font-bold text-slate-900 dark:text-white">
            App &amp; GitHub Token
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Token Copy/Paste · APK · Online Mode
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenCustomizer}
          className="text-left studio-card studio-accent-border border p-4 space-y-1.5 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent-primary)]">
            <BarPalettePrismIcon className="w-4 h-4" active={true} iconStyle={iconStyle} />
            <span>6 Themes · Custom Bar Icons</span>
          </div>
          <div className="font-display text-base font-bold text-slate-900 dark:text-white">
            Themes &amp; Look ({activeThemeName})
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Rang, Fonts, Corners &amp; Bar Icons
          </div>
        </button>
      </section>

      {/* Full-Width 4-Column KPI Strip */}
      <section
        aria-label="Learning progress summary"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="studio-card border p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Daily Streak
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {progress.streakDays} {progress.streakDays === 1 ? 'Day' : 'Days'}
          </div>
          <div className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
            Active Today
          </div>
        </div>

        <div className="studio-card border p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Completed Lessons
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {progress.completedLessonPages.length}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Chapters Finished
          </div>
        </div>

        <div className="studio-card border p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Saved Vocabulary
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {progress.savedWords.length}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Flashcards Ready
          </div>
        </div>

        <div className="studio-card border p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Practice Score
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
            {progress.xp} XP
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Best Quiz: {progress.quizHighScore}%
          </div>
        </div>
      </section>

      {/* Today's Guided Mission */}
      <section className="studio-card border p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
              365-Day Guided Study Plan · Day {mission.day} / 365
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {mission.monthPlan.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {mission.monthPlan.dailyTarget}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeStudyDay(Math.max(1, mission.day - 1))}
              disabled={mission.day <= 1}
              aria-label="Previous study day"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
              Day {mission.day}
            </span>
            <button
              type="button"
              onClick={() => onChangeStudyDay(Math.min(365, mission.day + 1))}
              disabled={mission.day >= 365}
              aria-label="Next study day"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onCompleteStudyDay(mission.day)}
              className={`min-h-[40px] px-4 inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isDayDone
                  ? 'bg-emerald-600 text-white'
                  : 'studio-accent-bg text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isDayDone ? 'Completed' : 'Mark Day Done (+25 XP)'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Today's Words */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Aaj Ke Zaroori Lafz (Tap to Hear)
            </h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg">
              {mission.todaysWords.slice(0, 4).map((item) => {
                const isSaved = progress.savedWords.some(
                  (w) => w.toLowerCase() === item.word.toLowerCase()
                );
                return (
                  <div
                    key={item.word}
                    className="p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-baseline gap-2">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {item.word}
                        </span>
                        <span className="font-formula text-xs text-[#0284C7] dark:text-[#38BDF8]">
                          ({item.spokenAs})
                        </span>
                      </div>
                      {progress.showRoman && (
                        <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
                          {item.romanMeaning}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.word, progress.speechRate)}
                        aria-label={`Hear ${item.word}`}
                        className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-[#0284C7] hover:text-white text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSaveWord(item.word)}
                        aria-label={`Save ${item.word}`}
                        className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        {isSaved ? (
                          <BookmarkCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Bookmark className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Today's Sentences */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              Aaj Ke Bol-Chaal Jumle (Tap Any Word for Meaning)
            </h3>
            <div className="space-y-3">
              {mission.todaysSentences.slice(0, 3).map((sent, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="text-base font-medium text-slate-900 dark:text-white leading-snug">
                      <SilentText
                        text={sent.english}
                        highlightSilent={progress.highlightSilent}
                        onInspectWord={onInspectWord}
                      />
                    </div>
                    {progress.showRoman && (
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {sent.romanUrdu}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(sent.english, progress.speechRate)}
                    aria-label="Listen to sentence"
                    className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white transition-colors cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => onOpenLessonPage(mission.recommendedPage.pageNumber)}
                className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8] hover:underline cursor-pointer"
              >
                Open Recommended Lesson: {mission.recommendedPage.chapterTitle} →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Core Learning Tracks (Editorial Numbering, Zero Pill Clutter) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button
          type="button"
          onClick={() => onSelectTab('lessons')}
          className="text-left studio-card studio-accent-border border p-6 space-y-2.5 transition-colors cursor-pointer"
        >
          <div className="text-xs font-semibold text-[var(--accent-primary)]">
            01. Step-by-Step Course
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Phonics Se Fluent English Tak
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            A–Z sounds, silent letters, daily routine, family aur market conversations Roman Urdu ke saath.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('speak')}
          className="text-left studio-card studio-accent-border border p-6 space-y-2.5 transition-colors cursor-pointer"
        >
          <div className="text-xs font-semibold text-[var(--accent-primary)]">
            02. Speak &amp; Pronunciation Lab
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Mic Check &amp; Desi Mistakes Fix
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Audio sun kar khud bolein, live mic se accuracy check karein, aur aam galtiyan sudharein.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('grammar')}
          className="text-left studio-card studio-accent-border border p-6 space-y-2.5 transition-colors cursor-pointer"
        >
          <div className="text-xs font-semibold text-[var(--accent-primary)]">
            03. 12 Tenses &amp; Builder
          </div>
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Jumle Khud Banana Seekhein
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Kisi bhi verb ko 12 tenses mein badlein aur word-order puzzle se grammar pakki karein.
          </p>
        </button>
      </section>
    </div>
  );
};
