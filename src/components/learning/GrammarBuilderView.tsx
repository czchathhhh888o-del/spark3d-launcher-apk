import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  RotateCcw,
  Shuffle,
  Volume2,
} from 'lucide-react';
import {
  generate12Tenses,
  PUZZLE_SENTENCES,
  type PuzzleCategory,
} from '../../data/speakUpHubData';
import { speakEnglish } from '../../lib/speechEngine';
import type { LearnerProgress } from '../../types/learning';
import { CanCouldGuidePanel } from './CanCouldGuidePanel';
import { GrammarPracticeGames } from './GrammarPracticeGames';

export type GrammarSubTab = 'tenses' | 'cancould' | 'puzzle' | 'expander' | 'wh' | 'spot';

interface GrammarBuilderViewProps {
  progress: LearnerProgress;
  onPracticeSuccess: (sentence: string) => void;
  initialSubTab?: GrammarSubTab;
  subTabNonce?: number;
}

const PRESET_VERBS = ['speak', 'learn', 'work', 'go', 'eat', 'write', 'read', 'make', 'come'];
const SUBJECTS = ['I', 'You', 'We', 'He', 'She'] as const;
const PUZZLE_CATEGORIES: Array<'All' | PuzzleCategory> = [
  'All',
  'Daily Talk',
  'Questions & Travel',
  'Office & Polite',
  'Movies & Natural',
  'Grammar Mix',
];
const STORAGE_SOLVED_PUZZLES = 'bolenglish_puzzles_solved_v1';

export const GrammarBuilderView: React.FC<GrammarBuilderViewProps> = ({
  progress,
  onPracticeSuccess,
  initialSubTab = 'tenses',
  subTabNonce = 0,
}) => {
  const [subTab, setSubTab] = useState<GrammarSubTab>(initialSubTab);

  React.useEffect(() => {
    if (subTabNonce > 0) {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab, subTabNonce]);
  const [subject, setSubject] = useState<(typeof SUBJECTS)[number]>('I');
  const [verb, setVerb] = useState('speak');
  const [tenseGroup, setTenseGroup] = useState<'All' | 'Present' | 'Past' | 'Future'>('All');

  // Word-Order Puzzle State (125 Rounds + Trap Words)
  const [puzzleCategory, setPuzzleCategory] = useState<'All' | PuzzleCategory>('All');
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [puzzleStatus, setPuzzleStatus] = useState<'idle' | 'correct' | 'wrong-trap' | 'wrong-order'>('idle');
  const [showFirstHint, setShowFirstHint] = useState(false);
  const [solvedIds, setSolvedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_SOLVED_PUZZLES);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const tenses = useMemo(() => {
    const all = generate12Tenses(verb, subject);
    if (tenseGroup === 'All') return all;
    return all.filter((t) => t.tenseName.toLowerCase().includes(tenseGroup.toLowerCase()));
  }, [verb, subject, tenseGroup]);

  const filteredPuzzles = useMemo(() => {
    if (puzzleCategory === 'All') return PUZZLE_SENTENCES;
    return PUZZLE_SENTENCES.filter((p) => p.category === puzzleCategory);
  }, [puzzleCategory]);

  const safePuzzleIdx = filteredPuzzles.length > 0 ? puzzleIdx % filteredPuzzles.length : 0;
  const currentPuzzle = filteredPuzzles[safePuzzleIdx] || PUZZLE_SENTENCES[0];

  const shuffledTokens = useMemo(() => {
    const realWords = currentPuzzle.english
      .split(/\s+/)
      .filter(Boolean)
      .map((word, idx) => ({
        word,
        isDistractor: false,
        key: `real-${idx}-${word}`,
      }));

    const trapWords = (currentPuzzle.distractors || []).map((word, idx) => ({
      word,
      isDistractor: true,
      key: `trap-${idx}-${word}`,
    }));

    const combined = [...realWords, ...trapWords];
    const seed = currentPuzzle.id
      .split('')
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

    return combined
      .map((item, idx) => ({
        ...item,
        sortWeight: (idx * 17 + seed * 11 + item.word.length * 7) % 101,
      }))
      .sort((a, b) => a.sortWeight - b.sortWeight);
  }, [currentPuzzle]);

  const builtSentence = selectedIndices
    .map((idx) => shuffledTokens[idx]?.word || '')
    .join(' ')
    .trim();

  const handleToggleToken = (shuffledPos: number) => {
    setPuzzleStatus('idle');
    setSelectedIndices((prev) =>
      prev.includes(shuffledPos)
        ? prev.filter((i) => i !== shuffledPos)
        : [...prev, shuffledPos]
    );
  };

  const resetCurrentRound = () => {
    setSelectedIndices([]);
    setPuzzleStatus('idle');
    setShowFirstHint(false);
  };

  const handleCheckPuzzle = () => {
    if (!builtSentence) return;
    const pickedTrap = selectedIndices.some((pos) => shuffledTokens[pos]?.isDistractor);
    const isMatch =
      !pickedTrap &&
      builtSentence.toLowerCase().replace(/\s+/g, ' ') ===
        currentPuzzle.english.toLowerCase().replace(/\s+/g, ' ');

    if (isMatch) {
      setPuzzleStatus('correct');
      speakEnglish(currentPuzzle.english, progress.speechRate);
      onPracticeSuccess(currentPuzzle.english);
      if (!solvedIds.includes(currentPuzzle.id)) {
        const nextSolved = [...solvedIds, currentPuzzle.id];
        setSolvedIds(nextSolved);
        try {
          window.localStorage.setItem(STORAGE_SOLVED_PUZZLES, JSON.stringify(nextSolved));
        } catch {
          // ignore storage quota errors
        }
      }
    } else if (pickedTrap) {
      setPuzzleStatus('wrong-trap');
    } else {
      setPuzzleStatus('wrong-order');
    }
  };

  const handlePrevPuzzle = () => {
    setPuzzleIdx((i) => (i - 1 + filteredPuzzles.length) % filteredPuzzles.length);
    resetCurrentRound();
  };

  const handleNextPuzzle = () => {
    setPuzzleIdx((i) => (i + 1) % filteredPuzzles.length);
    resetCurrentRound();
  };

  const handleRandomPuzzle = () => {
    if (filteredPuzzles.length <= 1) return;
    let next = Math.floor(Math.random() * filteredPuzzles.length);
    if (next === safePuzzleIdx) next = (safePuzzleIdx + 1) % filteredPuzzles.length;
    setPuzzleIdx(next);
    resetCurrentRound();
  };

  const firstRealWord = currentPuzzle.english.split(/\s+/)[0] || '';
  const isRoundAlreadySolved = solvedIds.includes(currentPuzzle.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Header & Mode Switch */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
            Interactive Grammar Lab · 12 Tenses + {PUZZLE_SENTENCES.length}-Round Sentence Puzzle
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white text-balance">
            12 Tenses &amp; Sentence Builder
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            12 Tenses ke saath jumle banana seekhein aur {PUZZLE_SENTENCES.length} rounds wale trap-puzzle game se apni English tez karein.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
          {(
            [
              { id: 'tenses', label: '12 Tenses' },
              { id: 'cancould', label: 'Can vs Could' },
              { id: 'puzzle', label: `Puzzle (${PUZZLE_SENTENCES.length})` },
              { id: 'expander', label: 'Sentence Expander' },
              { id: 'wh', label: 'Wh-Questions' },
              { id: 'spot', label: 'Spot the Mistake' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                subTab === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {subTab === 'cancould' && (
        <CanCouldGuidePanel
          speechRate={progress.speechRate}
          showRoman={progress.showRoman}
          onPracticeSuccess={onPracticeSuccess}
        />
      )}

      {(subTab === 'expander' || subTab === 'wh' || subTab === 'spot') && (
        <GrammarPracticeGames
          mode={subTab}
          speechRate={progress.speechRate}
          showRoman={progress.showRoman}
          onPracticeSuccess={onPracticeSuccess}
        />
      )}

      {subTab === 'tenses' && (
        <div className="space-y-6">
          {/* Interactive Controls */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Subject Picker */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  1. Subject Chunein (Kaam Karne Wala)
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {SUBJECTS.map((sub) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => setSubject(sub)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer transition-colors ${
                        subject === sub
                          ? 'bg-[#0284C7] border-[#0284C7] text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>

              {/* Verb Input + Presets */}
              <div className="space-y-2">
                <label
                  htmlFor="custom-verb-input"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  2. Verb Likhein Ya Chunein (Kaam)
                </label>
                <input
                  id="custom-verb-input"
                  type="text"
                  value={verb}
                  onChange={(e) => setVerb(e.target.value)}
                  placeholder="e.g. speak, play, cook"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                />
                <div className="flex flex-wrap gap-1">
                  {PRESET_VERBS.map((pv) => (
                    <button
                      key={pv}
                      type="button"
                      onClick={() => setVerb(pv)}
                      className={`px-2 py-0.5 text-[11px] font-medium rounded cursor-pointer ${
                        verb.toLowerCase() === pv
                          ? 'bg-[#0284C7] text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {pv}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Filter */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  3. Waqt Filter Karein
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {(['All', 'Present', 'Past', 'Future'] as const).map((grp) => (
                    <button
                      key={grp}
                      type="button"
                      onClick={() => setTenseGroup(grp)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer transition-colors ${
                        tenseGroup === grp
                          ? 'bg-[#0284C7] border-[#0284C7] text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {grp}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 12 Tenses Output Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {tenses.map((row, idx) => (
              <article
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {row.tenseName}
                  </h2>
                  <span className="font-formula text-xs text-[#0284C7] dark:text-[#38BDF8]">
                    {row.formula}
                  </span>
                </div>

                {progress.showRoman && (
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    Matlab: {row.romanMeaning}
                  </p>
                )}

                <div className="space-y-2">
                  {[
                    { label: 'Positive', text: row.positive },
                    { label: 'Negative', text: row.negative },
                    { label: 'Question', text: row.question },
                  ].map((variant) => (
                    <div
                      key={variant.label}
                      className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {variant.label}:{' '}
                        </span>
                        <span className="text-sm font-semibold text-slate-900 dark:text-white">
                          {variant.text}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(variant.text, progress.speechRate)}
                        aria-label={`Hear ${variant.label} sentence`}
                        className="p-1.5 rounded bg-[#0284C7] hover:bg-[#0369A1] text-white cursor-pointer shrink-0"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {subTab === 'puzzle' && (
        <div className="max-w-4xl mx-auto space-y-5">
          {/* Category Filter + Solved Counter */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {PUZZLE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setPuzzleCategory(cat);
                    setPuzzleIdx(0);
                    resetCurrentRound();
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer transition-colors ${
                    puzzleCategory === cat
                      ? 'bg-[#0284C7] border-[#0284C7] text-white'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#0284C7]'
                  }`}
                >
                  {cat === 'All' ? `All (${PUZZLE_SENTENCES.length})` : cat}
                </button>
              ))}
            </div>
            <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              Solved: {solvedIds.length} / {PUZZLE_SENTENCES.length}
            </div>
          </div>

          {/* Active Puzzle Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <div className="flex items-center gap-2.5">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Round {safePuzzleIdx + 1} / {filteredPuzzles.length}
                </span>
                <span>·</span>
                <span>{currentPuzzle.category}</span>
                <span>·</span>
                <span
                  className={`font-semibold ${
                    currentPuzzle.level === 'Easy'
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : currentPuzzle.level === 'Medium'
                      ? 'text-amber-600 dark:text-amber-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {currentPuzzle.level}
                </span>
                {isRoundAlreadySolved && (
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Done
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevPuzzle}
                  className="px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 cursor-pointer hover:border-[#0284C7]"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={handleRandomPuzzle}
                  className="px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-[#0284C7] dark:text-[#38BDF8] font-semibold inline-flex items-center gap-1 cursor-pointer hover:border-[#0284C7]"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Random</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextPuzzle}
                  className="px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 cursor-pointer hover:border-[#0284C7]"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Is Roman Urdu jumle ko sahih English tarteeb mein jodein:
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                &quot;{currentPuzzle.roman}&quot;
              </h2>
              <p className="text-xs text-amber-700 dark:text-amber-300 font-medium">
                Dhyan rahe: Neeche {currentPuzzle.distractors.length} extra/galat lafz (traps) bhi shamil hain — sirf sahi lafz chunein!
              </p>
            </div>

            {/* Constructed Sentence Drop Zone */}
            <div className="min-h-[76px] p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap items-center gap-2">
              {selectedIndices.length === 0 ? (
                <span className="text-xs text-slate-400">
                  Neeche diye gaye lafzon mein se sirf sahih lafzon par tap karke yahan jumla banayein...
                </span>
              ) : (
                selectedIndices.map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => handleToggleToken(pos)}
                    className="px-3 py-1.5 rounded-lg bg-[#0284C7] text-white text-sm font-semibold cursor-pointer"
                  >
                    {shuffledTokens[pos]?.word}
                  </button>
                ))
              )}
            </div>

            {/* Available Word Bank (Real Words + Extra Trap Words) */}
            <div className="flex flex-wrap gap-2">
              {shuffledTokens.map((tok, pos) => {
                const used = selectedIndices.includes(pos);
                return (
                  <button
                    key={tok.key}
                    type="button"
                    disabled={used}
                    onClick={() => handleToggleToken(pos)}
                    className={`px-3.5 py-2 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                      used
                        ? 'opacity-30 border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 cursor-not-allowed'
                        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-[#0284C7] text-slate-900 dark:text-white'
                    }`}
                  >
                    {tok.word}
                  </button>
                );
              })}
            </div>

            {showFirstHint && (
              <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200">
                Pehla lafz: <strong className="font-bold">{firstRealWord}</strong> · Kul sahi lafz:{' '}
                <strong className="font-bold tabular-nums">
                  {currentPuzzle.english.split(/\s+/).filter(Boolean).length}
                </strong>
              </div>
            )}

            {/* Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCheckPuzzle}
                disabled={selectedIndices.length === 0}
                className="min-h-[42px] px-5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] disabled:opacity-40 text-white text-sm font-semibold cursor-pointer"
              >
                Check Answer
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedIndices([]);
                  setPuzzleStatus('idle');
                }}
                className="min-h-[42px] px-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
              <button
                type="button"
                onClick={() => setShowFirstHint((v) => !v)}
                className="min-h-[42px] px-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <span>Hint</span>
              </button>
              <button
                type="button"
                onClick={() => speakEnglish(currentPuzzle.english, progress.speechRate)}
                className="min-h-[42px] px-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-[#0284C7]" />
                <span>Hint Audio</span>
              </button>
            </div>

            {puzzleStatus === 'correct' && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Bilkul Sahi! (+15 XP) — &quot;{currentPuzzle.english}&quot;</span>
                </div>
                <button
                  type="button"
                  onClick={handleNextPuzzle}
                  className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold cursor-pointer shrink-0"
                >
                  Next →
                </button>
              </div>
            )}

            {puzzleStatus === 'wrong-trap' && (
              <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
                Aapne kuch extra / galat lafz (traps) chun liye hain! Upar wale box mein se galat lafz par tap karke hataein ya Hint Audio sunein.
              </div>
            )}

            {puzzleStatus === 'wrong-order' && (
              <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
                Abhi tarteeb ya lafzon ki ginti thodi alag hai — Hint ya Hint Audio ki madad se dobara check karein!
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
