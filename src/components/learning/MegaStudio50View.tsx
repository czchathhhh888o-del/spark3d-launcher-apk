import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Search,
  Volume2,
} from 'lucide-react';
import {
  ALL_50_FEATURES,
  MEGA_CATEGORIES,
  type MegaCategory,
} from '../../data/megaFeatures50';
import { speakEnglish } from '../../lib/speechEngine';
import type { LearnerProgress } from '../../types/learning';
import { SilentText } from '../book/SilentText';
import { MegaSpecialTools } from './MegaSpecialTools';

const STORAGE_50_DONE = 'bolenglish_50_features_done_v1';

interface MegaStudio50ViewProps {
  progress: LearnerProgress;
  onInspectWord: (word: string) => void;
  onPracticeSuccess: (sentence: string) => void;
  initialFeatureId?: number;
}

export const MegaStudio50View: React.FC<MegaStudio50ViewProps> = ({
  progress,
  onInspectWord,
  onPracticeSuccess,
  initialFeatureId = 1,
}) => {
  const [category, setCategory] = useState<'All' | MegaCategory>('All');
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState<number>(initialFeatureId);
  const [quizChoiceMap, setQuizChoiceMap] = useState<Record<string, number>>({});
  const [shuffleRounds, setShuffleRounds] = useState<Record<number, number>>({});
  const [sessionNonce] = useState<number>(() => Math.floor(Math.random() * 100000) + 1);
  const [completedIds, setCompletedIds] = useState<number[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_50_DONE);
      return raw ? (JSON.parse(raw) as number[]) : [];
    } catch {
      return [];
    }
  });

  const filteredFeatures = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_50_FEATURES.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.romanTitle.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [category, search]);

  const activeFeature = useMemo(() => {
    return (
      ALL_50_FEATURES.find((f) => f.id === activeId) ||
      filteredFeatures[0] ||
      ALL_50_FEATURES[0]
    );
  }, [activeId, filteredFeatures]);

  const currentPos = ALL_50_FEATURES.findIndex((f) => f.id === activeFeature.id);
  const prevFeature = currentPos > 0 ? ALL_50_FEATURES[currentPos - 1] : null;
  const nextFeature =
    currentPos >= 0 && currentPos < ALL_50_FEATURES.length - 1
      ? ALL_50_FEATURES[currentPos + 1]
      : null;

  const markFeatureDone = (id: number, label: string) => {
    onPracticeSuccess(`mega-50-${id}:${label}`);
    setCompletedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_50_DONE, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const isDone = completedIds.includes(activeFeature.id);
  const activeRound = shuffleRounds[activeFeature.id] || 0;

  const shuffledQuizzes = useMemo(() => {
    return activeFeature.quiz.map((q, qIdx) => {
      const indexed = q.options.map((text, idx) => ({
        text,
        isCorrect: idx === q.correctIndex,
      }));
      // Deterministic-per-round seeded PRNG (XORshift) so options vary across 0/1/2
      let seed =
        (activeFeature.id * 2654435761 +
          (qIdx + 1) * 1597334677 +
          (activeRound + 1) * 3266489917 +
          sessionNonce * 668265263) >>>
        0;
      const nextRand = () => {
        seed ^= seed << 13;
        seed ^= seed >>> 17;
        seed ^= seed << 5;
        return (seed >>> 0) / 4294967296;
      };
      for (let i = indexed.length - 1; i > 0; i--) {
        const j = Math.floor(nextRand() * (i + 1));
        const tmp = indexed[i];
        indexed[i] = indexed[j];
        indexed[j] = tmp;
      }
      return {
        questionRoman: q.questionRoman,
        explainRoman: q.explainRoman,
        options: indexed.map((item) => item.text),
        correctIndex: Math.max(0, indexed.findIndex((item) => item.isCorrect)),
      };
    });
  }, [activeFeature, activeRound, sessionNonce]);

  const handleReshuffleFeatureQuiz = () => {
    setQuizChoiceMap((prev) => {
      const next = { ...prev };
      activeFeature.quiz.forEach((_, qIdx) => {
        delete next[`${activeFeature.id}-${qIdx}`];
      });
      return next;
    });
    setShuffleRounds((prev) => ({
      ...prev,
      [activeFeature.id]: (prev[activeFeature.id] || 0) + 1,
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              50 Helpful English Tools &amp; Practice Games
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Safar, Doctor, Interview, Office Email, Silent Letters, Phrasal Verbs aur Fast Games — har tool aawaz aur Roman Urdu ke saath.
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="font-display text-xl font-bold text-[#0284C7] dark:text-[#38BDF8] tabular-nums">
              {completedIds.length} / {ALL_50_FEATURES.length} Completed
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Har tool par tap karein aur sunein
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 w-fit">
          {MEGA_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden lg:sticky lg:top-20">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                All Tools ({filteredFeatures.length})
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                #{activeFeature.id} Active
              </span>
            </div>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search e.g. Airport, Email, Prepositions..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
              />
            </div>
          </div>

          <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
            {filteredFeatures.map((item) => {
              const selected = item.id === activeFeature.id;
              const finished = completedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left px-4 py-3 flex items-start justify-between gap-2 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-sky-50 dark:bg-sky-950/40 text-[#0284C7] dark:text-[#38BDF8]'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate">{item.title}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {item.category} · {item.romanTitle}
                    </div>
                  </div>
                  {finished && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
            {filteredFeatures.length === 0 && (
              <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                Koi tool nahi mila — search lafz badal kar dekhein.
              </div>
            )}
          </div>
        </aside>

        <section className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {activeFeature.category} · Feature {activeFeature.id} of {ALL_50_FEATURES.length}
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {activeFeature.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {activeFeature.shortDesc}
              </p>
            </div>

            <button
              type="button"
              onClick={() => markFeatureDone(activeFeature.id, activeFeature.title)}
              className={`min-h-[40px] px-4 inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isDone
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#0284C7] hover:bg-[#0369A1] text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isDone ? 'Practiced ✓' : 'Mark Complete (+15 XP)'}</span>
            </button>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
            <span className="font-semibold text-[#0284C7] dark:text-[#38BDF8]">Smart Tip: </span>
            {activeFeature.tipRoman}
          </div>

          {activeFeature.specialTool && (
            <MegaSpecialTools
              tool={activeFeature.specialTool}
              speechRate={progress.speechRate}
              onComplete={(lbl) => markFeatureDone(activeFeature.id, lbl)}
            />
          )}

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                Practice Sentences (Kisi Bhi Lafz Par Tap Karein Ya Sunein)
              </h3>
              <button
                type="button"
                onClick={() =>
                  speakEnglish(
                    activeFeature.entries.map((e) => e.english).join(' '),
                    progress.speechRate
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[#0284C7] hover:text-white text-slate-800 dark:text-slate-100 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Play All Lines</span>
              </button>
            </div>

            <div className="space-y-3">
              {activeFeature.entries.map((entry, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1.5 min-w-0">
                    {entry.contrast && (
                      <div className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
                        Compare: {entry.contrast}
                      </div>
                    )}
                    <div className="text-base font-medium text-slate-900 dark:text-white leading-snug">
                      <SilentText
                        text={entry.english}
                        highlightSilent={progress.highlightSilent}
                        onInspectWord={onInspectWord}
                      />
                    </div>
                    {progress.showRoman && (
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {entry.romanUrdu}
                      </p>
                    )}
                    {entry.spokenHint && (
                      <p className="font-formula text-xs text-[#0284C7] dark:text-[#38BDF8]">
                        Bolein: &quot;{entry.spokenHint}&quot;
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(entry.english, progress.speechRate)}
                    aria-label={`Hear line ${idx + 1}`}
                    className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white transition-colors cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {shuffledQuizzes.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  Quick Check Quiz
                </h3>
                <button
                  type="button"
                  onClick={handleReshuffleFeatureQuiz}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-bg)] text-xs font-semibold text-[var(--accent-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Shuffle Options</span>
                </button>
              </div>
              {shuffledQuizzes.map((q, qIdx) => {
                const qKey = `${activeFeature.id}-${qIdx}-r${activeRound}`;
                const chosen = quizChoiceMap[`${activeFeature.id}-${qIdx}`];
                const answered = chosen !== undefined;
                return (
                  <div
                    key={qKey}
                    className="p-4 rounded-xl border border-[var(--border-hairline)] bg-slate-50/50 dark:bg-slate-800/30 space-y-3"
                  >
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      {q.questionRoman}
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isPicked = chosen === oIdx;
                        const isCorrect = oIdx === q.correctIndex;
                        return (
                          <button
                            key={`${qKey}-${opt}`}
                            type="button"
                            onClick={() => {
                              setQuizChoiceMap((prev) => ({
                                ...prev,
                                [`${activeFeature.id}-${qIdx}`]: oIdx,
                              }));
                              if (isCorrect) {
                                speakEnglish(opt, progress.speechRate);
                                markFeatureDone(activeFeature.id, opt);
                              }
                            }}
                            className={`text-left px-3.5 py-2.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                              answered && isCorrect
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : isPicked && !isCorrect
                                  ? 'bg-rose-600 text-white border-rose-600'
                                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-[var(--accent-primary)]'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          Wazahat:{' '}
                        </span>
                        {q.explainRoman}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              disabled={!prevFeature}
              onClick={() => prevFeature && setActiveId(prevFeature.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{prevFeature ? `Prev: #${prevFeature.id}` : 'First Tool'}</span>
            </button>

            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {activeFeature.id} / {ALL_50_FEATURES.length}
            </span>

            <button
              type="button"
              disabled={!nextFeature}
              onClick={() => nextFeature && setActiveId(nextFeature.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              <span>{nextFeature ? `Next: #${nextFeature.id}` : 'All 50 Done!'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
