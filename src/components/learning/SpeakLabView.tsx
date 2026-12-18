import React, { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  MessageSquare,
  Mic,
  MicOff,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  DESI_MISTAKES,
  INTERACTIVE_STORIES,
  MOUTH_GUIDES,
  SHADOWING_DRILLS,
} from '../../data/speakUpHubData';
import {
  compareSpokenSentence,
  isSpeechRecognitionSupported,
  speakEnglish,
  startEnglishSpeechCheck,
  type SpokenComparisonResult,
} from '../../lib/speechEngine';
import type { LearnerProgress } from '../../types/learning';
import { SilentText } from '../book/SilentText';
import { SpeakFluencyGames } from './SpeakFluencyGames';

export type SpeakSubTab =
  | 'shadowing'
  | 'mouth'
  | 'mistakes'
  | 'roleplay'
  | 'phone'
  | 'tones'
  | 'movies'
  | 'dictation'
  | 'fastthink';

interface SpeakLabViewProps {
  progress: LearnerProgress;
  onPracticeSuccess: (sentence: string) => void;
  onInspectWord: (word: string) => void;
  initialSubTab?: SpeakSubTab;
  subTabNonce?: number;
}

export const SpeakLabView: React.FC<SpeakLabViewProps> = ({
  progress,
  onPracticeSuccess,
  onInspectWord,
  initialSubTab = 'shadowing',
  subTabNonce = 0,
}) => {
  const [subTab, setSubTab] = useState<SpeakSubTab>(initialSubTab);

  React.useEffect(() => {
    if (subTabNonce > 0) {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab, subTabNonce]);
  const [levelFilter, setLevelFilter] = useState<'All' | 'Easy' | 'Medium' | 'Natural Fast'>('All');
  const [activeDrillId, setActiveDrillId] = useState<string>(SHADOWING_DRILLS[0]?.id || '');
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [micError, setMicError] = useState<string | null>(null);
  const [comparison, setComparison] = useState<SpokenComparisonResult | null>(null);
  const stopMicRef = useRef<(() => void) | null>(null);

  const [mistakeCategory, setMistakeCategory] = useState<string>('All');
  const [activeStoryId, setActiveStoryId] = useState<string>(INTERACTIVE_STORIES[0]?.id || '');
  const [storyNodeId, setStoryNodeId] = useState<string>(
    INTERACTIVE_STORIES[0]?.startNodeId || 'start'
  );
  const [micImgFailed, setMicImgFailed] = useState(false);
  const [cafeImgFailed, setCafeImgFailed] = useState(false);

  const micSupported = isSpeechRecognitionSupported();

  const filteredDrills = useMemo(() => {
    if (levelFilter === 'All') return SHADOWING_DRILLS;
    return SHADOWING_DRILLS.filter((d) => d.level === levelFilter);
  }, [levelFilter]);

  const activeDrill =
    SHADOWING_DRILLS.find((d) => d.id === activeDrillId) || filteredDrills[0] || SHADOWING_DRILLS[0];

  const mistakeCategories = useMemo(() => {
    const set = new Set(DESI_MISTAKES.map((m) => m.category));
    return ['All', ...Array.from(set)];
  }, []);

  const filteredMistakes = useMemo(() => {
    if (mistakeCategory === 'All') return DESI_MISTAKES;
    return DESI_MISTAKES.filter((m) => m.category === mistakeCategory);
  }, [mistakeCategory]);

  const activeStory =
    INTERACTIVE_STORIES.find((s) => s.id === activeStoryId) || INTERACTIVE_STORIES[0];
  const currentStoryNode =
    activeStory.nodes[storyNodeId] || activeStory.nodes[activeStory.startNodeId];

  const handleSelectDrill = (id: string) => {
    if (stopMicRef.current) {
      stopMicRef.current();
      stopMicRef.current = null;
    }
    setIsListening(false);
    setActiveDrillId(id);
    setTranscript('');
    setMicError(null);
    setComparison(null);
  };

  const handleToggleMic = () => {
    if (isListening) {
      stopMicRef.current?.();
      stopMicRef.current = null;
      setIsListening(false);
      return;
    }
    if (!activeDrill) return;

    setTranscript('');
    setMicError(null);
    setComparison(null);
    setIsListening(true);

    const stopFn = startEnglishSpeechCheck({
      onTranscript: (text, isFinal) => {
        setTranscript(text);
        if (text) {
          const result = compareSpokenSentence(activeDrill.english, text);
          setComparison(result);
          if (isFinal && result.accuracy >= 70) {
            onPracticeSuccess(activeDrill.english);
          }
        }
      },
      onError: (reasonRoman) => {
        setMicError(reasonRoman);
        setIsListening(false);
      },
      onEnd: () => {
        setIsListening(false);
      },
    });
    stopMicRef.current = stopFn;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Header Banner with Bespoke Visuals */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Audio Shadowing · Live Mic Check · Real-Life Conversations
            </p>
            <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white text-balance">
              Speak Lab — Bolne Ki Jhijhak Khatam Karein
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Pehle natural teacher ki aawaz 0.75x slow ya 1.0x par sunein, phir mic dabakar khud bolein. Aapki pronunciation aur galat bolne ki aadat yahin theek hogi.
            </p>
          </div>

          {/* Segmented Sub-Navigation */}
          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
            {(
              [
                { id: 'shadowing', label: 'Shadowing & Mic' },
                { id: 'mouth', label: 'Mouth & Tongue' },
                { id: 'mistakes', label: 'Desi Mistakes' },
                { id: 'roleplay', label: 'Roleplay' },
                { id: 'phone', label: 'Phone Call Sim' },
                { id: 'tones', label: '3-Tone Switcher' },
                { id: 'movies', label: 'Movies & Confusing' },
                { id: 'dictation', label: 'Listen & Type' },
                { id: 'fastthink', label: '6s Fast Think' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  subTab === tab.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 min-h-[180px] flex items-end">
            {!micImgFailed ? (
              <img
                src="/src/assets/images/speaking_lab_mic_1797417369976.jpg"
                alt="Studio condenser microphone for English speaking practice"
                referrerPolicy="no-referrer"
                onError={() => setMicImgFailed(true)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-sky-900" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
            <div className="relative z-10 p-4 text-white">
              <div className="text-xs font-semibold">Voice Check</div>
              <div className="text-xs text-slate-200 tabular-nums">
                {progress.practicedSentences.length} Spoken
              </div>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 min-h-[180px] flex items-end">
            {!cafeImgFailed ? (
              <img
                src="/src/assets/images/daily_conversation_cafe_1797417369156.jpg"
                alt="Friendly real-life English conversation at a cafe"
                referrerPolicy="no-referrer"
                onError={() => setCafeImgFailed(true)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-emerald-900" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
            <div className="relative z-10 p-4 text-white">
              <div className="text-xs font-semibold">Live Scenarios</div>
              <div className="text-xs text-slate-200 tabular-nums">
                {INTERACTIVE_STORIES.length} Roleplays
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUBTAB 1: SHADOWING & MIC CHECK */}
      {subTab === 'shadowing' && activeDrill && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Drill List */}
          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-xs font-semibold text-slate-900 dark:text-white">
                Practice Sentences ({filteredDrills.length})
              </div>
              <div className="flex flex-wrap gap-1">
                {(['All', 'Easy', 'Medium', 'Natural Fast'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setLevelFilter(lvl)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                      levelFilter === lvl
                        ? 'bg-[#0284C7] text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 max-h-[520px] overflow-y-auto studio-scroll">
              {filteredDrills.map((drill) => {
                const active = drill.id === activeDrill.id;
                const practiced = progress.practicedSentences.includes(drill.english);
                return (
                  <button
                    key={drill.id}
                    type="button"
                    onClick={() => handleSelectDrill(drill.id)}
                    className={`w-full text-left p-4 transition-colors cursor-pointer ${
                      active
                        ? 'bg-sky-50 dark:bg-sky-950/40'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span>{drill.level}</span>
                      {practiced && (
                        <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                          ✓ Practiced
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white mt-1">
                      {drill.english}
                    </div>
                    {progress.showRoman && (
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                        {drill.roman}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active Mic Stage */}
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{activeDrill.level} · Tap any word for meaning</span>
              <span>Shadowing Practice</span>
            </div>

            <div className="space-y-3">
              <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-snug">
                <SilentText
                  text={activeDrill.english}
                  highlightSilent={progress.highlightSilent}
                  onInspectWord={onInspectWord}
                />
              </div>

              {progress.showRoman && (
                <p className="text-base text-slate-600 dark:text-slate-300">
                  {activeDrill.roman}
                </p>
              )}

              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
                <div className="font-formula text-xs text-[#0284C7] dark:text-[#38BDF8]">
                  Bolne ka flow: {activeDrill.chunkGuide}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Tip: {activeDrill.tipRoman}
                </p>
              </div>
            </div>

            {/* Audio + Mic Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => speakEnglish(activeDrill.english, 0.75)}
                className="min-h-[44px] px-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-100 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Volume2 className="w-4 h-4 text-[#0284C7]" />
                <span>Slow 0.75x</span>
              </button>

              <button
                type="button"
                onClick={() => speakEnglish(activeDrill.english, 1)}
                className="min-h-[44px] px-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-100 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Volume2 className="w-4 h-4 text-[#0284C7]" />
                <span>Normal 1.0x</span>
              </button>

              <button
                type="button"
                onClick={handleToggleMic}
                className={`min-h-[44px] px-5 inline-flex items-center gap-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isListening
                    ? 'bg-rose-600 hover:bg-rose-700 text-white'
                    : 'bg-[#0284C7] hover:bg-[#0369A1] text-white'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                <span>{isListening ? 'Listening... Stop' : 'Mic Se Bolein'}</span>
              </button>

              <button
                type="button"
                onClick={() => onPracticeSuccess(activeDrill.english)}
                className="min-h-[44px] px-4 inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>I Spoke It (+15 XP)</span>
              </button>
            </div>

            {!micSupported && (
              <p className="text-xs text-amber-700 dark:text-amber-400">
                Note: Live mic check Chrome aur Edge browser mein chalta hai. Aap upar audio sun kar saath bol sakte hain aur &quot;I Spoke It&quot; dabakar progress save kar sakte hain.
              </p>
            )}

            {micError && (
              <div className="p-4 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
                {micError}
              </div>
            )}

            {(transcript || comparison) && (
              <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Aapne Kaha: &quot;{transcript || '...'}&quot;
                  </span>
                  {comparison && (
                    <span
                      className={`text-sm font-bold tabular-nums ${
                        comparison.accuracy >= 75
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      Accuracy: {comparison.accuracy}%
                    </span>
                  )}
                </div>

                {comparison && (
                  <>
                    <div className="flex flex-wrap gap-2">
                      {comparison.wordMatches.map((wm, idx) => (
                        <span
                          key={idx}
                          className={`px-2.5 py-1 rounded-md text-sm font-medium ${
                            wm.matched
                              ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                              : 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300'
                          }`}
                        >
                          {wm.matched ? '✓ ' : '✗ '}
                          {wm.targetWord}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-200">
                      {comparison.feedbackRoman}
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUBTAB 2: MOUTH & TONGUE GUIDE */}
      {subTab === 'mouth' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOUTH_GUIDES.map((guide) => (
            <article
              key={guide.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
            >
              <div className="space-y-1">
                <div className="font-formula text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                  {guide.soundLabel}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {guide.titleRoman}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                  <div className="font-semibold text-slate-900 dark:text-white mb-0.5">
                    Zabaan / Honth Position
                  </div>
                  <div className="text-slate-600 dark:text-slate-300">{guide.tonguePos}</div>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60">
                  <div className="font-semibold text-slate-900 dark:text-white mb-0.5">
                    Hawa (Airflow)
                  </div>
                  <div className="text-slate-600 dark:text-slate-300">{guide.airFlow}</div>
                </div>
              </div>

              <div className="text-xs space-y-1">
                <p className="text-rose-700 dark:text-rose-400">
                  <strong>Aam Galti:</strong> {guide.wrongHabit}
                </p>
                <p className="text-emerald-700 dark:text-emerald-400">
                  <strong>Sahih Tareeqa:</strong> {guide.rightMethodRoman}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                {guide.words.map((w) => (
                  <button
                    key={w.word}
                    type="button"
                    onClick={() => speakEnglish(w.word, progress.speechRate)}
                    className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-[#0284C7] text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {w.word}
                      </span>
                      <Volume2 className="w-3.5 h-3.5 text-[#0284C7]" />
                    </div>
                    <div className="font-formula text-[11px] text-[#0284C7] dark:text-[#38BDF8]">
                      {w.spoken}
                    </div>
                    {progress.showRoman && (
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {w.meaning}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* SUBTAB 3: DESI MISTAKES FIXER */}
      {subTab === 'mistakes' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-1.5">
            {mistakeCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setMistakeCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                  mistakeCategory === cat
                    ? 'bg-[#0284C7] text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredMistakes.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
              >
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {item.category}
                </div>

                <div className="flex items-start gap-2 text-sm text-rose-700 dark:text-rose-400">
                  <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <div>
                    <span className="font-semibold">Galat: </span>
                    <span className="line-through">{item.wrongEnglish}</span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3 p-3 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900">
                  <div className="flex items-start gap-2 text-sm text-emerald-900 dark:text-emerald-200">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <div>
                      <span className="font-semibold">Natural English: </span>
                      <span className="font-bold">{item.naturalEnglish}</span>
                      {progress.showRoman && (
                        <div className="text-xs text-emerald-700 dark:text-emerald-300 mt-0.5">
                          {item.romanMeaning}
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.naturalEnglish, progress.speechRate)}
                    aria-label="Hear natural English"
                    className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-md bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong>Kyun?</strong> {item.whyWrongRoman}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 4: INTERACTIVE ROLEPLAY */}
      {subTab === 'roleplay' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl divide-y divide-slate-200 dark:divide-slate-800">
            {INTERACTIVE_STORIES.map((story) => {
              const active = story.id === activeStory.id;
              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => {
                    setActiveStoryId(story.id);
                    setStoryNodeId(story.startNodeId);
                  }}
                  className={`w-full text-left p-4 transition-colors cursor-pointer ${
                    active
                      ? 'bg-sky-50 dark:bg-sky-950/40'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {story.setting}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    {story.title}
                  </div>
                  {progress.showRoman && (
                    <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                      {story.titleRoman}
                    </div>
                  )}
                </button>
              );
            })}
          </aside>

          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {activeStory.setting}
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {activeStory.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setStoryNodeId(activeStory.startNodeId)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restart</span>
              </button>
            </div>

            {currentStoryNode && (
              <div className="space-y-5">
                <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{currentStoryNode.speaker}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(currentStoryNode.textEnglish, progress.speechRate)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Sunein</span>
                    </button>
                  </div>
                  <div className="text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
                    <SilentText
                      text={currentStoryNode.textEnglish}
                      highlightSilent={progress.highlightSilent}
                      onInspectWord={onInspectWord}
                    />
                  </div>
                  {progress.showRoman && (
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      {currentStoryNode.textRoman}
                    </p>
                  )}
                </div>

                {currentStoryNode.choices && currentStoryNode.choices.length > 0 ? (
                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Aapka Jawab Chunein (Choose Your Reply):
                    </div>
                    <div className="grid grid-cols-1 gap-2.5">
                      {currentStoryNode.choices.map((choice, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#0284C7] transition-colors"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              speakEnglish(choice.labelEnglish, progress.speechRate);
                              setStoryNodeId(choice.nextNodeId);
                            }}
                            className="flex-1 text-left cursor-pointer"
                          >
                            <div className="text-sm font-semibold text-slate-900 dark:text-white">
                              {choice.labelEnglish}
                            </div>
                            {progress.showRoman && (
                              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                {choice.labelRoman}
                              </div>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              speakEnglish(choice.labelEnglish, progress.speechRate)
                            }
                            aria-label="Hear reply option"
                            className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-[#0284C7] hover:text-white text-slate-700 dark:text-slate-200 cursor-pointer shrink-0"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2">
                    <div className="text-sm font-bold text-emerald-800 dark:text-emerald-300">
                      ✓ Conversation Complete!
                    </div>
                    {currentStoryNode.endingNoteRoman && (
                      <p className="text-xs text-emerald-700 dark:text-emerald-300">
                        {currentStoryNode.endingNoteRoman}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        onPracticeSuccess(activeStory.title);
                        setStoryNodeId(activeStory.startNodeId);
                      }}
                      className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      Save Practice (+15 XP) &amp; Replay
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      {(subTab === 'phone' ||
        subTab === 'tones' ||
        subTab === 'movies' ||
        subTab === 'dictation' ||
        subTab === 'fastthink') && (
        <SpeakFluencyGames
          mode={subTab}
          speechRate={progress.speechRate}
          showRoman={progress.showRoman}
          onPracticeSuccess={onPracticeSuccess}
        />
      )}
    </div>
  );
};
