import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Ear,
  Gamepad2,
  Loader2,
  NotebookPen,
  Printer,
  Puzzle,
  RotateCcw,
  Sparkles,
  Timer,
  Volume2,
  Zap,
} from 'lucide-react';
import {
  DETECTIVE_CASES,
  LEVEL_EXAM_QUESTIONS,
  PROFESSION_TRACKS,
  PUZZLE_SENTENCES,
  RAPID_FIRE_QUESTIONS,
  WORD_FAMILIES,
} from '../../data/speakUpHubData';
import { safeFetchJson } from '../../lib/apiBase';
import { speakEnglish } from '../../lib/speechEngine';

interface GamesTrackTabProps {
  speechRate: 0.75 | 1;
  savedWordsCount: number;
  practicedCount: number;
  completedDaysCount: number;
}

type GameTool =
  | 'cricket'
  | 'spot'
  | 'puzzle'
  | 'rapid'
  | 'family'
  | 'detective'
  | 'diary'
  | 'track'
  | 'exam';

const CRICKET_OVERS: Array<{
  bowlerPromptRoman: string;
  options: Array<{ text: string; runs: 0 | 4 | 6; commentRoman: string }>;
}> = [
  {
    bowlerPromptRoman: 'Bouncer! "Pankha chala do" ki natural English chunein:',
    options: [
      { text: 'Open the fan fast!', runs: 0, commentRoman: 'OUT! Fan "open" nahi hota, "turn on" hota hai!' },
      { text: 'Turn on the fan, please.', runs: 6, commentRoman: 'SIXER! Bilkul asli aur polite English!' },
      { text: 'Start the fan opening.', runs: 0, commentRoman: 'Clean Bowled! Sahi phrase "turn on" hai.' },
    ],
  },
  {
    bowlerPromptRoman: 'Yorker! "Maine kal biryani khayi" ka sahi Past jumla:',
    options: [
      { text: 'I eat biryani yesterday.', runs: 0, commentRoman: 'Catch Out! Kal ke liye V2 "ate" lagta hai.' },
      { text: 'I was eaten biryani yesterday.', runs: 0, commentRoman: 'LBW! "Was eaten" ghalat hai.' },
      { text: 'I ate biryani yesterday.', runs: 6, commentRoman: 'WHACK! 6 Runs — V2 bilkul sahi lagaya!' },
    ],
  },
  {
    bowlerPromptRoman: 'Googly! "The umbrella" aur "The university" kaise bolein?',
    options: [
      { text: 'Di umbrella & Da university', runs: 6, commentRoman: 'SUPER SIX! Umbrella vowel aawaz hai ("Di"), University Y-sound hai ("Da")!' },
      { text: 'Da umbrella & Di university', runs: 0, commentRoman: 'Stumped! Donon ulta bol diye.' },
      { text: 'Di umbrella & Di university', runs: 4, commentRoman: 'FOUR! Umbrella sahi tha, bas University mein "Da" bolte hain.' },
    ],
  },
  {
    bowlerPromptRoman: 'Fast Ball! Dost pooche "Where are you?" — best reply:',
    options: [
      { text: 'I am sitting in home.', runs: 0, commentRoman: 'Run Out! Ghar ke liye "at home" bolte hain.' },
      { text: "I'm at home right now, just chilling.", runs: 6, commentRoman: 'SIXER! 100% real-life best friend style!' },
      { text: 'Home inside I am.', runs: 0, commentRoman: 'Bowled! Sahi order: "I am at home."' },
    ],
  },
  {
    bowlerPromptRoman: 'Spin Ball! "Woh rozana subah walk karta hai":',
    options: [
      { text: 'He goes for a walk every morning.', runs: 4, commentRoman: 'CHAUKA (4)! "He" ke saath "goes" aur "for a walk" bilkul fit hai!' },
      { text: 'He go walking everyday morning.', runs: 0, commentRoman: 'Caught! "He" ke saath "goes" aata hai.' },
      { text: 'He is go walk daily.', runs: 0, commentRoman: 'Out! "is go" ek saath nahi aata.' },
    ],
  },
  {
    bowlerPromptRoman: 'Last Ball! Kisi se tameez se bill maangna:',
    options: [
      { text: 'Give bill fast!', runs: 0, commentRoman: 'Hit Wicket! Aise bolna rude lagta hai.' },
      { text: 'Could we have the check, please?', runs: 6, commentRoman: 'WINNING SIX! Native restaurant style!' },
    ],
  },
];

const SPOT_MISTAKE_CASES: Array<{
  id: string;
  brokenEnglish: string;
  romanMeaning: string;
  options: Array<{ label: string; isRight: boolean; fixEnglish: string; whyRoman: string }>;
}> = [
  {
    id: 'sm-1',
    brokenEnglish: 'She do not like drinking cold tea.',
    romanMeaning: 'Usay thandi chai peena pasand nahi.',
    options: [
      { label: 'Change "do" -> "does"', isRight: true, fixEnglish: 'She does not like drinking cold tea.', whyRoman: 'Bilkul sahi! He/She/It ke saath "does not" lagta hai.' },
      { label: 'Change "tea" -> "teas"', isRight: false, fixEnglish: 'She does not like drinking cold tea.', whyRoman: 'Galti "do" mein thi — She ke saath "does" aata hai.' },
    ],
  },
  {
    id: 'sm-2',
    brokenEnglish: 'Please listen me carefully for a minute.',
    romanMeaning: 'Meharbani karke ek minute meri baat ghaur se sunein.',
    options: [
      { label: 'Add "to" after listen ("listen to me")', isRight: true, fixEnglish: 'Please listen to me carefully for a minute.', whyRoman: 'Shabash! "Listen" ke baad hamesha "to" lagta hai (listen to me, listen to music).' },
      { label: 'Change "carefully" -> "careful"', isRight: false, fixEnglish: 'Please listen to me carefully for a minute.', whyRoman: '"Carefully" sahi hai; asli missing word "to" tha ("listen to me").' },
    ],
  },
  {
    id: 'sm-3',
    brokenEnglish: 'I am waiting you outside the main gate.',
    romanMeaning: 'Main bahar main gate par aapka intezaar kar raha hoon.',
    options: [
      { label: 'Add "for" ("waiting for you")', isRight: true, fixEnglish: 'I am waiting for you outside the main gate.', whyRoman: 'Perfect! Wait ke saath hamesha "for" aata hai (wait for me / waiting for you).' },
      { label: 'Change "outside" -> "out"', isRight: false, fixEnglish: 'I am waiting for you outside the main gate.', whyRoman: 'Missing lafz "for" tha — "waiting for you" bolte hain.' },
    ],
  },
  {
    id: 'sm-4',
    brokenEnglish: 'He is married with a doctor.',
    romanMeaning: 'Uski shadi ek doctor se hui hai.',
    options: [
      { label: 'Change "with" -> "to" ("married to")', isRight: true, fixEnglish: 'He is married to a doctor.', whyRoman: 'Zabardast! English mein "married with" ghalat hai, hamesha "married to" bolte hain.' },
      { label: 'Change "is" -> "are"', isRight: false, fixEnglish: 'He is married to a doctor.', whyRoman: '"He is" sahi hai; "married" ke baad "to" aata hai, "with" nahi.' },
    ],
  },
];

interface DiaryEntry {
  id: string;
  date: string;
  original: string;
  corrected: string;
  praiseRoman: string;
}

const STORAGE_DIARY = 'speakup_diary_entries_v1';
const STORAGE_RAPID_BEST = 'speakup_rapid_best_v1';
const STORAGE_TRACK_ID = 'speakup_selected_track_v1';
const STORAGE_USER_NAME = 'speakup_learner_name_v1';

export const GamesTrackTab: React.FC<GamesTrackTabProps> = ({
  speechRate,
  savedWordsCount,
  practicedCount,
  completedDaysCount,
}) => {
  const [activeTool, setActiveTool] = useState<GameTool>('cricket');

  // 0A. English Cricket Challenge
  const [cricIdx, setCricIdx] = useState(0);
  const [cricRuns, setCricRuns] = useState(0);
  const [cricWickets, setCricWickets] = useState(0);
  const [cricBallNote, setCricBallNote] = useState<string>('');

  // 0B. Spot the Mistake Detective
  const [spotIdx, setSpotIdx] = useState(0);
  const [spotPicked, setSpotPicked] = useState<number | null>(null);

  // 1. Sentence Puzzle Race
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const currentPuzzle = PUZZLE_SENTENCES[puzzleIdx] || PUZZLE_SENTENCES[0];
  const puzzleTokens = useMemo(() => {
    const words = currentPuzzle.english.split(/\s+/).filter(Boolean);
    const traps = currentPuzzle.distractors || [];
    const combined = [
      ...words.map((w, i) => ({ id: `${puzzleIdx}-r-${i}-${w}`, word: w })),
      ...traps.map((w, i) => ({ id: `${puzzleIdx}-t-${i}-${w}`, word: w })),
    ];
    const seed = puzzleIdx + 7;
    return combined
      .map((tok, idx) => ({
        ...tok,
        weight: (idx * 19 + seed * 13 + tok.word.length * 5) % 97,
      }))
      .sort((a, b) => a.weight - b.weight);
  }, [currentPuzzle.english, currentPuzzle.distractors, puzzleIdx]);
  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const [puzzleScore, setPuzzleScore] = useState(0);

  // 2. 1-Minute Rapid Fire Quiz
  const [rapidRunning, setRapidRunning] = useState(false);
  const [rapidTimeLeft, setRapidTimeLeft] = useState(60);
  const [rapidIdx, setRapidIdx] = useState(0);
  const [rapidScore, setRapidScore] = useState(0);
  const [rapidBest, setRapidBest] = useState<number>(() => {
    try {
      return Number(window.localStorage.getItem(STORAGE_RAPID_BEST) || 0) || 0;
    } catch {
      return 0;
    }
  });

  // 3. Word Family Magic
  const [familyIdx, setFamilyIdx] = useState(0);

  // 4. Listening Detective
  const [caseIdx, setCaseIdx] = useState(0);
  const [detectiveAnswers, setDetectiveAnswers] = useState<Record<number, number>>({});

  // 5. Speaking Diary
  const [diaryDraft, setDiaryDraft] = useState('');
  const [diaryLoading, setDiaryLoading] = useState(false);
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_DIARY);
      return raw ? (JSON.parse(raw) as DiaryEntry[]) : [];
    } catch {
      return [];
    }
  });

  // 6. Custom Occupation Track
  const [trackId, setTrackId] = useState<string>(() => {
    try {
      return window.localStorage.getItem(STORAGE_TRACK_ID) || PROFESSION_TRACKS[0].id;
    } catch {
      return PROFESSION_TRACKS[0].id;
    }
  });

  // 7. Monthly Exam & Certificate
  const [learnerName, setLearnerName] = useState<string>(() => {
    try {
      return window.localStorage.getItem(STORAGE_USER_NAME) || 'SpeakUp Champion';
    } catch {
      return 'SpeakUp Champion';
    }
  });
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);

  useEffect(() => {
    if (!rapidRunning) return;
    if (rapidTimeLeft <= 0) {
      setRapidRunning(false);
      if (rapidScore > rapidBest) {
        setRapidBest(rapidScore);
        try {
          window.localStorage.setItem(STORAGE_RAPID_BEST, String(rapidScore));
        } catch {
          // ignore
        }
      }
      return;
    }
    const id = window.setInterval(() => setRapidTimeLeft((t) => t - 1), 1000);
    return () => window.clearInterval(id);
  }, [rapidRunning, rapidTimeLeft, rapidScore, rapidBest]);

  const builtPuzzleText = pickedIds
    .map((id) => puzzleTokens.find((t) => t.id === id)?.word || '')
    .join(' ');
  const isPuzzleSolved =
    builtPuzzleText.trim().toLowerCase() === currentPuzzle.english.trim().toLowerCase();

  const submitDiaryEntry = async () => {
    const clean = diaryDraft.trim();
    if (!clean || diaryLoading) return;
    setDiaryLoading(true);
    try {
      const result = await safeFetchJson<{
        correctedEnglish?: string;
        praiseRoman?: string;
        error?: string;
      }>('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'diary-check', input: clean }),
      });
      const data = result.data;
      const entry: DiaryEntry = {
        id: String(Date.now()),
        date: new Date().toLocaleDateString(),
        original: clean,
        corrected: data?.correctedEnglish || clean.charAt(0).toUpperCase() + clean.slice(1),
        praiseRoman:
          data?.praiseRoman ||
          (result.ok
            ? 'Shabash! Roz likhne se fluency tez hoti hai.'
            : 'Offline Diary mein save ho gaya! Roz likhte rahein.'),
      };
      const updated = [entry, ...diaryEntries].slice(0, 20);
      setDiaryEntries(updated);
      setDiaryDraft('');
      try {
        window.localStorage.setItem(STORAGE_DIARY, JSON.stringify(updated));
      } catch {
        // ignore
      }
    } finally {
      setDiaryLoading(false);
    }
  };

  const examScoreInfo = useMemo(() => {
    let earned = 0;
    let total = 0;
    for (const q of LEVEL_EXAM_QUESTIONS) {
      total += q.levelWeight;
      if (examAnswers[q.id] === q.correctIndex) earned += q.levelWeight;
    }
    const pct = total > 0 ? Math.round((earned / total) * 100) : 0;
    const levelLabel =
      pct >= 80
        ? 'Fluent Speaker (Level 3)'
        : pct >= 50
          ? 'Confident Intermediate (Level 2)'
          : 'Growing Beginner (Level 1)';
    return { pct, levelLabel };
  }, [examAnswers]);

  const currentTrack = PROFESSION_TRACKS.find((t) => t.id === trackId) || PROFESSION_TRACKS[0];
  const currentFamily = WORD_FAMILIES[familyIdx] || WORD_FAMILIES[0];
  const currentCase = DETECTIVE_CASES[caseIdx] || DETECTIVE_CASES[0];
  const currentRapid = RAPID_FIRE_QUESTIONS[rapidIdx] || RAPID_FIRE_QUESTIONS[0];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {[
          { id: 'cricket' as const, label: 'Cricket Quiz', icon: Zap },
          { id: 'spot' as const, label: 'Spot Mistake', icon: CheckCircle2 },
          { id: 'puzzle' as const, label: 'Word Puzzle', icon: Puzzle },
          { id: 'rapid' as const, label: '60s Quiz', icon: Timer },
          { id: 'family' as const, label: 'Word Family', icon: Sparkles },
          { id: 'detective' as const, label: 'Audio Case', icon: Ear },
          { id: 'diary' as const, label: 'My Diary', icon: NotebookPen },
          { id: 'track' as const, label: 'Job Track', icon: Briefcase },
          { id: 'exam' as const, label: 'Certificate', icon: Award },
        ].map((item) => {
          const Icon = item.icon;
          const active = activeTool === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTool(item.id)}
              className={`min-h-[40px] px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                active
                  ? 'bg-gradient-to-r from-[#0284C7] to-[#059669] text-white border-transparent shadow-sm'
                  : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC]'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* 0A. English Cricket Super Over */}
      {activeTool === 'cricket' && (() => {
        const ball = CRICKET_OVERS[cricIdx % CRICKET_OVERS.length];
        const overDone = cricWickets >= 3;
        return (
          <div className="rounded-2xl border border-[#86EFAC] dark:border-[#065F46] bg-gradient-to-br from-[#ECFDF5] via-[#FFFCF5] to-[#F0F9FF] dark:from-[#0F172A] dark:to-[#0C241E] p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
                  English Cricket Super Over (Chakka / Chauka Maarein!)
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  Har ball par sahi natural English chunein — ghalat par wicket giregi!
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold tabular-nums">
                <span className="px-2.5 py-1 rounded-lg bg-[#059669] text-white">
                  {cricRuns} / {cricWickets}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155]">
                  Ball {(cricIdx % CRICKET_OVERS.length) + 1}/{CRICKET_OVERS.length}
                </span>
              </div>
            </div>

            {overDone ? (
              <div className="rounded-xl bg-white dark:bg-[#151923] border border-[#E2E8F0] dark:border-[#334155] p-5 text-center space-y-3">
                <p className="font-book text-xl font-bold text-[#0F172A] dark:text-white">
                  All Out! Final Score: {cricRuns} Runs
                </p>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  Nayi innings shuru karein aur pichhla score todein!
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCricIdx(0);
                    setCricRuns(0);
                    setCricWickets(0);
                    setCricBallNote('');
                  }}
                  className="min-h-[42px] px-5 rounded-xl bg-[#059669] text-white text-xs font-bold cursor-pointer"
                >
                  New Match Start Karein
                </button>
              </div>
            ) : (
              <div className="rounded-xl bg-white dark:bg-[#151923] border border-[#CBD5E1] dark:border-[#334155] p-4 space-y-3">
                <p className="font-book text-base sm:text-lg font-bold text-[#0F172A] dark:text-white">
                  {ball.bowlerPromptRoman}
                </p>
                <div className="space-y-2">
                  {ball.options.map((opt) => (
                    <button
                      key={opt.text}
                      type="button"
                      onClick={() => {
                        setCricRuns((r) => r + opt.runs);
                        if (opt.runs === 0) setCricWickets((w) => w + 1);
                        setCricBallNote(opt.commentRoman);
                        if (opt.runs > 0) speakEnglish(opt.text, speechRate);
                        setCricIdx((i) => i + 1);
                      }}
                      className="w-full text-left min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] hover:border-[#059669] bg-[#F8FAFC] dark:bg-[#1E293B] text-xs sm:text-sm font-semibold cursor-pointer flex items-center justify-between gap-2"
                    >
                      <span>{opt.text}</span>
                      <Volume2 className="w-3.5 h-3.5 text-[#0284C7] shrink-0" />
                    </button>
                  ))}
                </div>
                {cricBallNote && (
                  <p className="text-xs font-bold text-[#047857] dark:text-[#34D399] bg-[#ECFDF5] dark:bg-[#064E3B]/40 rounded-lg px-3 py-2">
                    Commentary: {cricBallNote}
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })()}

      {/* 0B. Spot the Mistake Detective */}
      {activeTool === 'spot' && (() => {
        const sc = SPOT_MISTAKE_CASES[spotIdx % SPOT_MISTAKE_CASES.length];
        const pickedOpt = spotPicked !== null ? sc.options[spotPicked] : null;
        return (
          <div className="rounded-2xl border border-[#FECDD3] dark:border-[#881337] bg-gradient-to-br from-[#FFF1F2] via-[#FFFCF5] to-[#F0F9FF] dark:from-[#0F172A] dark:to-[#2C0F19] p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
                  Spot the Mistake — Jumle Ki Galti Pakdein
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  Is English jumle mein ek aam galti chhupi hai — sahi sudhar chunein!
                </p>
              </div>
              <span className="text-xs font-bold tabular-nums text-[#E11D48] dark:text-[#FDA4AF]">
                {(spotIdx % SPOT_MISTAKE_CASES.length) + 1} / {SPOT_MISTAKE_CASES.length}
              </span>
            </div>

            <div className="rounded-xl bg-white dark:bg-[#151923] border border-[#CBD5E1] dark:border-[#334155] p-4 space-y-3">
              <div className="rounded-lg bg-[#FEF2F2] dark:bg-[#3B121D] p-3 space-y-1">
                <p className="font-book text-base sm:text-lg font-bold text-[#B91C1C] dark:text-[#FCA5A5]">
                  &ldquo;{sc.brokenEnglish}&rdquo;
                </p>
                <p className="text-xs text-[#7F1D1D] dark:text-[#FECACA]">{sc.romanMeaning}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {sc.options.map((opt, idx) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => {
                      setSpotPicked(idx);
                      if (opt.isRight) speakEnglish(opt.fixEnglish, speechRate);
                    }}
                    className={`min-h-[44px] p-3 rounded-xl border text-left text-xs font-bold cursor-pointer ${
                      spotPicked === idx
                        ? opt.isRight
                          ? 'bg-[#059669] text-white border-[#059669]'
                          : 'bg-[#DC2626] text-white border-[#DC2626]'
                        : 'bg-[#F8FAFC] dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {pickedOpt && (
                <div className="rounded-lg bg-[#ECFDF5] dark:bg-[#064E3B]/40 p-3 space-y-1 text-xs">
                  <p className="font-bold text-[#047857] dark:text-[#6EE7B7]">{pickedOpt.whyRoman}</p>
                  <p className="font-bold text-[#0F172A] dark:text-white">
                    Sahi Jumla: &ldquo;{pickedOpt.fixEnglish}&rdquo;
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setSpotPicked(null);
                  setSpotIdx((i) => i + 1);
                }}
                className="min-h-[38px] px-4 rounded-lg bg-[#0284C7] text-white text-xs font-bold cursor-pointer"
              >
                Agla Case
              </button>
            </div>
          </div>
        );
      })()}

      {/* 1. Sentence Puzzle Race */}
      {activeTool === 'puzzle' && (
        <div className="rounded-2xl border border-[#BAE6FD] dark:border-[#1E3A8A] bg-gradient-to-br from-[#F0F9FF] via-[#FFFCF5] to-[#ECFDF5] dark:from-[#0F172A] dark:to-[#132030] p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
                Sentence Puzzle Race ({puzzleIdx + 1} / {PUZZLE_SENTENCES.length}) — Lafz Jod Kar Jumla Banayein
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                {currentPuzzle.roman} · ({currentPuzzle.distractors.length} extra trap lafz shamil hain)
              </p>
            </div>
            <span className="text-xs font-bold tabular-nums px-3 py-1 rounded-lg bg-[#059669]/15 text-[#059669] dark:text-[#34D399]">
              Solved: {puzzleScore}
            </span>
          </div>

          <div className="min-h-[58px] rounded-xl bg-white dark:bg-[#151923] border-2 border-dashed border-[#93C5FD] dark:border-[#1E40AF] p-3 flex flex-wrap gap-2 items-center">
            {pickedIds.length === 0 ? (
              <span className="text-xs text-[#94A3B8]">Neeche bikhre hue lafzon par sahi tarteeb se tap karein...</span>
            ) : (
              pickedIds.map((id) => {
                const tok = puzzleTokens.find((t) => t.id === id);
                if (!tok) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPickedIds((prev) => prev.filter((x) => x !== id))}
                    className="px-3 py-1.5 rounded-lg bg-[#0284C7] text-white text-sm font-bold cursor-pointer"
                  >
                    {tok.word}
                  </button>
                );
              })
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {puzzleTokens.map((tok) => {
              const used = pickedIds.includes(tok.id);
              return (
                <button
                  key={tok.id}
                  type="button"
                  disabled={used}
                  onClick={() => setPickedIds((prev) => [...prev, tok.id])}
                  className={`min-h-[42px] px-3.5 py-1.5 rounded-xl border text-sm font-bold cursor-pointer ${
                    used
                      ? 'opacity-30 bg-[#E2E8F0] dark:bg-[#1E293B]'
                      : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155] hover:border-[#0284C7]'
                  }`}
                >
                  {tok.word}
                </button>
              );
            })}
          </div>

          {isPuzzleSolved && (
            <div className="rounded-xl bg-[#ECFDF5] dark:bg-[#064E3B]/50 border border-[#10B981] p-3 flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-[#065F46] dark:text-[#6EE7B7] inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Shabash! Bilkul sahih: &quot;{currentPuzzle.english}&quot;</span>
              </p>
              <button
                type="button"
                onClick={() => speakEnglish(currentPuzzle.english, speechRate)}
                className="min-h-[36px] px-3 rounded-lg bg-[#059669] text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Suno</span>
              </button>
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPickedIds([])}
              className="min-h-[40px] px-3.5 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (isPuzzleSolved) setPuzzleScore((s) => s + 1);
                setPickedIds([]);
                setPuzzleIdx((i) => (i + 1) % PUZZLE_SENTENCES.length);
              }}
              className="min-h-[40px] px-4 rounded-lg bg-[#0284C7] text-white text-xs font-bold cursor-pointer"
            >
              Agla Puzzle
            </button>
          </div>
        </div>
      )}

      {/* 2. 1-Minute Rapid Fire Quiz */}
      {activeTool === 'rapid' && (
        <div className="rounded-2xl border border-[#FDE68A] dark:border-[#92400E] bg-gradient-to-br from-[#FFFBEB] via-[#FFFCF5] to-[#FFF1F2] dark:from-[#0F172A] dark:to-[#291E09] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
                1-Minute Rapid Fire Quiz
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                60 second mein zyada se zyada sahih English jumle chunein!
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs font-bold tabular-nums">
              <span className="px-2.5 py-1 rounded-lg bg-[#FEF3C7] text-[#92400E]">Best: {rapidBest}</span>
              <span className="px-2.5 py-1 rounded-lg bg-[#DCFCE7] text-[#166534]">Score: {rapidScore}</span>
              <span className="px-2.5 py-1 rounded-lg bg-[#FEE2E2] text-[#991B1B]">{rapidTimeLeft}s</span>
            </div>
          </div>

          {!rapidRunning ? (
            <div className="rounded-xl bg-white dark:bg-[#151923] border border-[#FDE68A] p-5 text-center space-y-3">
              <Zap className="w-8 h-8 text-[#D97706] mx-auto" />
              <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                {rapidTimeLeft === 0
                  ? `Waqt khatam! Aapka final score: ${rapidScore} sahih jawab!`
                  : '60-second challenge shuru karne ke liye neeche button dabayein.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setRapidScore(0);
                  setRapidTimeLeft(60);
                  setRapidIdx(0);
                  setRapidRunning(true);
                }}
                className="min-h-[46px] px-6 rounded-xl bg-[#D97706] text-white text-sm font-bold cursor-pointer"
              >
                {rapidTimeLeft === 0 ? 'Dobara Khelein' : 'Start 60-Second Race'}
              </button>
            </div>
          ) : (
            <div className="rounded-xl bg-white dark:bg-[#151923] border border-[#FDE68A] p-4 space-y-3">
              <p className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
                {currentRapid.romanPrompt}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentRapid.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      if (opt === currentRapid.correctEnglish) {
                        setRapidScore((s) => s + 1);
                      }
                      setRapidIdx((i) => (i + 1) % RAPID_FIRE_QUESTIONS.length);
                    }}
                    className="min-h-[46px] p-3 rounded-xl border border-[#CBD5E1] dark:border-[#334155] hover:border-[#D97706] hover:bg-[#FFFBEB] dark:hover:bg-[#1E293B] text-left text-sm font-semibold cursor-pointer"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. Word Family Magic */}
      {activeTool === 'family' && (
        <div className="rounded-2xl border border-[#A7F3D0] dark:border-[#065F46] bg-gradient-to-br from-[#ECFDF5] via-[#FFFCF5] to-[#F0F9FF] dark:from-[#0F172A] dark:to-[#0C241E] p-4 sm:p-5 space-y-4">
          <div>
            <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
              Word Family Magic — 1 Lafz Se 4 Naye Lafz Seekhein
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Ek buniyadi lafz samjhein aur us se banne wale baqi chaar lafz aasaani se yaad rakhein.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {WORD_FAMILIES.map((wf, idx) => (
              <button
                key={wf.root}
                type="button"
                onClick={() => setFamilyIdx(idx)}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold cursor-pointer border ${
                  idx === familyIdx
                    ? 'bg-[#059669] text-white border-[#059669]'
                    : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155]'
                }`}
              >
                {wf.root} ({wf.rootMeaning})
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentFamily.members.map((m) => (
              <button
                key={m.word}
                type="button"
                onClick={() => speakEnglish(`${m.word}. ${m.example}`, speechRate)}
                className="text-left rounded-xl bg-white dark:bg-[#151923] border border-[#CBD5E1] dark:border-[#334155] hover:border-[#059669] p-3.5 space-y-1 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="font-book text-lg font-bold text-[#0F172A] dark:text-white">{m.word}</span>
                  <span className="text-[11px] font-bold text-[#059669] dark:text-[#34D399] inline-flex items-center gap-1">
                    {m.partOfSpeech} <Volume2 className="w-3.5 h-3.5" />
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">{m.meaningRoman}</p>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8]">&quot;{m.example}&quot;</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4. Listening Detective */}
      {activeTool === 'detective' && (
        <div className="rounded-2xl border border-[#DDD6FE] dark:border-[#4C1D95] bg-gradient-to-br from-[#F5F3FF] via-[#FFFCF5] to-[#F0F9FF] dark:from-[#0F172A] dark:to-[#1E1B4B]/40 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
                Listening Detective — Sunein aur Suraagh Pakdein
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">{currentCase.clueRomanHint}</p>
            </div>
            <div className="flex gap-1.5">
              {DETECTIVE_CASES.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCaseIdx(idx);
                    setDetectiveAnswers({});
                  }}
                  className={`min-h-[36px] px-3 rounded-lg text-xs font-bold cursor-pointer border ${
                    idx === caseIdx
                      ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                      : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155]'
                  }`}
                >
                  Case {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => speakEnglish(currentCase.clueAudioEnglish, speechRate)}
            className="min-h-[46px] px-5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Play Detective Audio Clue ({currentCase.title})</span>
          </button>

          <div className="space-y-3">
            {currentCase.questions.map((q, qIdx) => {
              const picked = detectiveAnswers[qIdx];
              return (
                <div key={qIdx} className="rounded-xl bg-white dark:bg-[#151923] border border-[#CBD5E1] dark:border-[#334155] p-3.5 space-y-2">
                  <p className="text-sm font-bold text-[#0F172A] dark:text-white">{q.q}</p>
                  <div className="flex flex-wrap gap-2">
                    {q.options.map((opt, optIdx) => {
                      const isPicked = picked === optIdx;
                      const isCorrect = optIdx === q.answerIndex;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setDetectiveAnswers((prev) => ({ ...prev, [qIdx]: optIdx }))}
                          className={`min-h-[38px] px-3 rounded-lg text-xs font-bold border cursor-pointer ${
                            isPicked
                              ? isCorrect
                                ? 'bg-[#059669] text-white border-[#059669]'
                                : 'bg-[#DC2626] text-white border-[#DC2626]'
                              : 'bg-[#F8FAFC] dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. My Speaking Diary */}
      {activeTool === 'diary' && (
        <div className="rounded-2xl border border-[#BAE6FD] dark:border-[#1E3A8A] bg-gradient-to-br from-[#F0F9FF] via-[#FFFCF5] to-[#ECFDF5] dark:from-[#0F172A] dark:to-[#132030] p-4 sm:p-5 space-y-4">
          <div>
            <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
              My Daily Speaking &amp; Writing Diary (AI Grammar Polish)
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Aaj aapne kya kiya? Tooti-phooti English ya Roman Urdu mein 2–3 line likhein — teacher usay natural English mein polish karke save karega!
            </p>
          </div>

          <textarea
            rows={3}
            value={diaryDraft}
            onChange={(e) => setDiaryDraft(e.target.value)}
            placeholder="e.g. Today I wake up early, go to shop and talk with two new customers very good."
            className="w-full p-3.5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0F172A] text-sm"
          />

          <button
            type="button"
            onClick={() => void submitDiaryEntry()}
            disabled={diaryLoading || !diaryDraft.trim()}
            className="min-h-[44px] px-5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] disabled:opacity-50 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            {diaryLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <NotebookPen className="w-4 h-4" />}
            <span>Check &amp; Save Diary</span>
          </button>

          <div className="space-y-2.5 max-h-60 overflow-y-auto book-scroll pr-1">
            {diaryEntries.map((entry) => (
              <div key={entry.id} className="rounded-xl bg-white dark:bg-[#151923] border border-[#CBD5E1] dark:border-[#334155] p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#64748B]">{entry.date}</span>
                  <button
                    type="button"
                    onClick={() => speakEnglish(entry.corrected, speechRate)}
                    className="text-xs font-bold text-[#0284C7] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Suno</span>
                  </button>
                </div>
                <p className="text-xs text-[#64748B] line-through">{entry.original}</p>
                <p className="text-sm font-bold text-[#059669] dark:text-[#34D399]">{entry.corrected}</p>
                <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">{entry.praiseRoman}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. Custom Occupation Track */}
      {activeTool === 'track' && (
        <div className="rounded-2xl border border-[#A7F3D0] dark:border-[#065F46] bg-gradient-to-br from-[#ECFDF5] via-[#FFFCF5] to-[#F0F9FF] dark:from-[#0F172A] dark:to-[#0C241E] p-4 sm:p-5 space-y-4">
          <div>
            <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
              Apne Kaam Ke Mutabiq Custom English Course
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Apna pesha chunein — sirf aapke rozmarra kaam ke sabse zaroori English jumle samne aayenge!
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PROFESSION_TRACKS.map((tr) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => {
                  setTrackId(tr.id);
                  try {
                    window.localStorage.setItem(STORAGE_TRACK_ID, tr.id);
                  } catch {
                    // ignore
                  }
                }}
                className={`min-h-[40px] px-3.5 rounded-xl text-xs font-bold cursor-pointer border ${
                  tr.id === trackId
                    ? 'text-white border-transparent'
                    : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155]'
                }`}
                style={tr.id === trackId ? { backgroundColor: tr.accent } : undefined}
              >
                {tr.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentTrack.phrases.map((ph, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => speakEnglish(ph.english, speechRate)}
                className="text-left rounded-xl bg-white dark:bg-[#151923] border border-[#CBD5E1] dark:border-[#334155] hover:border-[#059669] p-3.5 space-y-1.5 cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase" style={{ color: currentTrack.accent }}>
                    {ph.situation}
                  </span>
                  <Volume2 className="w-4 h-4 text-[#0284C7]" />
                </div>
                <p className="font-book text-base font-bold text-[#0F172A] dark:text-white">{ph.english}</p>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8]">{ph.roman}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 7. Monthly Level Exam & Certificate */}
      {activeTool === 'exam' && (
        <div className="rounded-2xl border border-[#FDE68A] dark:border-[#92400E] bg-gradient-to-br from-[#FFFBEB] via-[#FFFCF5] to-[#EFF6FF] dark:from-[#0F172A] dark:to-[#1E293B] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
                SpeakUp Level Assessment &amp; Achievement Certificate
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                8 sawalat hal karein aur apna khoobsurat digital certificate hasil karein!
              </p>
            </div>
            <input
              type="text"
              value={learnerName}
              onChange={(e) => {
                setLearnerName(e.target.value);
                try {
                  window.localStorage.setItem(STORAGE_USER_NAME, e.target.value);
                } catch {
                  // ignore
                }
              }}
              placeholder="Certificate par aapka naam"
              className="min-h-[40px] px-3 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0F172A] text-xs font-bold"
            />
          </div>

          {!examSubmitted ? (
            <div className="space-y-3 max-h-80 overflow-y-auto book-scroll pr-1">
              {LEVEL_EXAM_QUESTIONS.map((q) => (
                <div key={q.id} className="rounded-xl bg-white dark:bg-[#151923] border border-[#CBD5E1] dark:border-[#334155] p-3.5 space-y-2">
                  <p className="text-xs font-bold text-[#0F172A] dark:text-white">{q.promptRoman}</p>
                  <div className="flex flex-wrap gap-2">
                    {q.options.map((opt, idx) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setExamAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                        className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
                          examAnswers[q.id] === idx
                            ? 'bg-[#0284C7] text-white border-[#0284C7]'
                            : 'bg-[#F8FAFC] dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => setExamSubmitted(true)}
                className="min-h-[46px] px-6 rounded-xl bg-gradient-to-r from-[#0284C7] to-[#059669] text-white text-sm font-bold cursor-pointer"
              >
                Result Dekhein &amp; Certificate Banayein
              </button>
            </div>
          ) : (
            <div className="rounded-2xl border-4 border-[#F59E0B] bg-gradient-to-br from-[#FFFCF5] via-[#FEF3C7]/40 to-[#EFF6FF] dark:from-[#0F172A] dark:to-[#172554] p-6 text-center space-y-3 shadow-lg">
              <Award className="w-12 h-12 text-[#D97706] mx-auto" />
              <p className="text-xs font-bold tracking-widest uppercase text-[#0284C7]">
                SpeakUp Academy · Certificate of Fluency
              </p>
              <h4 className="font-book text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">
                {learnerName || 'SpeakUp Champion'}
              </h4>
              <p className="text-sm font-bold text-[#059669] dark:text-[#34D399]">
                Level Achieved: {examScoreInfo.levelLabel} · Score {examScoreInfo.pct}%
              </p>
              <p className="text-xs text-[#475569] dark:text-[#CBD5E1] tabular-nums">
                {savedWordsCount} Words Saved · {practicedCount} Sentences Spoken · {completedDaysCount} Mission Days Completed · {new Date().toLocaleDateString()}
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="min-h-[40px] px-4 rounded-xl bg-[#0284C7] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setExamSubmitted(false)}
                  className="min-h-[40px] px-4 rounded-xl border border-[#CBD5E1] dark:border-[#334155] text-xs font-bold cursor-pointer"
                >
                  Dobara Test Dein
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
