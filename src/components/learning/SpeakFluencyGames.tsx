import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Film,
  Headphones,
  PhoneCall,
  Play,
  RotateCcw,
  Shuffle,
  Sliders,
  Sparkles,
  Volume2,
  XCircle,
  Zap,
} from 'lucide-react';
import { ALL_DICTIONARY_COMPACT_PAGES } from '../../data/coreSpoken3000All';
import {
  CONFUSING_WORDS_LIST,
  DICTATION_ITEMS,
  FAST_THINKING_PROMPTS,
  MOVIE_FAST_ENGLISH,
  PHONE_CALL_SCENARIOS,
  TONE_SWITCHER_ITEMS,
  type DictationItem,
} from '../../data/extraPracticeData';
import { recordMistakeItem } from '../../lib/mistakeBankStore';
import { speakEnglish } from '../../lib/speechEngine';

export type FluencyGameMode = 'phone' | 'tones' | 'movies' | 'dictation' | 'fastthink';

interface SpeakFluencyGamesProps {
  mode: FluencyGameMode;
  speechRate: 0.75 | 1;
  showRoman: boolean;
  onPracticeSuccess: (sentence: string) => void;
}

export const SpeakFluencyGames: React.FC<SpeakFluencyGamesProps> = ({
  mode,
  speechRate,
  showRoman,
  onPracticeSuccess,
}) => {
  // 1. Phone Call Simulator
  const [callId, setCallId] = useState(PHONE_CALL_SCENARIOS[0].id);
  const [callStepId, setCallStepId] = useState(PHONE_CALL_SCENARIOS[0].startStepId);
  const [callFeedback, setCallFeedback] = useState<string | null>(null);

  // 2. 3-Tone Switcher
  const [activeToneMode, setActiveToneMode] = useState<'casual' | 'polite' | 'office'>('polite');

  // 3. Movies & Confusing Words
  const [moviesTab, setMoviesTab] = useState<'fast' | 'confusing'>('fast');
  const [confusingAnswers, setConfusingAnswers] = useState<Record<string, number>>({});

  // 4. Listen & Type Dictation
  const [dictationSource, setDictationSource] = useState<'curated' | 'book4140'>('curated');
  const [dictIdx, setDictIdx] = useState(0);
  const [bookSeed, setBookSeed] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [dictStatus, setDictStatus] = useState<'idle' | 'right' | 'wrong'>('idle');
  const [showDictHint, setShowDictHint] = useState(false);

  // 5. 6-Second Fast Thinking Challenge
  const [ftIdx, setFtIdx] = useState(0);
  const [ftSeconds, setFtSeconds] = useState<number>(6);
  const [ftRunning, setFtRunning] = useState(false);
  const [ftRevealed, setFtRevealed] = useState(false);

  useEffect(() => {
    if (!ftRunning || ftSeconds <= 0) return;
    const t = window.setInterval(() => {
      setFtSeconds((prev) => {
        if (prev <= 1) {
          setFtRunning(false);
          setFtRevealed(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [ftRunning, ftSeconds]);

  const bookDictationPool = useMemo<DictationItem[]>(() => {
    const out: DictationItem[] = [];
    for (const page of ALL_DICTIONARY_COMPACT_PAGES) {
      for (const entry of page.entries) {
        const w = String(entry[0] || '').trim();
        if (w.length >= 4 && w.length <= 13 && /^[a-zA-Z]+$/.test(w)) {
          out.push({
            id: `bk-${w.toLowerCase()}`,
            level: 'Medium',
            targetText: w,
            romanMeaning: String(entry[1] || ''),
            hintRoman: `Bolne ka andaz: ${String(entry[3] || w)} · ${w.length} letters (${w[0].toUpperCase()}...${w[w.length - 1]})`,
          });
        }
        if (out.length >= 450) break;
      }
      if (out.length >= 450) break;
    }
    return out;
  }, []);

  if (mode === 'phone') {
    const scenario =
      PHONE_CALL_SCENARIOS.find((s) => s.id === callId) || PHONE_CALL_SCENARIOS[0];
    const step = scenario.steps[callStepId] || scenario.steps[scenario.startStepId];

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
          <div className="p-4 text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-[#0284C7]" />
            <span>Phone Call Scenarios ({PHONE_CALL_SCENARIOS.length})</span>
          </div>
          {PHONE_CALL_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                setCallId(sc.id);
                setCallStepId(sc.startStepId);
                setCallFeedback(null);
              }}
              className={`w-full text-left p-4 transition-colors cursor-pointer ${
                sc.id === scenario.id
                  ? 'bg-sky-50 dark:bg-sky-950/40'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="text-[11px] font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                {sc.roleLabel}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                {sc.callerName}
              </div>
              {showRoman && (
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {sc.titleRoman}
                </div>
              )}
            </button>
          ))}
        </aside>

        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                Active Call · {scenario.callerName}
              </div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {scenario.titleRoman}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setCallStepId(scenario.startStepId);
                setCallFeedback(null);
              }}
              className="min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Redial Call</span>
            </button>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
                Caller Bol Raha Hai:
              </span>
              <button
                type="button"
                onClick={() => speakEnglish(step.callerLineEnglish, speechRate)}
                className="min-h-[36px] px-3.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Call Sunein</span>
              </button>
            </div>
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
              &quot;{step.callerLineEnglish}&quot;
            </p>
            {showRoman && (
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {step.callerLineRoman}
              </p>
            )}
          </div>

          {callFeedback && (
            <div className="p-3.5 rounded-lg bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 text-xs font-medium text-sky-900 dark:text-sky-200">
              {callFeedback}
            </div>
          )}

          {step.choices.length > 0 ? (
            <div className="space-y-2.5">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                Phone Par Aap Kya Jawab Denge?
              </div>
              {step.choices.map((ch, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0284C7] flex items-center justify-between gap-3 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => {
                      speakEnglish(ch.replyEnglish, speechRate);
                      setCallFeedback(ch.feedbackRoman);
                      if (ch.nextStepId) {
                        setCallStepId(ch.nextStepId);
                      }
                    }}
                    className="flex-1 text-left cursor-pointer"
                  >
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {ch.replyEnglish}
                    </div>
                    {showRoman && (
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {ch.replyRoman}
                      </div>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish(ch.replyEnglish, speechRate)}
                    aria-label="Hear reply"
                    className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-[#0284C7] hover:text-white cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-5 h-5" />
                <span>Call Mukammal Hui!</span>
              </div>
              {step.endingSummaryRoman && (
                <p className="text-xs text-emerald-700 dark:text-emerald-200">
                  {step.endingSummaryRoman}
                </p>
              )}
              <button
                type="button"
                onClick={() => {
                  onPracticeSuccess(scenario.titleRoman);
                  setCallStepId(scenario.startStepId);
                  setCallFeedback(null);
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                Save Call Practice (+15 XP) &amp; Call Again
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (mode === 'tones') {
    const toneMeta = {
      casual: { label: 'Dost / Casual', desc: 'Apne doston aur ghar walon ke saath aam bol-chaal.' },
      polite: { label: 'Adab / Polite', desc: 'Ajnabi, customer ya badon se izzat se baat karne ke liye.' },
      office: { label: 'Office / Pro', desc: 'Boss, email ya official meetings mein bolne ka andaz.' },
    } as const;

    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
              <Sliders className="w-4 h-4" />
              <span>3-TONE SWITCHER · EK BAAT BOLNE KE 3 ANDAZ</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Dost, Adab Aur Office — Sahi Lehja Chunein
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {toneMeta[activeToneMode].desc}
            </p>
          </div>

          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
            {(['casual', 'polite', 'office'] as const).map((tone) => (
              <button
                key={tone}
                type="button"
                onClick={() => setActiveToneMode(tone)}
                className={`px-3.5 py-2 text-xs font-bold rounded-md cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  activeToneMode === tone
                    ? 'bg-[#0284C7] text-white'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {toneMeta[tone].label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TONE_SWITCHER_ITEMS.map((item) => {
            const active = item[activeToneMode];
            return (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
              >
                <div className="text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
                  Situation: {item.situationRoman}
                </div>
                <div className="p-4 rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-800 flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                      {toneMeta[activeToneMode].label}
                    </div>
                    <div className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {active.english}
                    </div>
                    {showRoman && (
                      <div className="text-xs text-slate-600 dark:text-slate-300">
                        {active.roman}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      speakEnglish(active.english, speechRate);
                      onPracticeSuccess(active.english);
                    }}
                    className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg bg-[#0284C7] text-white cursor-pointer shrink-0"
                    aria-label="Hear tone phrase"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Quick comparison preview */}
                <div className="grid grid-cols-3 gap-2 text-[11px] pt-1">
                  {(['casual', 'polite', 'office'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setActiveToneMode(t);
                        speakEnglish(item[t].english, speechRate);
                      }}
                      className={`p-2 rounded border text-left cursor-pointer truncate ${
                        activeToneMode === t
                          ? 'border-[#0284C7] bg-white dark:bg-slate-800 font-bold text-[#0284C7] dark:text-[#38BDF8]'
                          : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                      }`}
                      title={item[t].english}
                    >
                      {t === 'casual' ? 'Dost' : t === 'polite' ? 'Adab' : 'Office'}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (mode === 'movies') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
              <Film className="w-4 h-4" />
              <span>FAST ENGLISH &amp; CONFUSING WORDS GUIDE</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Filmon Wali Tez English &amp; Ek Jaise Lafzon Ka Farq
            </h2>
          </div>

          <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setMoviesTab('fast')}
              className={`px-3.5 py-2 text-xs font-bold rounded-md cursor-pointer whitespace-nowrap shrink-0 ${
                moviesTab === 'fast'
                  ? 'bg-[#0284C7] text-white'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              Movie Slang ({MOVIE_FAST_ENGLISH.length})
            </button>
            <button
              type="button"
              onClick={() => setMoviesTab('confusing')}
              className={`px-3.5 py-2 text-xs font-bold rounded-md cursor-pointer whitespace-nowrap shrink-0 ${
                moviesTab === 'confusing'
                  ? 'bg-[#0284C7] text-white'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              Confusing Words ({CONFUSING_WORDS_LIST.length})
            </button>
          </div>
        </div>

        {moviesTab === 'fast' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MOVIE_FAST_ENGLISH.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                    {item.kind} · ({item.spokenHint})
                  </span>
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.exampleEnglish, speechRate)}
                    className="min-h-[34px] px-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Sunein</span>
                  </button>
                </div>
                <div>
                  <div className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {item.phrase}
                  </div>
                  <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    = {item.fullOrMeaning}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 space-y-1">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {item.exampleEnglish}
                  </div>
                  {showRoman && (
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      {item.exampleRoman}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONFUSING_WORDS_LIST.map((pair) => {
              const picked = confusingAnswers[pair.id];
              return (
                <div
                  key={pair.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
                >
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
                    {pair.title}
                  </h3>
                  <div className="space-y-2.5">
                    {pair.entries.map((entry) => (
                      <div
                        key={entry.word}
                        className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <div className="text-sm font-bold text-[#0284C7] dark:text-[#38BDF8]">
                            {entry.word}{' '}
                            <span className="font-normal text-slate-600 dark:text-slate-300">
                              — {entry.meaningRoman}
                            </span>
                          </div>
                          <div className="text-xs font-semibold text-slate-900 dark:text-white">
                            {entry.example}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            Tip: {entry.tipRoman}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglish(entry.example, speechRate)}
                          aria-label={`Hear ${entry.word}`}
                          className="p-2 rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#0284C7] cursor-pointer shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-[#0284C7]" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Quick Test */}
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      Quick Check: {pair.quickCheckPromptRoman}
                    </div>
                    <div className="space-y-1.5">
                      {pair.options.map((opt, idx) => {
                        const chosen = picked === idx;
                        const right = idx === pair.correctIndex;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setConfusingAnswers((prev) => ({ ...prev, [pair.id]: idx }));
                              if (right) {
                                speakEnglish(opt, speechRate);
                                onPracticeSuccess(opt);
                              }
                            }}
                            className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                              picked === undefined
                                ? 'border-slate-200 dark:border-slate-700 hover:border-[#0284C7]'
                                : right
                                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                                : chosen
                                ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'
                                : 'border-slate-200 dark:border-slate-800 opacity-55'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  if (mode === 'dictation') {
    const activeList = dictationSource === 'curated' ? DICTATION_ITEMS : bookDictationPool;
    const safeIdx =
      dictationSource === 'curated'
        ? dictIdx % Math.max(1, activeList.length)
        : (dictIdx + bookSeed) % Math.max(1, activeList.length);
    const current = activeList[safeIdx] || DICTATION_ITEMS[0];

    const handleCheckDictation = (e: React.FormEvent) => {
      e.preventDefault();
      const normUser = typedText.trim().toLowerCase().replace(/[.!?,'"]/g, '').replace(/\s+/g, ' ');
      const normTarget = current.targetText
        .trim()
        .toLowerCase()
        .replace(/[.!?,'"]/g, '')
        .replace(/\s+/g, ' ');

      if (!normUser) return;
      if (normUser === normTarget) {
        setDictStatus('right');
        onPracticeSuccess(current.targetText);
      } else {
        setDictStatus('wrong');
        recordMistakeItem({
          id: `dic-${current.targetText.toLowerCase()}`,
          prompt: `Sun kar likhein (${current.romanMeaning})`,
          correctAnswer: current.targetText,
          romanMeaning: current.hintRoman,
          audioText: current.targetText,
          source: 'Dictation',
        });
      }
    };

    const nextDictItem = () => {
      setDictIdx((i) => i + 1);
      setTypedText('');
      setDictStatus('idle');
      setShowDictHint(false);
    };

    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                <Headphones className="w-4 h-4" />
                <span>LISTEN &amp; TYPE DICTATION · IMALAA &amp; SUNNE KA TEST</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                Aawaz Sunein Aur Sahih Spelling Likhein
              </h2>
            </div>

            <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => {
                  setDictationSource('curated');
                  setDictIdx(0);
                  setTypedText('');
                  setDictStatus('idle');
                }}
                className={`px-3 py-1.5 text-xs font-bold rounded-md cursor-pointer ${
                  dictationSource === 'curated'
                    ? 'bg-[#0284C7] text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Core Drills
              </button>
              <button
                type="button"
                onClick={() => {
                  setDictationSource('book4140');
                  setBookSeed((s) => s + 17);
                  setTypedText('');
                  setDictStatus('idle');
                }}
                className={`px-3 py-1.5 text-xs font-bold rounded-md cursor-pointer ${
                  dictationSource === 'book4140'
                    ? 'bg-[#0284C7] text-white'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                4,140 Book Words
              </button>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span>
                Level: <strong>{current.level}</strong> · Meaning: <strong>{current.romanMeaning}</strong>
              </span>
              <span>
                {safeIdx + 1} / {activeList.length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => speakEnglish(current.targetText, 0.75)}
                className="min-h-[44px] px-5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>Slow 0.75x Sunein</span>
              </button>
              <button
                type="button"
                onClick={() => speakEnglish(current.targetText, 1)}
                className="min-h-[44px] px-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-[#0284C7]" />
                <span>Normal 1.0x</span>
              </button>
              <button
                type="button"
                onClick={() => setShowDictHint((v) => !v)}
                className="min-h-[44px] px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                {showDictHint ? 'Hint Chhupayein' : 'Spelling Hint'}
              </button>
            </div>

            {showDictHint && (
              <p className="text-xs font-medium text-amber-700 dark:text-amber-300">
                Hint: {current.hintRoman}
              </p>
            )}
          </div>

          <form onSubmit={handleCheckDictation} className="space-y-3">
            <label
              htmlFor="dictation-input"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Jo Suna Woh English Mein Type Karein:
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="dictation-input"
                type="text"
                value={typedText}
                onChange={(e) => {
                  setTypedText(e.target.value);
                  setDictStatus('idle');
                }}
                placeholder="Yahan type karein..."
                autoComplete="off"
                spellCheck={false}
                className="flex-1 min-h-[46px] px-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-base font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
              />
              <button
                type="submit"
                className="min-h-[46px] px-6 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                Check Spelling
              </button>
            </div>
          </form>

          {dictStatus === 'right' && (
            <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-5 h-5" />
                <span>Bilkul Sahi Spelling! (+15 XP) — &quot;{current.targetText}&quot;</span>
              </div>
              <button
                type="button"
                onClick={nextDictItem}
                className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer shrink-0"
              >
                Next →
              </button>
            </div>
          )}

          {dictStatus === 'wrong' && (
            <div className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-1.5 text-xs text-rose-800 dark:text-rose-200">
              <div className="flex items-center gap-1.5 font-bold">
                <XCircle className="w-4 h-4" />
                <span>Spelling thodi alag hai — yeh Mistake Bank mein save ho gaya!</span>
              </div>
              <div>
                Sahih Spelling: <strong className="text-sm">{current.targetText}</strong>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setBookSeed((s) => s + 29);
                nextDictItem();
              }}
              className="min-h-[38px] px-3.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>Random Word / Skip</span>
            </button>
            <button
              type="button"
              onClick={nextDictItem}
              className="min-h-[38px] px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Agla</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // MODE 5: 6-SECOND FAST THINKING CHALLENGE
  const prompt = FAST_THINKING_PROMPTS[ftIdx] || FAST_THINKING_PROMPTS[0];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
              <Zap className="w-4 h-4" />
              <span>6-SECOND FAST THINKING · TEZ SOCHNE KI MASHQ</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Timer Khatam Hone Se Pehle English Mein Jawab Bolein
            </h2>
          </div>

          <div
            className={`px-4 py-2 rounded-xl border text-lg font-bold tabular-nums inline-flex items-center gap-2 ${
              ftRunning && ftSeconds <= 2
                ? 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white'
            }`}
          >
            <Clock className="w-4 h-4 text-[#0284C7]" />
            <span>{ftSeconds}s</span>
          </div>
        </div>

        <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
          <div className="text-xs font-bold text-[#0284C7] dark:text-[#38BDF8] tabular-nums">
            {prompt.contextTag} · Prompt {ftIdx + 1} / {FAST_THINKING_PROMPTS.length}
          </div>
          <p className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
            {prompt.situationRoman}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setFtSeconds(6);
              setFtRevealed(false);
              setFtRunning(true);
            }}
            className="min-h-[44px] px-5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>{ftRunning ? 'Restart 6s Timer' : '6s Challenge Shuru Karein'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setFtRunning(false);
              setFtRevealed(true);
            }}
            className="min-h-[44px] px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 inline mr-1.5 text-amber-500" />
            <span>Sample Jawab Dikhayein</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setFtIdx((i) => (i + 1) % FAST_THINKING_PROMPTS.length);
              setFtSeconds(6);
              setFtRunning(false);
              setFtRevealed(false);
            }}
            className="min-h-[44px] px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer ml-auto"
          >
            <span>Agla Challenge</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {ftRevealed && (
          <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
              Best Natural Answers — Sun Kar Dohrayein:
            </div>
            {prompt.sampleAnswers.map((ans, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {ans.english}
                  </div>
                  {showRoman && (
                    <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      {ans.roman}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    speakEnglish(ans.english, speechRate);
                    onPracticeSuccess(ans.english);
                  }}
                  className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg bg-emerald-600 text-white cursor-pointer shrink-0"
                  aria-label="Hear sample answer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
