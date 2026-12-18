import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Medal,
  Printer,
  ShieldCheck,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import {
  clearMistakeBank,
  loadMistakeBank,
  resolveMistakeItem,
  type MistakeBankItem,
} from '../../lib/mistakeBankStore';
import { speakEnglish } from '../../lib/speechEngine';
import type { LearnerProgress } from '../../types/learning';

interface MistakeBankViewProps {
  speechRate: 0.75 | 1;
}

export const MistakeBankPanel: React.FC<MistakeBankViewProps> = ({ speechRate }) => {
  const [items, setItems] = useState<MistakeBankItem[]>(() => loadMistakeBank());
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
            WEAK WORDS &amp; MISTAKE BANK · KAMZOR SAWAL DOHRAAYEIN
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Jo Sawal Ya Spelling Galat Hui, Yahan Revision Karein
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Book Exam, Listen &amp; Type Dictation aur Spot the Mistake ki galtiyan khud-ba-khud yahan jama hoti hain.
          </p>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={() => setItems(clearMistakeBank())}
            className="min-h-[36px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-rose-700 dark:text-rose-400 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear List</span>
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="p-6 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center space-y-2">
          <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400 mx-auto" />
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            Abhi Mistake Bank Khaali Hai!
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            Jab aap Real Book Test, Listen &amp; Type ya Spot the Mistake khelenge, jo cheezein galat hongi woh yahan revision ke liye save ho jayengi.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => {
            const isRevealed = Boolean(revealedIds[item.id]);
            return (
              <div
                key={item.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 space-y-2.5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                      {item.source} · {item.wrongCount}x missed
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {item.prompt}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {item.audioText && (
                      <button
                        type="button"
                        onClick={() => speakEnglish(item.audioText!, speechRate)}
                        className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded-lg bg-[#0284C7] text-white cursor-pointer"
                        aria-label="Hear correct answer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedIds((prev) => ({
                          ...prev,
                          [item.id]: !prev[item.id],
                        }))
                      }
                      className="min-h-[34px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold cursor-pointer"
                    >
                      {isRevealed ? 'Chhupayein' : 'Jawab Dekhein'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setItems(resolveMistakeItem(item.id))}
                      className="min-h-[34px] px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                    >
                      ✓ Yaad Ho Gaya
                    </button>
                  </div>
                </div>

                {isRevealed && (
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-1">
                    <div className="text-sm font-bold text-emerald-700 dark:text-emerald-400">
                      Sahih Jawab: {item.correctAnswer}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      {item.romanMeaning}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface AchievementCertificatePanelProps {
  progress: LearnerProgress;
}

export const AchievementCertificatePanel: React.FC<AchievementCertificatePanelProps> = ({
  progress,
}) => {
  const [learnerName, setLearnerName] = useState('BolEnglish Learner');

  const solvedPuzzlesCount = (() => {
    try {
      const raw = window.localStorage.getItem('bolenglish_puzzles_solved_v1');
      return raw ? (JSON.parse(raw) as string[]).length : 0;
    } catch {
      return 0;
    }
  })();

  const rankTitle =
    progress.xp >= 500
      ? 'Master English Speaker'
      : progress.xp >= 250
      ? 'Confident Daily Speaker'
      : progress.xp >= 100
      ? 'Active Book Learner'
      : 'Rising Starter';

  const badges = [
    {
      title: 'Phonics Starter',
      desc: 'Kam az kam 1 sabak ya 25 XP mukammal',
      unlocked: progress.xp >= 25 || progress.completedLessonPages.length >= 1,
    },
    {
      title: 'Word Collector',
      desc: '10+ English lafz save ya master kiye',
      unlocked: progress.savedWords.length + progress.masteredWords.length >= 10,
    },
    {
      title: 'Sentence Puzzle Hero',
      desc: '5+ Word-Order Puzzles sahih hal kiye',
      unlocked: solvedPuzzlesCount >= 5,
    },
    {
      title: 'Exam Pass Champion',
      desc: 'Real Book Test mein 75%+ score hasil kiya',
      unlocked: progress.quizHighScore >= 75,
    },
    {
      title: 'Fluency Speaker',
      desc: '10+ sentences mic ya audio se practice kiye',
      unlocked: progress.practicedSentences.length >= 10,
    },
    {
      title: 'Consistency Star',
      desc: '300+ total XP kama liye',
      unlocked: progress.xp >= 300,
    },
  ];

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="space-y-6">
      {/* Certificate Card */}
      <div className="bg-white dark:bg-slate-900 border-2 border-[#0284C7]/40 rounded-2xl p-6 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#0284C7] text-white flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#0284C7] dark:text-[#38BDF8]">
                BolEnglish Studio · Progress Certificate
              </div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {rankTitle}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[38px] px-4 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer print:hidden"
          >
            <Printer className="w-4 h-4 text-[#0284C7]" />
            <span>Print / Save PDF</span>
          </button>
        </div>

        <div className="space-y-2 print:hidden">
          <label
            htmlFor="cert-name-input"
            className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
          >
            Certificate Par Apna Naam Likhein:
          </label>
          <input
            id="cert-name-input"
            type="text"
            value={learnerName}
            onChange={(e) => setLearnerName(e.target.value)}
            placeholder="Apna Naam..."
            className="max-w-sm w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-3 text-center">
          <div className="text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
            Certificate of Practice &amp; Consistency
          </div>
          <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {learnerName.trim() || 'BolEnglish Learner'}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
            Ne BolEnglish Studio par mustaqil mehnat se English bolne, sunne aur samajhne ki mashq mukammal ki hai.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 tabular-nums text-left">
            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Total XP</div>
              <div className="text-lg font-bold text-[#0284C7] dark:text-[#38BDF8]">{progress.xp}</div>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Best Book Test</div>
              <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{progress.quizHighScore}%</div>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Puzzles Solved</div>
              <div className="text-lg font-bold text-slate-900 dark:text-white">{solvedPuzzlesCount} / 125</div>
            </div>
            <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Badges Earned</div>
              <div className="text-lg font-bold text-amber-600 dark:text-amber-400">{unlockedCount} / {badges.length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Badges Grid */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
          <Medal className="w-4 h-4 text-[#0284C7]" />
          <span>Aapke Learning Badges ({unlockedCount} / {badges.length} Unlocked)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {badges.map((b) => (
            <div
              key={b.title}
              className={`p-4 rounded-xl border space-y-1 ${
                b.unlocked
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/30 opacity-65'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {b.title}
                </span>
                {b.unlocked ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <Sparkles className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300">
                {b.desc}
              </div>
              <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                {b.unlocked ? '✓ Unlocked' : 'Practice se unlock karein'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
