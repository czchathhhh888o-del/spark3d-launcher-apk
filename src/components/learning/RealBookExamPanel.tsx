import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Play,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  generateBookExam,
  type ExamQuestion,
  type ExamTopic,
} from '../../data/realBookExamBank';
import { loadLearnerProgress } from '../../lib/learnerStore';
import { loadMistakeBank, recordMistakeItem } from '../../lib/mistakeBankStore';
import { speakEnglish } from '../../lib/speechEngine';
import type { LearnerProgress } from '../../types/learning';
import {
  AchievementCertificatePanel,
  MistakeBankPanel,
} from './ExamProgressAddons';

interface RealBookExamPanelProps {
  speechRate: 0.75 | 1;
  onExamComplete: (pct: number) => void;
  progress?: LearnerProgress;
}

interface ExamAttemptRecord {
  id: string;
  dateLabel: string;
  topic: ExamTopic;
  score: number;
  total: number;
  pct: number;
  grade: string;
}

const STORAGE_EXAM_HISTORY = 'bolenglish_book_exam_history_v1';
const QUESTION_COUNTS = [15, 25, 40] as const;
const TOPIC_OPTIONS: Array<{ id: ExamTopic; label: string; desc: string }> = [
  { id: 'All', label: 'Complete Book Mix', desc: 'Vocab, Listening, Can/Could, Tenses & Bol-Chaal' },
  { id: 'Vocabulary', label: '4,140 Words & Listening', desc: 'Book & Movie words recall + aawaz test' },
  { id: 'Grammar & Modals', label: 'Grammar, Tenses & Can/Could', desc: 'Rules, Tenses, Prepositions & Modals' },
  { id: 'Silent Letters', label: 'Silent Letters & Sounds', desc: 'Khamosh huroof aur sahih talaffuz' },
  { id: 'Bol-Chaal', label: 'Daily Talk & Mistakes Fix', desc: 'Asli guftagu, idioms aur desi galtiyan' },
];

function getGradeInfo(pct: number): { grade: string; titleRoman: string; summaryRoman: string } {
  if (pct >= 90) {
    return {
      grade: 'A+ Mumtaz',
      titleRoman: 'Shabash! Aapko Book Bahut Zabardast Yaad Hai!',
      summaryRoman: 'Aapki English samajh aur yaad-dasht kamaal ki hai. Agle level aur stories zaroor padhein.',
    };
  }
  if (pct >= 75) {
    return {
      grade: 'A Behtareen',
      titleRoman: 'Bahut Achha Score! Zyadatar Chizein Yaad Hain.',
      summaryRoman: 'Neeche apni chhoti galtiyan review karein taake 90%+ pakka ho jaye.',
    };
  }
  if (pct >= 55) {
    return {
      grade: 'B Achha',
      titleRoman: 'Theek Shuruat! Thodi Revision Aur Zaroori Hai.',
      summaryRoman: 'Jis topic mein number kam aaye hain usay Book aur Tenses tab mein ek baar aur dekhein.',
    };
  }
  return {
    grade: 'Review Mode',
    titleRoman: 'Abhi Mazid Mashq Ki Zaroorat Hai — Himmat Na Haarein!',
    summaryRoman: 'Galtiyon ka review padhein, speaker se aawaz sunein, aur kal dobara naya test dein.',
  };
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const RealBookExamPanel: React.FC<RealBookExamPanelProps> = ({
  speechRate,
  onExamComplete,
  progress,
}) => {
  const [examHubTab, setExamHubTab] = useState<'exam' | 'mistakes' | 'certificate'>('exam');
  const [phase, setPhase] = useState<'setup' | 'running' | 'results'>('setup');
  const [questionCount, setQuestionCount] = useState<(typeof QUESTION_COUNTS)[number]>(25);
  const [topicFilter, setTopicFilter] = useState<ExamTopic>('All');
  const [timerEnabled, setTimerEnabled] = useState(true);

  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [confirmUnanswered, setConfirmUnanswered] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'mistakes' | 'all'>('mistakes');

  const [history, setHistory] = useState<ExamAttemptRecord[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_EXAM_HISTORY);
      return raw ? (JSON.parse(raw) as ExamAttemptRecord[]) : [];
    } catch {
      return [];
    }
  });

  const finalizeExam = (
    activeQuestions: ExamQuestion[],
    activeAnswers: Record<string, number>,
    activeTopic: ExamTopic
  ) => {
    const correctCount = activeQuestions.filter(
      (q) => activeAnswers[q.id] === q.correctIndex
    ).length;
    const total = Math.max(1, activeQuestions.length);
    const pct = Math.round((correctCount / total) * 100);
    const gradeInfo = getGradeInfo(pct);

    const record: ExamAttemptRecord = {
      id: `ex-${Date.now()}`,
      dateLabel: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      topic: activeTopic,
      score: correctCount,
      total,
      pct,
      grade: gradeInfo.grade,
    };

    setHistory((prev) => {
      const next = [record, ...prev].slice(0, 8);
      try {
        window.localStorage.setItem(STORAGE_EXAM_HISTORY, JSON.stringify(next));
      } catch {
        // ignore storage quota
      }
      return next;
    });

    // Save missed exam items into Mistake Bank for revision
    for (const q of activeQuestions) {
      if (activeAnswers[q.id] !== q.correctIndex) {
        recordMistakeItem({
          id: `exam-${q.id}`,
          prompt: q.promptEnglish,
          correctAnswer: q.options[q.correctIndex] || '',
          romanMeaning: q.explanationRoman,
          audioText: q.audioText,
          source: 'Exam',
        });
      }
    }

    onExamComplete(pct);
    setConfirmUnanswered(false);
    setReviewFilter(correctCount === total ? 'all' : 'mistakes');
    setPhase('results');
  };

  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
      if (timerEnabled) {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            finalizeExam(questions, answers, topicFilter);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, timerEnabled, questions, answers, topicFilter]);

  const startExam = () => {
    const generated = generateBookExam(questionCount, topicFilter);
    setQuestions(generated);
    setCurrentIdx(0);
    setAnswers({});
    setFlaggedIds({});
    setElapsedSeconds(0);
    setSecondsLeft(generated.length * 25);
    setConfirmUnanswered(false);
    setPhase('running');
  };

  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const activeQuestion = questions[currentIdx];

  const topicBreakdown = useMemo(() => {
    const map = new Map<string, { correct: number; total: number }>();
    for (const q of questions) {
      const prev = map.get(q.topic) || { correct: 0, total: 0 };
      const isRight = answers[q.id] === q.correctIndex;
      map.set(q.topic, {
        correct: prev.correct + (isRight ? 1 : 0),
        total: prev.total + 1,
      });
    }
    return Array.from(map.entries());
  }, [questions, answers]);

  if (phase === 'setup') {
    const activeProgress = progress || loadLearnerProgress();
    const mistakeCount = loadMistakeBank().length;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 w-fit">
          <button
            type="button"
            onClick={() => setExamHubTab('exam')}
            className={`px-4 py-2 text-xs font-bold rounded-md cursor-pointer whitespace-nowrap shrink-0 ${
              examHubTab === 'exam'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Real Book Exam
          </button>
          <button
            type="button"
            onClick={() => setExamHubTab('mistakes')}
            className={`px-4 py-2 text-xs font-bold rounded-md cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
              examHubTab === 'mistakes'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Mistake Bank ({mistakeCount})
          </button>
          <button
            type="button"
            onClick={() => setExamHubTab('certificate')}
            className={`px-4 py-2 text-xs font-bold rounded-md cursor-pointer whitespace-nowrap shrink-0 ${
              examHubTab === 'certificate'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Certificate &amp; Badges
          </button>
        </div>

        {examHubTab === 'mistakes' && <MistakeBankPanel speechRate={speechRate} />}
        {examHubTab === 'certificate' && (
          <AchievementCertificatePanel progress={activeProgress} />
        )}

        {examHubTab === 'exam' && (
          <>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                  REAL MEMORY TEST · KOI SPOILER NAHI (FINAL SUBMIT KE BAAD RESULT)
                </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Apna Asli Book Test Dein (Check Karein Kitna Yaad Raha)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Har baar naye random sawal aayenge (4,140 words, listening audio, Can vs Could, Tenses, Silent Letters aur Bol-Chaal se). Test ke dauran jawab nahi dikhega — submit karne par poora report card milega!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Length */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                1. Kitne Sawalon Ka Test Lena Hai?
              </div>
              <div className="grid grid-cols-3 gap-2">
                {QUESTION_COUNTS.map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setQuestionCount(cnt)}
                    className={`p-3 rounded-lg border text-center cursor-pointer transition-colors ${
                      questionCount === cnt
                        ? 'bg-[#0284C7] border-[#0284C7] text-white'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    <div className="text-base font-bold tabular-nums">{cnt}</div>
                    <div className="text-[11px] opacity-85">Questions</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Timer toggle */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                2. Exam Timer Mode
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setTimerEnabled(true)}
                  className={`p-3 rounded-lg border text-left cursor-pointer transition-colors ${
                    timerEnabled
                      ? 'bg-[#0284C7] border-[#0284C7] text-white'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                  }`}
                >
                  <div className="text-xs font-bold flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Real Timer On</span>
                  </div>
                  <div className="text-[11px] opacity-85 mt-0.5 tabular-nums">
                    {formatClock(questionCount * 25)} limit
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setTimerEnabled(false)}
                  className={`p-3 rounded-lg border text-left cursor-pointer transition-colors ${
                    !timerEnabled
                      ? 'bg-[#0284C7] border-[#0284C7] text-white'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                  }`}
                >
                  <div className="text-xs font-bold">Relaxed Mode</div>
                  <div className="text-[11px] opacity-85 mt-0.5">Bina waqt ki pabandi ke</div>
                </button>
              </div>
            </div>
          </div>

          {/* Topic Selection */}
          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              3. Kis Hisse Ka Test Dena Hai?
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {TOPIC_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTopicFilter(opt.id)}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-colors ${
                    topicFilter === opt.id
                      ? 'border-[#0284C7] bg-sky-50 dark:bg-sky-950/40'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                  }`}
                >
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {opt.label}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {opt.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={startExam}
              className="min-h-[46px] px-6 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>Real Book Test Shuru Karein ({questionCount} Sawal)</span>
            </button>
          </div>
        </div>

        {/* Past Exam History */}
        {history.length > 0 && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Aapke Pichhle Tests Ka Record
            </h3>
            <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">{item.topic}</span>
                    <span className="text-slate-500 dark:text-slate-400"> · {item.dateLabel}</span>
                  </div>
                  <div className="flex items-center gap-3 tabular-nums">
                    <span className="text-slate-600 dark:text-slate-300">
                      {item.score} / {item.total}
                    </span>
                    <span className="font-bold text-[#0284C7] dark:text-[#38BDF8]">
                      {item.pct}% ({item.grade})
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
          </>
        )}
      </div>
    );
  }

  if (phase === 'running' && activeQuestion) {
    const chosenIdx = answers[activeQuestion.id];
    const isFlagged = Boolean(flaggedIds[activeQuestion.id]);
    const unanswered = questions.length - answeredCount;

    return (
      <div className="max-w-4xl mx-auto space-y-5">
        {/* Live Exam Top Bar */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 text-xs tabular-nums">
            <span className="font-bold text-slate-900 dark:text-white">
              Sawal {currentIdx + 1} / {questions.length}
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              Answered: {answeredCount} / {questions.length}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {timerEnabled && (
              <span
                className={`px-3 py-1 rounded-lg text-xs font-bold tabular-nums inline-flex items-center gap-1.5 ${
                  secondsLeft <= 45
                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                    : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{formatClock(secondsLeft)}</span>
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                if (unanswered > 0 && !confirmUnanswered) {
                  setConfirmUnanswered(true);
                  return;
                }
                finalizeExam(questions, answers, topicFilter);
              }}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
            >
              Submit Exam
            </button>
          </div>
        </div>

        {confirmUnanswered && unanswered > 0 && (
          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-900 dark:text-amber-200">
            <span>
              Abhi <strong>{unanswered}</strong> sawalon ka jawab baqi hai! Kya aap phir bhi test submit karna chahte hain?
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmUnanswered(false)}
                className="px-3 py-1.5 rounded border border-amber-300 dark:border-amber-700 font-semibold cursor-pointer"
              >
                Wapas Test Par Jayein
              </button>
              <button
                type="button"
                onClick={() => finalizeExam(questions, answers, topicFilter)}
                className="px-3 py-1.5 rounded bg-emerald-600 text-white font-semibold cursor-pointer"
              >
                Haan, Result Dikhao
              </button>
            </div>
          </div>
        )}

        {/* Active Question Card (No Spoiling!) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
              {activeQuestion.topic} {activeQuestion.kind === 'listening' ? '· Listening Test' : ''}
            </span>
            <button
              type="button"
              onClick={() =>
                setFlaggedIds((prev) => ({
                  ...prev,
                  [activeQuestion.id]: !prev[activeQuestion.id],
                }))
              }
              className={`px-2.5 py-1 rounded text-xs font-semibold inline-flex items-center gap-1 cursor-pointer border ${
                isFlagged
                  ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{isFlagged ? 'Flagged' : 'Flag for Review'}</span>
            </button>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {activeQuestion.promptEnglish}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {activeQuestion.promptRoman}
            </p>
          </div>

          {activeQuestion.audioText && (
            <div>
              <button
                type="button"
                onClick={() => speakEnglish(activeQuestion.audioText!, speechRate)}
                className="min-h-[42px] px-4 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>
                  {activeQuestion.kind === 'listening'
                    ? 'Aawaz Sunein (Tap to Listen)'
                    : 'Lafz ki Aawaz Sunein'}
                </span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {activeQuestion.options.map((opt, oIdx) => {
              const isSelected = chosenIdx === oIdx;
              const letter = String.fromCharCode(65 + oIdx);
              return (
                <button
                  key={oIdx}
                  type="button"
                  onClick={() => {
                    setConfirmUnanswered(false);
                    setAnswers((prev) => ({ ...prev, [activeQuestion.id]: oIdx }));
                  }}
                  className={`p-4 rounded-xl border text-left text-sm font-semibold transition-colors cursor-pointer flex items-start gap-3 ${
                    isSelected
                      ? 'border-[#0284C7] bg-sky-50 dark:bg-sky-950/40 text-slate-900 dark:text-white'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-400 text-slate-800 dark:text-slate-100'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-md text-xs font-bold inline-flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-[#0284C7] text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {letter}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="min-h-[40px] px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 inline-flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            {currentIdx < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                className="min-h-[40px] px-4 rounded-lg bg-[#0284C7] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Agla Sawal</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (unanswered > 0 && !confirmUnanswered) {
                    setConfirmUnanswered(true);
                    return;
                  }
                  finalizeExam(questions, answers, topicFilter);
                }}
                className="min-h-[40px] px-5 rounded-lg bg-emerald-600 text-white text-xs font-bold cursor-pointer"
              >
                Finish &amp; Check Result
              </button>
            )}
          </div>
        </div>

        {/* Question Number Jump Grid */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            Kisi bhi sawal par jump karein:
          </div>
          <div className="flex flex-wrap gap-1.5 tabular-nums">
            {questions.map((q, idx) => {
              const hasAnswer = answers[q.id] !== undefined;
              const flagged = flaggedIds[q.id];
              const active = idx === currentIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`w-8 h-8 rounded-md text-xs font-bold cursor-pointer border ${
                    active
                      ? 'border-[#0284C7] ring-2 ring-[#0284C7]/30 bg-[#0284C7] text-white'
                      : flagged
                      ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                      : hasAnswer
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // RESULTS REPORT CARD
  const total = Math.max(1, questions.length);
  const correctTotal = questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const pct = Math.round((correctTotal / total) * 100);
  const gradeInfo = getGradeInfo(pct);
  const reviewList =
    reviewFilter === 'mistakes'
      ? questions.filter((q) => answers[q.id] !== q.correctIndex)
      : questions;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
              <Award className="w-4 h-4" />
              <span>ASLI TEST REPORT CARD · {gradeInfo.grade}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              {gradeInfo.titleRoman}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {gradeInfo.summaryRoman}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-center min-w-[130px] tabular-nums">
            <div className="font-display text-3xl font-bold text-[#0284C7] dark:text-[#38BDF8]">
              {pct}%
            </div>
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {correctTotal} / {total} Sahih
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Waqt: {formatClock(elapsedSeconds)}
            </div>
          </div>
        </div>

        {/* Category-wise breakdown */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {topicBreakdown.map(([topicName, stats]) => (
            <div
              key={topicName}
              className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 tabular-nums"
            >
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {topicName}
              </div>
              <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {stats.correct} / {stats.total}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={startExam}
            className="min-h-[42px] px-5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Naya Random Test Dein</span>
          </button>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="min-h-[42px] px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            Settings Badlein
          </button>
        </div>
      </div>

      {/* Answer Review */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Jawabon Ka Review (Seekhein Kahan Galti Hui)
          </h3>
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setReviewFilter('mistakes')}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer tabular-nums ${
                reviewFilter === 'mistakes'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Sirf Galtiyan ({total - correctTotal})
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('all')}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer tabular-nums ${
                reviewFilter === 'all'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Sab Sawal ({total})
            </button>
          </div>
        </div>

        {reviewList.length === 0 ? (
          <p className="text-sm text-emerald-700 dark:text-emerald-300 font-semibold py-4">
            Kamaal hai! Is test mein aapki koi galti nahi hui (100% Score)!
          </p>
        ) : (
          <div className="space-y-3">
            {reviewList.map((q) => {
              const userChoice = answers[q.id];
              const isRight = userChoice === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {q.promptEnglish}
                    </div>
                    {q.audioText && (
                      <button
                        type="button"
                        onClick={() => speakEnglish(q.audioText!, speechRate)}
                        className="p-1.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-[#0284C7] hover:text-white cursor-pointer shrink-0"
                        aria-label="Hear word"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-4 text-xs">
                    {!isRight && (
                      <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 font-semibold">
                        <XCircle className="w-3.5 h-3.5" />
                        Aapka jawab:{' '}
                        {userChoice !== undefined ? q.options[userChoice] : 'Khali chhoda'}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Sahih jawab: {q.options[q.correctIndex]}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {q.explanationRoman}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
