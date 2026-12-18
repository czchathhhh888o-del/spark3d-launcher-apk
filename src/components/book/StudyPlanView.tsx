import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookCheck,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Compass,
  Ear,
  HelpCircle,
  Mic,
  MicOff,
  PenTool,
  RotateCcw,
  Sparkles,
  Target,
  Volume2,
  XCircle,
} from 'lucide-react';
import { getDailyMission, getStudyPlanMonths } from '../../data/studyPlan365';
import {
  compareSpokenSentence,
  isSpeechRecognitionSupported,
  speakEnglish,
  startEnglishSpeechCheck,
} from '../../lib/speechEngine';
import { SilentText } from './SilentText';

interface StudyPlanViewProps {
  studyDay: number;
  completedStudyDays: number[];
  practicedCount: number;
  savedWordsCount: number;
  highlightSilent: boolean;
  speechRate: 0.75 | 1;
  onChangeStudyDay: (day: number) => void;
  onCompleteStudyDay: (day: number) => void;
  onJumpToPage: (pageNumber: number) => void;
  onInspectWord: (word: string) => void;
}

interface MemoryStore {
  remembered: string[];
  forgotten: string[];
}

interface MistakeLogItem {
  target: string;
  roman: string;
  typed: string;
  reason: string;
  mode: 'listen' | 'write' | 'speak';
}

interface ExamQuestion {
  id: string;
  kind: 'word' | 'sentence';
  target: string;
  romanMeaning: string;
  spokenAs?: string;
}

const STORAGE_KEY_MEMORY = 'bolo_word_memory_v1';

function readMemoryStore(): MemoryStore {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_MEMORY);
    if (!raw) return { remembered: [], forgotten: [] };
    const parsed = JSON.parse(raw) as Partial<MemoryStore>;
    return {
      remembered: Array.isArray(parsed.remembered) ? parsed.remembered : [],
      forgotten: Array.isArray(parsed.forgotten) ? parsed.forgotten : [],
    };
  } catch {
    return { remembered: [], forgotten: [] };
  }
}

function normalizeAnswer(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function analyzeMistake(target: string, typed: string): {
  exact: boolean;
  reason: string;
  wordChecks: Array<{ word: string; ok: boolean }>;
} {
  const cleanTarget = normalizeAnswer(target);
  const cleanTyped = normalizeAnswer(typed);

  if (!cleanTyped) {
    return {
      exact: false,
      reason: `Kuch likha nahi gaya — Sahi jawab: "${target}"`,
      wordChecks: cleanTarget.split(' ').map((w) => ({ word: w, ok: false })),
    };
  }

  if (cleanTarget === cleanTyped) {
    return {
      exact: true,
      reason: 'Bilkul sahi aur baghair kisi galti ke!',
      wordChecks: cleanTarget.split(' ').map((w) => ({ word: w, ok: true })),
    };
  }

  const targetWords = cleanTarget.split(' ').filter(Boolean);
  const typedWords = cleanTyped.split(' ').filter(Boolean);

  // Single-word spelling diagnostics
  if (targetWords.length === 1) {
    const t = targetWords[0];
    const u = typedWords[0] || '';
    const missingChars: string[] = [];
    for (const ch of t) {
      if (!u.includes(ch) && !missingChars.includes(ch)) {
        missingChars.push(ch);
      }
    }
    const detail =
      missingChars.length > 0
        ? `Spelling mein galti (missing letters: ${missingChars.join(', ')}) — Sahi: "${target}"`
        : `Huroof ki tarteeb galat hai — Sahi spelling: "${target}"`;

    return {
      exact: false,
      reason: detail,
      wordChecks: [{ word: target, ok: false }],
    };
  }

  // Multi-word sentence diagnostics
  const wordChecks = targetWords.map((tw, idx) => ({
    word: tw,
    ok: typedWords[idx] === tw || typedWords.includes(tw),
  }));
  const missing = wordChecks.filter((w) => !w.ok).map((w) => w.word);
  const reason =
    missing.length > 0
      ? `Yeh lafz galat ya chhoot gaye: "${missing.join(', ')}" — Sahi jumla: "${target}"`
      : `Lafzon ki tarteeb (word order) thodi alag hai — Sahi jumla: "${target}"`;

  return {
    exact: false,
    reason,
    wordChecks,
  };
}

export const StudyPlanView: React.FC<StudyPlanViewProps> = ({
  studyDay,
  completedStudyDays,
  practicedCount,
  savedWordsCount,
  highlightSilent,
  speechRate,
  onChangeStudyDay,
  onCompleteStudyDay,
  onJumpToPage,
  onInspectWord,
}) => {
  const [expandedMonth, setExpandedMonth] = useState<number>(() => {
    const m = Math.ceil(studyDay / 30);
    return Math.min(12, Math.max(1, m));
  });
  const [dayInput, setDayInput] = useState(String(studyDay));

  // Word memory ("Yaad Ho Gaya" vs "Yaad Nahi Hua")
  const [memory, setMemory] = useState<MemoryStore>(() => readMemoryStore());
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_MEMORY, JSON.stringify(memory));
    } catch {
      // ignore
    }
  }, [memory]);

  // Practical Daily Exam State
  const [examMode, setExamMode] = useState<'write' | 'listen' | 'speak' | 'mistakes'>('write');
  const [questionIdx, setQuestionIdx] = useState(0);
  const [typedExamAnswer, setTypedExamAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [lastCheck, setLastCheck] = useState<{
    exact: boolean;
    reason: string;
    wordChecks: Array<{ word: string; ok: boolean }>;
  } | null>(null);
  const [examResults, setExamResults] = useState<Record<string, boolean>>({});
  const [mistakeLog, setMistakeLog] = useState<MistakeLogItem[]>([]);

  // Speaking Practical Exam state
  const [micListening, setMicListening] = useState(false);
  const [spokenResult, setSpokenResult] = useState('');
  const [micError, setMicError] = useState('');
  const stopMicRef = useRef<(() => void) | null>(null);
  const micSupported = useMemo(() => isSpeechRecognitionSupported(), []);

  const months = useMemo(() => getStudyPlanMonths(), []);
  const mission = useMemo(() => getDailyMission(studyDay), [studyDay]);

  const isDayDone = completedStudyDays.includes(studyDay);
  const progressPct = Math.min(100, Math.round((completedStudyDays.length / 365) * 100));
  const memorizedWordsEstimate = completedStudyDays.length * 5;

  // Build test queue from Today's 5 words + Today's 3 practical sentences (or only Mistakes when in mistakes mode)
  const fullQuestions: ExamQuestion[] = useMemo(() => {
    const list: ExamQuestion[] = [
      ...mission.todaysWords.map((w, idx) => ({
        id: `d${studyDay}-w-${idx}-${w.word}`,
        kind: 'word' as const,
        target: w.word,
        romanMeaning: w.romanMeaning,
        spokenAs: w.spokenAs,
      })),
      ...mission.todaysSentences.map((s, idx) => ({
        id: `d${studyDay}-s-${idx}`,
        kind: 'sentence' as const,
        target: s.english,
        romanMeaning: s.romanUrdu,
      })),
    ];
    return list;
  }, [mission.todaysSentences, mission.todaysWords, studyDay]);

  const activeQuestions: ExamQuestion[] = useMemo(() => {
    if (examMode === 'mistakes') {
      const weakTargets = new Set([
        ...memory.forgotten.map((w) => w.toLowerCase()),
        ...mistakeLog.map((m) => m.target.toLowerCase()),
      ]);
      const filtered = fullQuestions.filter((q) => weakTargets.has(q.target.toLowerCase()));
      if (filtered.length > 0) return filtered;
      // Add stored forgotten words even from previous days
      return memory.forgotten.map((w, idx) => ({
        id: `weak-${idx}-${w}`,
        kind: 'word' as const,
        target: w,
        romanMeaning:
          mistakeLog.find((m) => m.target.toLowerCase() === w.toLowerCase())?.roman ||
          'Purana bhoola hua lafz — iski spelling likh kar yaad karein',
      }));
    }
    if (examMode === 'speak') {
      return fullQuestions.filter((q) => q.kind === 'sentence').length > 0
        ? fullQuestions.filter((q) => q.kind === 'sentence')
        : fullQuestions;
    }
    return fullQuestions;
  }, [examMode, fullQuestions, memory.forgotten, mistakeLog]);

  const safeQuestionIdx =
    activeQuestions.length > 0 ? Math.min(questionIdx, activeQuestions.length - 1) : 0;
  const currentQuestion = activeQuestions[safeQuestionIdx] || null;

  // Reset per-day quiz view cleanly when studyDay changes
  useEffect(() => {
    setQuestionIdx(0);
    setTypedExamAnswer('');
    setLastCheck(null);
    setShowHint(false);
    setSpokenResult('');
    setMicError('');
  }, [studyDay, examMode]);

  const markWordMemory = (word: string, remembered: boolean) => {
    const clean = word.trim();
    if (!clean) return;
    setMemory((prev) => {
      const rem = prev.remembered.filter((w) => w.toLowerCase() !== clean.toLowerCase());
      const fgt = prev.forgotten.filter((w) => w.toLowerCase() !== clean.toLowerCase());
      if (remembered) {
        return { remembered: [clean, ...rem], forgotten: fgt };
      }
      return { remembered: rem, forgotten: [clean, ...fgt] };
    });
  };

  const handleDayJump = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(dayInput);
    if (!Number.isFinite(parsed)) return;
    const clamped = Math.max(1, Math.min(365, Math.round(parsed)));
    onChangeStudyDay(clamped);
    setDayInput(String(clamped));
    setExpandedMonth(Math.min(12, Math.max(1, Math.ceil(clamped / 30))));
  };

  const handleCheckWrittenExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQuestion) return;
    const result = analyzeMistake(currentQuestion.target, typedExamAnswer);
    setLastCheck(result);

    setExamResults((prev) => ({ ...prev, [currentQuestion.id]: result.exact }));

    if (result.exact) {
      if (currentQuestion.kind === 'word') {
        markWordMemory(currentQuestion.target, true);
      }
    } else {
      if (currentQuestion.kind === 'word') {
        markWordMemory(currentQuestion.target, false);
      }
      const nextMode: MistakeLogItem['mode'] = examMode === 'listen' ? 'listen' : 'write';
      setMistakeLog((prev) => {
        const filtered = prev.filter(
          (m) => m.target.toLowerCase() !== currentQuestion.target.toLowerCase()
        );
        return [
          {
            target: currentQuestion.target,
            roman: currentQuestion.romanMeaning,
            typed: typedExamAnswer.trim() || '(khali chhoda)',
            reason: result.reason,
            mode: nextMode,
          },
          ...filtered,
        ].slice(0, 20);
      });
    }
  };

  const spokenEval = useMemo(() => {
    if (!currentQuestion || !spokenResult.trim()) return null;
    return compareSpokenSentence(currentQuestion.target, spokenResult);
  }, [currentQuestion, spokenResult]);

  const handleToggleSpeakExamMic = () => {
    if (!currentQuestion) return;
    if (micListening) {
      stopMicRef.current?.();
      setMicListening(false);
      return;
    }
    setMicError('');
    setSpokenResult('');
    setMicListening(true);
    stopMicRef.current = startEnglishSpeechCheck({
      onTranscript: (transcript, isFinal) => {
        setSpokenResult(transcript);
        if (isFinal) {
          setMicListening(false);
          const cmp = compareSpokenSentence(currentQuestion.target, transcript);
          setExamResults((prev) => ({ ...prev, [currentQuestion.id]: cmp.accuracy >= 70 }));
          if (cmp.accuracy < 70) {
            const missed = cmp.wordMatches
              .filter((w) => !w.matched)
              .map((w) => w.targetWord)
              .join(', ');
            setMistakeLog((prev) => [
              {
                target: currentQuestion.target,
                roman: currentQuestion.romanMeaning,
                typed: transcript,
                reason: missed
                  ? `Bolte waqt yeh lafz saaf nahi aaye: ${missed}`
                  : 'Awaz 70% se kam match hui — slow sun kar dobara bolein.',
                mode: 'speak',
              },
              ...prev.filter((m) => m.target.toLowerCase() !== currentQuestion.target.toLowerCase()),
            ]);
          }
        }
      },
      onError: (errMsg) => {
        setMicListening(false);
        setMicError(errMsg);
      },
      onEnd: () => {
        setMicListening(false);
      },
    });
  };

  const totalAnswered = Object.keys(examResults).length;
  const totalCorrect = Object.values(examResults).filter(Boolean).length;

  return (
    <div className="space-y-5">
      {/* 1. 365-Day Progress Summary */}
      <div className="rounded-xl border border-[#BFDBFE] dark:border-[#1E40AF] bg-[#EFF6FF]/90 dark:bg-[#172554] p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1E40AF] dark:text-[#60A5FA]">
              365-Day Daily Mission &amp; Practical Exam
            </p>
            <h3 className="font-book text-xl font-bold text-[#0F172A] dark:text-[#FFFCF5]">
              Day {studyDay} of 365 · Month {mission.monthPlan.month}
            </h3>
          </div>

          <form onSubmit={handleDayJump} className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                const prev = Math.max(1, studyDay - 1);
                onChangeStudyDay(prev);
                setDayInput(String(prev));
              }}
              className="h-8 px-2.5 rounded-lg border border-[#BFDBFE] dark:border-[#1E40AF] bg-white dark:bg-[#0F172A] text-xs font-semibold cursor-pointer"
            >
              -1
            </button>
            <input
              type="number"
              min={1}
              max={365}
              value={dayInput}
              onChange={(e) => setDayInput(e.target.value)}
              aria-label="Go to study day"
              className="w-16 h-8 px-2 rounded-lg border border-[#BFDBFE] dark:border-[#1E40AF] bg-white dark:bg-[#0F172A] text-xs font-formula text-center tabular-nums"
            />
            <button
              type="submit"
              className="h-8 px-2.5 rounded-lg bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer"
            >
              Day Go
            </button>
            <button
              type="button"
              onClick={() => {
                const next = Math.min(365, studyDay + 1);
                onChangeStudyDay(next);
                setDayInput(String(next));
              }}
              className="h-8 px-2.5 rounded-lg border border-[#BFDBFE] dark:border-[#1E40AF] bg-white dark:bg-[#0F172A] text-xs font-semibold cursor-pointer"
            >
              +1
            </button>
          </form>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="h-2.5 w-full rounded-full bg-white/90 dark:bg-[#0F172A] overflow-hidden border border-[#BFDBFE] dark:border-[#1E40AF]">
            <div
              className="h-full bg-[#1E40AF] dark:bg-[#60A5FA] transition-all duration-300"
              style={{ width: `${Math.max(2, progressPct)}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#334155] dark:text-[#CBD5E1]">
            <span>
              <strong>{completedStudyDays.length}</strong> / 365 Days Completed ({progressPct}%)
            </span>
            <span>
              Yaad Words: <strong>{memory.remembered.length}</strong> · Forgotten:{' '}
              <strong className="text-[#DC2626] dark:text-[#FB7185]">{memory.forgotten.length}</strong> · Saved:{' '}
              <strong>{savedWordsCount}</strong> · Target: <strong>{memorizedWordsEstimate}</strong> · Practiced:{' '}
              <strong>{practicedCount}</strong>
            </span>
          </div>
        </div>
      </div>

      {/* 2. Today's Chapter Advisor */}
      <div className="rounded-xl border border-[#CBD5E1] dark:border-[#1E293B] bg-white/95 dark:bg-[#19202D] p-4 space-y-3">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="space-y-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
              <Compass className="w-4 h-4" />
              <span>Aaj Ka Daily Mission (Day {studyDay})</span>
            </p>
            <h4 className="font-book text-lg font-bold text-[#0F172A] dark:text-[#FFFCF5]">
              {mission.recommendedPage.chapterTitle}
            </h4>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              {mission.recommendedPage.partName} · Page {mission.recommendedPage.pageNumber}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onJumpToPage(mission.recommendedPage.pageNumber)}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-xl bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
          >
            <span>Page {mission.recommendedPage.pageNumber} Kholein</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#1E293B] space-y-1.5">
          <p className="text-xs font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
            Aaj Ka 20-Minute Daily Target:
          </p>
          <ul className="space-y-1">
            {mission.dailyChecklist.map((item, idx) => (
              <li
                key={idx}
                className="text-xs text-[#334155] dark:text-[#CBD5E1] flex items-start gap-2"
              >
                <Target className="w-3.5 h-3.5 text-[#1E40AF] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              onCompleteStudyDay(studyDay);
              if (!isDayDone && studyDay < 365) {
                const next = studyDay + 1;
                setDayInput(String(next));
                setExpandedMonth(Math.min(12, Math.max(1, Math.ceil(next / 30))));
              }
            }}
            className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              isDayDone
                ? 'bg-[#DCFCE7] dark:bg-[#14532D]/40 text-[#15803D] dark:text-[#4ADE80] border border-[#86EFAC] dark:border-[#166534]'
                : 'bg-[#F59E0B] hover:bg-[#D97706] text-[#0F172A]'
            }`}
          >
            {isDayDone ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Day {studyDay} Target Mukammal!</span>
              </>
            ) : (
              <>
                <Circle className="w-4 h-4" />
                <span>Aaj Ka Target Complete Karein (+1 Day)</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onJumpToPage(3)}
            className="text-xs font-semibold text-[#1E40AF] dark:text-[#60A5FA] hover:underline cursor-pointer"
          >
            Shuru Se Padhein (Chapter 1 · Page 3) →
          </button>
        </div>
      </div>

      {/* 3. Today's 5 Words + "Yaad Hua / Yaad Nahi Hua" Tracker */}
      <div className="rounded-xl border border-[#CBD5E1] dark:border-[#1E293B] bg-white/95 dark:bg-[#19202D] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h4 className="font-book text-base sm:text-lg font-bold text-[#0F172A] dark:text-[#FFFCF5]">
              Aaj Ke 5 Lafz — Mark Karein Kya Yaad Hua &amp; Kya Bhool Gaye (Day {studyDay})
            </h4>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Har lafz yaad karke &quot;Yaad Hua&quot; ya &quot;Yaad Nahi&quot; par click karein — jo yaad na ho uska alag test hoga!
            </p>
          </div>
          <Sparkles className="w-4 h-4 text-[#1E40AF] dark:text-[#60A5FA] shrink-0" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {mission.todaysWords.map((w) => {
            const isRemembered = memory.remembered.some(
              (item) => item.toLowerCase() === w.word.toLowerCase()
            );
            const isForgotten = memory.forgotten.some(
              (item) => item.toLowerCase() === w.word.toLowerCase()
            );
            return (
              <div
                key={w.word}
                className={`rounded-lg border p-3 space-y-2 transition-colors ${
                  isRemembered
                    ? 'border-[#86EFAC] dark:border-[#166534] bg-[#F0FDF4] dark:bg-[#0B2214]/40'
                    : isForgotten
                      ? 'border-[#FECACA] dark:border-[#9F1239] bg-[#FEF2F2] dark:bg-[#3B1119]/40'
                      : 'border-[#E2E8F0] dark:border-[#263244] bg-[#FFFCF5] dark:bg-[#131823]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-base font-bold text-[#0F172A] dark:text-[#FFFCF5]">
                      <SilentText
                        text={w.word}
                        highlightSilent={highlightSilent}
                        onInspectWord={onInspectWord}
                      />
                    </span>
                    <span className="font-formula text-[11px] text-[#1E40AF] dark:text-[#60A5FA]">
                      &quot;{w.spokenAs}&quot;
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => speakEnglish(`${w.word}. ${w.example}`, speechRate)}
                    aria-label={`Listen to ${w.word}`}
                    className="min-h-[30px] min-w-[30px] inline-flex items-center justify-center rounded-md bg-white dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] text-[#1E40AF] dark:text-[#60A5FA] cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-xs font-semibold text-[#1E293B] dark:text-[#E2E8F0]">
                  {w.romanMeaning}
                </p>
                <p className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                  {w.example} — <span className="italic">{w.exampleRoman}</span>
                </p>

                {/* Remembered vs Forgotten Controls */}
                <div className="flex items-center gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => markWordMemory(w.word, true)}
                    className={`flex-1 min-h-[30px] px-2 rounded-md text-[11px] font-semibold inline-flex items-center justify-center gap-1 border cursor-pointer ${
                      isRemembered
                        ? 'bg-[#15803D] border-[#15803D] text-white'
                        : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155] text-[#15803D] dark:text-[#4ADE80]'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Yaad Ho Gaya</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => markWordMemory(w.word, false)}
                    className={`flex-1 min-h-[30px] px-2 rounded-md text-[11px] font-semibold inline-flex items-center justify-center gap-1 border cursor-pointer ${
                      isForgotten
                        ? 'bg-[#DC2626] border-[#DC2626] text-white'
                        : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155] text-[#DC2626] dark:text-[#FB7185]'
                    }`}
                  >
                    <XCircle className="w-3 h-3" />
                    <span>Yaad Nahi</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Practical Daily Exam Lab: Listening + Writing + Speaking + Mistake Finder */}
      <div className="rounded-xl border-2 border-[#1E40AF]/35 dark:border-[#60A5FA]/35 bg-[#EFF6FF]/65 dark:bg-[#11192C] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1E40AF] dark:text-[#60A5FA]">
              <BookCheck className="w-3.5 h-3.5" />
              <span>Daily Practical Test &amp; Galtiyan Checker (Day {studyDay})</span>
            </p>
            <h4 className="font-book text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#FFFCF5]">
              Sunne, Likhne Aur Bolne Ka Imtehan
            </h4>
          </div>

          {totalAnswered > 0 && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#1E293B] border border-[#BFDBFE] dark:border-[#1E40AF] text-xs font-bold text-[#1E40AF] dark:text-[#60A5FA] tabular-nums">
              <Award className="w-4 h-4 text-[#F59E0B]" />
              <span>
                Score: {totalCorrect} / {totalAnswered} Sahi
              </span>
            </div>
          )}
        </div>

        {/* Exam Mode Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { id: 'write' as const, label: 'Likhne Ka Test', icon: PenTool },
            { id: 'listen' as const, label: 'Sunne Ka Test', icon: Ear },
            { id: 'speak' as const, label: 'Bolne Ka Test', icon: Mic },
            {
              id: 'mistakes' as const,
              label: `Galtiyan (${memory.forgotten.length + mistakeLog.length})`,
              icon: AlertCircle,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = examMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setExamMode(tab.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1E40AF] border-[#1E40AF] text-white'
                    : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155] text-[#334155] dark:text-[#E2E8F0] hover:border-[#1E40AF]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Exam Card */}
        {currentQuestion ? (
          <div className="rounded-xl border border-[#CBD5E1] dark:border-[#1E293B] bg-white dark:bg-[#151923] p-4 space-y-3.5">
            <div className="flex items-center justify-between gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
              <span className="font-semibold text-[#1E40AF] dark:text-[#60A5FA]">
                Sawal {safeQuestionIdx + 1} / {activeQuestions.length} ·{' '}
                {currentQuestion.kind === 'word' ? 'Aaj Ka Lafz' : 'Practical Jumla'}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setQuestionIdx((i) => Math.max(0, i - 1));
                    setTypedExamAnswer('');
                    setLastCheck(null);
                    setShowHint(false);
                    setSpokenResult('');
                  }}
                  disabled={safeQuestionIdx === 0}
                  className="px-2.5 py-1 rounded-md border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold disabled:opacity-35 cursor-pointer"
                >
                  Pichhla
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuestionIdx((i) => (i + 1) % activeQuestions.length);
                    setTypedExamAnswer('');
                    setLastCheck(null);
                    setShowHint(false);
                    setSpokenResult('');
                  }}
                  className="px-2.5 py-1 rounded-md bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer"
                >
                  Agla Sawal →
                </button>
              </div>
            </div>

            {examMode === 'listen' ? (
              <div className="rounded-lg border border-[#BFDBFE] dark:border-[#1E40AF] bg-[#EFF6FF]/70 dark:bg-[#172554]/60 p-3.5 space-y-2.5">
                <p className="text-xs font-semibold text-[#0F172A] dark:text-[#FFFCF5]">
                  🎧 Sunne Ka Test: Audio sun kar neeche bilkul sahi English spelling likhein (Lafz chhupa hua hai):
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakEnglish(currentQuestion.target, 1)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Sunain (Normal 1x)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish(currentQuestion.target, 0.75)}
                    className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-xs font-semibold text-[#0F172A] dark:text-[#E2E8F0] cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-[#1E40AF] dark:text-[#60A5FA]" />
                    <span>Slow (0.75x)</span>
                  </button>
                </div>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  Ishara (Meaning): <strong>{currentQuestion.romanMeaning}</strong>
                </p>
              </div>
            ) : (
              <div className="rounded-lg border border-[#E2E8F0] dark:border-[#263244] bg-[#FFFCF5] dark:bg-[#131823] p-3.5 space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B45309] dark:text-[#FBBF24]">
                  {examMode === 'speak'
                    ? '🎙️ Ise English Mein Bol Kar Sunayein:'
                    : '✍️ Is Roman Urdu Matlab Ki Sahi English Likhein:'}
                </p>
                <p className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-[#FFFCF5]">
                  {currentQuestion.romanMeaning}
                </p>
                {examMode === 'speak' && (
                  <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                    Target: <strong>{currentQuestion.target}</strong>
                  </p>
                )}
              </div>
            )}

            {examMode === 'speak' ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakEnglish(currentQuestion.target, speechRate)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-xs font-semibold cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4 text-[#1E40AF] dark:text-[#60A5FA]" />
                    <span>Pehle Sunain</span>
                  </button>

                  {micSupported && (
                    <button
                      type="button"
                      onClick={handleToggleSpeakExamMic}
                      className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                        micListening
                          ? 'bg-[#DC2626] text-white'
                          : 'bg-[#1E40AF] hover:bg-[#1E3A8A] text-white'
                      }`}
                    >
                      {micListening ? (
                        <>
                          <MicOff className="w-4 h-4" />
                          <span>Sun Raha Hoon... Stop</span>
                        </>
                      ) : (
                        <>
                          <Mic className="w-4 h-4" />
                          <span>Ab Mic Par Bolein</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {micError && (
                  <p className="text-xs text-[#DC2626] dark:text-[#FB7185]">{micError}</p>
                )}

                {spokenEval && (
                  <div className="p-3 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#131823] space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#0F172A] dark:text-[#FFFCF5]">
                        Aapne Bola: &quot;{spokenResult}&quot;
                      </span>
                      <span
                        className={`font-bold ${
                          spokenEval.accuracy >= 70
                            ? 'text-[#15803D] dark:text-[#4ADE80]'
                            : 'text-[#DC2626] dark:text-[#FB7185]'
                        }`}
                      >
                        {spokenEval.accuracy}% Match
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {spokenEval.wordMatches.map((mw, i) => (
                        <span
                          key={i}
                          className={`text-xs font-medium px-2 py-0.5 rounded ${
                            mw.matched
                              ? 'bg-[#DCFCE7] text-[#15803D] dark:bg-[#14532D]/40 dark:text-[#4ADE80]'
                              : 'bg-[#FEE2E2] text-[#DC2626] dark:bg-[#4C1D24]/50 dark:text-[#FB7185]'
                          }`}
                        >
                          {mw.targetWord}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <form onSubmit={handleCheckWrittenExam} className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={typedExamAnswer}
                    onChange={(e) => setTypedExamAnswer(e.target.value)}
                    placeholder={
                      currentQuestion.kind === 'word'
                        ? 'Yahan sahi English lafz likhein...'
                        : 'Yahan poora English jumla likhein...'
                    }
                    className="flex-1 min-h-[42px] px-3 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#FFFCF5] dark:bg-[#0F172A] text-sm text-[#0F172A] dark:text-[#FFFCF5] focus:outline-none focus:border-[#1E40AF]"
                  />
                  <button
                    type="submit"
                    className="min-h-[42px] px-4 py-2 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
                  >
                    Check &amp; Galti Nikalein
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="inline-flex items-center gap-1 text-[#475569] dark:text-[#94A3B8] hover:text-[#1E40AF] cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>{showHint ? 'Hint Chhupayein' : 'Chhota Ishara (Hint) Dekhein'}</span>
                  </button>

                  {showHint && (
                    <span className="font-formula text-xs text-[#1E40AF] dark:text-[#60A5FA]">
                      Shuru hota hai: &quot;{currentQuestion.target.slice(0, 2)}...&quot; (
                      {currentQuestion.target.split(/\s+/).length} word(s))
                    </span>
                  )}
                </div>

                {lastCheck && (
                  <div
                    className={`rounded-lg border p-3 space-y-2 ${
                      lastCheck.exact
                        ? 'bg-[#F0FDF4] dark:bg-[#0B2214]/50 border-[#86EFAC] dark:border-[#166534]'
                        : 'bg-[#FEF2F2] dark:bg-[#3B1119]/50 border-[#FECACA] dark:border-[#9F1239]'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {lastCheck.exact ? (
                        <CheckCircle2 className="w-4 h-4 text-[#15803D] dark:text-[#4ADE80] shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-[#DC2626] dark:text-[#FB7185] shrink-0 mt-0.5" />
                      )}
                      <div className="space-y-1 text-xs">
                        <p
                          className={`font-bold ${
                            lastCheck.exact
                              ? 'text-[#15803D] dark:text-[#4ADE80]'
                              : 'text-[#DC2626] dark:text-[#FB7185]'
                          }`}
                        >
                          {lastCheck.reason}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {lastCheck.wordChecks.map((wc, idx) => (
                            <span
                              key={idx}
                              className={`px-2 py-0.5 rounded font-medium ${
                                wc.ok
                                  ? 'bg-[#DCFCE7] text-[#15803D] dark:bg-[#14532D]/50 dark:text-[#4ADE80]'
                                  : 'bg-[#FEE2E2] text-[#DC2626] dark:bg-[#7F1D1D]/50 dark:text-[#FB7185]'
                              }`}
                            >
                              {wc.word}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        ) : (
          <div className="rounded-xl border border-[#CBD5E1] dark:border-[#1E293B] bg-white dark:bg-[#151923] p-5 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-[#15803D] dark:text-[#4ADE80] mx-auto" />
            <p className="text-sm font-bold text-[#0F172A] dark:text-[#FFFCF5]">
              Abhi koi bachi hui galti nahi hai!
            </p>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Likhne ya Sunne ka test dein — agar kisi lafz mein galti hogi ya &quot;Yaad Nahi&quot; dabayenge to woh khud yahan aa jayega.
            </p>
          </div>
        )}

        {/* Recorded Mistakes History List */}
        {mistakeLog.length > 0 && (
          <div className="rounded-xl border border-[#FECACA] dark:border-[#9F1239] bg-white/95 dark:bg-[#151923] p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-[#DC2626] dark:text-[#FB7185]">
                Aapki Nikali Gayi Galtiyan ({mistakeLog.length}):
              </p>
              <button
                type="button"
                onClick={() => setExamMode('mistakes')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] dark:text-[#60A5FA] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Sirf Inka Test Lein</span>
              </button>
            </div>
            <div className="space-y-1.5 max-h-48 overflow-y-auto book-scroll">
              {mistakeLog.slice(0, 8).map((m, idx) => (
                <div
                  key={`${m.target}-${idx}`}
                  className="text-xs rounded-lg border border-[#E2E8F0] dark:border-[#263244] bg-[#FFFCF5] dark:bg-[#0F172A] px-3 py-2 flex items-start justify-between gap-2"
                >
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-semibold text-[#0F172A] dark:text-[#FFFCF5]">
                      Sahi: <span className="text-[#15803D] dark:text-[#4ADE80]">{m.target}</span> ·{' '}
                      <span className="text-[#DC2626] dark:text-[#FB7185]">Aapne likha: {m.typed}</span>
                    </p>
                    <p className="text-[11px] text-[#475569] dark:text-[#94A3B8]">{m.reason}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(m.target, speechRate)}
                    aria-label={`Listen to ${m.target}`}
                    className="p-1.5 rounded-md bg-white dark:bg-[#1E293B] border border-[#CBD5E1] dark:border-[#334155] text-[#1E40AF] dark:text-[#60A5FA] shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 5. Complete 12-Month (1 Year) Master Syllabus & Chapter Roadmap */}
      <div className="rounded-xl border border-[#CBD5E1] dark:border-[#1E293B] bg-white/95 dark:bg-[#19202D] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h4 className="font-book text-lg font-bold text-[#0F172A] dark:text-[#FFFCF5]">
              1 Saal Mein Kya Kya Yaad Karna Hai? (12-Month Roadmap)
            </h4>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Har mahine par click karke us mahine ke chapters, formulas aur yaad karne wali list dekhein.
            </p>
          </div>
          <CalendarDays className="w-4 h-4 text-[#1E40AF] dark:text-[#60A5FA] shrink-0" />
        </div>

        <div className="space-y-2">
          {months.map((m) => {
            const isOpen = expandedMonth === m.month;
            const isCurrentMonth = studyDay >= m.dayStart && studyDay <= m.dayEnd;
            return (
              <div
                key={m.month}
                className={`rounded-xl border transition-colors ${
                  isCurrentMonth
                    ? 'border-[#1E40AF] dark:border-[#60A5FA] bg-[#EFF6FF]/60 dark:bg-[#172554]/50'
                    : 'border-[#E2E8F0] dark:border-[#263244] bg-[#FFFCF5]/70 dark:bg-[#131823]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedMonth(isOpen ? 0 : m.month)}
                  className="w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-[#FFFCF5] truncate">
                      {m.title}
                    </p>
                    <p className="text-[11px] text-[#475569] dark:text-[#94A3B8] truncate">
                      {m.romanSubtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {isCurrentMonth && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#1E40AF] text-white">
                        Abhi Yahan
                      </span>
                    )}
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#475569]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#475569]" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-3.5 pb-3.5 pt-2 border-t border-black/10 dark:border-white/10 space-y-2.5 text-xs">
                    <p className="text-[#1E40AF] dark:text-[#60A5FA] font-semibold">
                      Rozana Target: {m.dailyTarget}
                    </p>
                    <div className="space-y-1">
                      <p className="font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
                        Is Mahine Kya Yaad Karna Hai:
                      </p>
                      <ul className="list-disc pl-4 space-y-0.5 text-[#334155] dark:text-[#CBD5E1]">
                        {m.whatToMemorize.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {m.chapterLinks.map((link) => (
                        <button
                          key={`${m.month}-${link.label}`}
                          type="button"
                          onClick={() => onJumpToPage(link.pageNumber)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-[11px] font-semibold cursor-pointer"
                        >
                          <span>
                            {link.label} (Page {link.pageNumber})
                          </span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
