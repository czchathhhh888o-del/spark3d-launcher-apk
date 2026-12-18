import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Layers,
  RotateCcw,
  Volume2,
  Wrench,
  XCircle,
} from 'lucide-react';
import {
  SENTENCE_EXPANSIONS,
  SPOT_MISTAKE_ROUNDS,
  WH_QUESTION_ITEMS,
} from '../../data/extraPracticeData';
import { recordMistakeItem } from '../../lib/mistakeBankStore';
import { speakEnglish } from '../../lib/speechEngine';

interface GrammarPracticeGamesProps {
  mode: 'expander' | 'wh' | 'spot';
  speechRate: 0.75 | 1;
  showRoman: boolean;
  onPracticeSuccess: (sentence: string) => void;
}

export const GrammarPracticeGames: React.FC<GrammarPracticeGamesProps> = ({
  mode,
  speechRate,
  showRoman,
  onPracticeSuccess,
}) => {
  // 1. Sentence Expander state
  const [expIdx, setExpIdx] = useState(0);
  const [revealedSteps, setRevealedSteps] = useState(1);

  // 2. Wh-Questions state
  const [whIdx, setWhIdx] = useState(0);
  const [whChoice, setWhChoice] = useState<number | null>(null);

  // 3. Spot the Mistake state
  const [spotIdx, setSpotIdx] = useState(0);
  const [pickedTokenIdx, setPickedTokenIdx] = useState<number | null>(null);
  const [pickedFixIdx, setPickedFixIdx] = useState<number | null>(null);
  const [spotSolvedCount, setSpotSolvedCount] = useState(0);

  if (mode === 'expander') {
    const active = SENTENCE_EXPANSIONS[expIdx] || SENTENCE_EXPANSIONS[0];
    const visibleSteps = active.steps.slice(0, revealedSteps);
    const hasMore = revealedSteps < active.steps.length;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                <Layers className="w-4 h-4" />
                <span>SENTENCE EXPANSION LAB · 2 LAFZ SE POORA JUMLA</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                {active.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setExpIdx((i) => (i - 1 + SENTENCE_EXPANSIONS.length) % SENTENCE_EXPANSIONS.length);
                  setRevealedSteps(1);
                }}
                className="min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer hover:border-[#0284C7] whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Prev</span>
              </button>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums px-1">
                {expIdx + 1} / {SENTENCE_EXPANSIONS.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  setExpIdx((i) => (i + 1) % SENTENCE_EXPANSIONS.length);
                  setRevealedSteps(1);
                }}
                className="min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer hover:border-[#0284C7] whitespace-nowrap shrink-0"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SENTENCE_EXPANSIONS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setExpIdx(idx);
                  setRevealedSteps(1);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  idx === expIdx
                    ? 'bg-[#0284C7] text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {idx + 1}. {item.starter}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {visibleSteps.map((step, sIdx) => (
              <div
                key={step.levelLabel}
                className={`p-4 sm:p-5 rounded-xl border transition-colors ${
                  sIdx === visibleSteps.length - 1
                    ? 'border-[#0284C7] bg-sky-50/70 dark:bg-sky-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-[11px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
                      {step.levelLabel}
                    </div>
                    <div className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      {step.english}
                    </div>
                    {showRoman && (
                      <div className="text-sm text-slate-700 dark:text-slate-200">
                        {step.roman}
                      </div>
                    )}
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Naya hissa: {step.addedNoteRoman}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(step.english, speechRate)}
                    aria-label={`Hear ${step.english}`}
                    className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {hasMore ? (
              <button
                type="button"
                onClick={() => {
                  const next = revealedSteps + 1;
                  setRevealedSteps(next);
                  const step = active.steps[next - 1];
                  if (step) {
                    speakEnglish(step.english, speechRate);
                    if (next === active.steps.length) {
                      onPracticeSuccess(step.english);
                    }
                  }
                }}
                className="min-h-[44px] px-5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                + Agla Hissa Jodein (Step {revealedSteps + 1} / {active.steps.length})
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setExpIdx((i) => (i + 1) % SENTENCE_EXPANSIONS.length);
                  setRevealedSteps(1);
                }}
                className="min-h-[44px] px-5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                Mukammal! Agla Starter Kholien →
              </button>
            )}
            <button
              type="button"
              onClick={() => setRevealedSteps(active.steps.length)}
              className="min-h-[44px] px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer whitespace-nowrap shrink-0"
            >
              Sab Steps Dikhayein
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'wh') {
    const activeWh = WH_QUESTION_ITEMS[whIdx] || WH_QUESTION_ITEMS[0];
    const answered = whChoice !== null;
    const isRight = whChoice === activeWh.answerIndex;

    return (
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800">
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              Sawal Poochhne Wale 10 Lafz (Wh-Words)
            </div>
          </div>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {WH_QUESTION_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setWhIdx(idx);
                  setWhChoice(null);
                }}
                className={`w-full text-left p-3.5 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                  idx === whIdx
                    ? 'bg-sky-50 dark:bg-sky-950/40'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <div>
                  <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {item.whWord}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {item.urduMeaning}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            ))}
          </div>
        </aside>

        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                <HelpCircle className="w-4 h-4" />
                <span>SAWAL BANANE KA ASLI FORMULA</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {activeWh.whWord} — {activeWh.urduMeaning}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => speakEnglish(activeWh.correctExample, speechRate)}
              className="min-h-[40px] px-4 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Volume2 className="w-4 h-4" />
              <span>Misal Sunein</span>
            </button>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Formula (Tarteeb):
            </div>
            <div className="font-formula text-sm font-bold text-[#0284C7] dark:text-[#38BDF8]">
              {activeWh.formula}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50/70 dark:bg-rose-950/30 space-y-1">
              <div className="text-xs font-bold text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
                <XCircle className="w-4 h-4" />
                <span>Aam Desi Galti (Galat)</span>
              </div>
              <div className="text-sm font-semibold text-rose-900 dark:text-rose-200 line-through">
                {activeWh.wrongExample}
              </div>
            </div>

            <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30 space-y-1">
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Sahih Natural English</span>
              </div>
              <div className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                {activeWh.correctExample}
              </div>
              {showRoman && (
                <div className="text-xs text-emerald-700 dark:text-emerald-300">
                  {activeWh.romanExample}
                </div>
              )}
            </div>
          </div>

          {/* Interactive Mini Check */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
              Quick Check — Sahih Sawal Chunein:
            </div>
            <div className="text-base font-bold text-slate-900 dark:text-white">
              {activeWh.quizPromptRoman}
            </div>
            <div className="grid grid-cols-1 gap-2">
              {activeWh.options.map((opt, idx) => {
                const selected = whChoice === idx;
                const rightOpt = idx === activeWh.answerIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setWhChoice(idx);
                      if (idx === activeWh.answerIndex) {
                        speakEnglish(opt, speechRate);
                        onPracticeSuccess(opt);
                      }
                    }}
                    className={`p-3.5 rounded-lg border text-left text-sm font-semibold transition-colors cursor-pointer ${
                      !answered
                        ? 'border-slate-200 dark:border-slate-700 hover:border-[#0284C7] text-slate-800 dark:text-slate-100'
                        : rightOpt
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                        : selected
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                        : 'border-slate-200 dark:border-slate-800 opacity-60'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {answered && (
              <p
                className={`text-xs font-semibold ${
                  isRight
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-700 dark:text-rose-400'
                }`}
              >
                {isRight
                  ? 'Bilkul Sahi! Helping verb (is/are/do/did) hamesha subject se pehle aata hai. (+15 XP)'
                  : 'Dhyan dein: English sawal mein "you/she/he" se pehle "are/did/is" aata hai.'}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // MODE 3: SPOT THE MISTAKE GAME
  const round = SPOT_MISTAKE_ROUNDS[spotIdx] || SPOT_MISTAKE_ROUNDS[0];
  const tappedWrongToken = pickedTokenIdx === round.wrongIndex;
  const fixedRight = pickedFixIdx === round.correctFixIndex;

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
              <Wrench className="w-4 h-4" />
              <span>SPOT THE MISTAKE GAME · GALAT LAFZ PAKDEIN</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Is Jumle Mein Ek Galti Chhupi Hai — Us Par Tap Karein
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs tabular-nums">
            <span className="font-bold text-emerald-700 dark:text-emerald-400">
              Fixed: {spotSolvedCount}
            </span>
            <span>·</span>
            <span className="font-semibold text-slate-500 dark:text-slate-400">
              {spotIdx + 1} / {SPOT_MISTAKE_ROUNDS.length}
            </span>
          </div>
        </div>

        {/* Interactive Clickable Word Chips */}
        <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center gap-2.5">
          {round.tokens.map((tok, idx) => {
            const isPicked = pickedTokenIdx === idx;
            const isWrongTarget = idx === round.wrongIndex;
            let cls =
              'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white hover:border-[#0284C7]';
            if (isPicked && isWrongTarget) {
              cls =
                'border-amber-500 bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 ring-2 ring-amber-400/40';
            } else if (isPicked && !isWrongTarget) {
              cls =
                'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200';
            }
            return (
              <button
                key={`${round.id}-${idx}`}
                type="button"
                onClick={() => {
                  setPickedTokenIdx(idx);
                  setPickedFixIdx(null);
                  if (idx !== round.wrongIndex) {
                    recordMistakeItem({
                      id: `spot-${round.id}`,
                      prompt: `Galti pakdein: "${round.tokens.join(' ')}"`,
                      correctAnswer: round.correctedSentence,
                      romanMeaning: round.ruleRoman,
                      audioText: round.correctedSentence,
                      source: 'Spot Mistake',
                    });
                  }
                }}
                className={`px-4 py-2.5 rounded-lg border text-base sm:text-lg font-bold transition-colors cursor-pointer ${cls}`}
              >
                {tok}
              </button>
            );
          })}
        </div>

        {pickedTokenIdx !== null && !tappedWrongToken && (
          <p className="text-xs font-semibold text-rose-700 dark:text-rose-400">
            &quot;{round.tokens[pickedTokenIdx]}&quot; bilkul theek hai! Kisi aur lafz ko check karein.
          </p>
        )}

        {tappedWrongToken && (
          <div className="space-y-4 p-5 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30">
            <div className="text-sm font-bold text-amber-900 dark:text-amber-200">
              Shabash! Galat lafz &quot;{round.tokens[round.wrongIndex]}&quot; pakad liya — ab iski jagah sahih lafz chunein:
            </div>
            <div className="flex flex-wrap gap-2">
              {round.fixOptions.map((opt, idx) => {
                const chosen = pickedFixIdx === idx;
                const right = idx === round.correctFixIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setPickedFixIdx(idx);
                      if (idx === round.correctFixIndex) {
                        setSpotSolvedCount((c) => c + 1);
                        speakEnglish(round.correctedSentence, speechRate);
                        onPracticeSuccess(round.correctedSentence);
                      } else {
                        recordMistakeItem({
                          id: `spot-${round.id}`,
                          prompt: `Fix sentence: "${round.tokens.join(' ')}"`,
                          correctAnswer: round.correctedSentence,
                          romanMeaning: round.ruleRoman,
                          audioText: round.correctedSentence,
                          source: 'Spot Mistake',
                        });
                      }
                    }}
                    className={`px-4 py-2 rounded-lg border text-sm font-bold cursor-pointer transition-colors ${
                      pickedFixIdx === null
                        ? 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-[#0284C7] text-slate-900 dark:text-white'
                        : right
                        ? 'border-emerald-500 bg-emerald-600 text-white'
                        : chosen
                        ? 'border-rose-500 bg-rose-600 text-white'
                        : 'border-slate-200 dark:border-slate-800 opacity-55'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {pickedFixIdx !== null && (
              <div className="pt-2 border-t border-amber-200 dark:border-amber-800 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-emerald-800 dark:text-emerald-300">
                      {fixedRight ? '✓ Bilkul Sahih (+15 XP): ' : 'Sahih Jumla: '}
                      {round.correctedSentence}
                    </div>
                    {showRoman && (
                      <div className="text-xs text-slate-600 dark:text-slate-300">
                        {round.romanMeaning}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(round.correctedSentence, speechRate)}
                    className="min-h-[38px] px-3 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Sunein</span>
                  </button>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200">
                  <strong>Rule:</strong> {round.ruleRoman}
                </p>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={() => {
              setPickedTokenIdx(null);
              setPickedFixIdx(null);
            }}
            className="min-h-[40px] px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Round</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSpotIdx((i) => (i + 1) % SPOT_MISTAKE_ROUNDS.length);
              setPickedTokenIdx(null);
              setPickedFixIdx(null);
            }}
            className="min-h-[40px] px-5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Agla Jumla</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
