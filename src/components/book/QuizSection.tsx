import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Volume2, XCircle } from 'lucide-react';
import { speakEnglish } from '../../lib/speechEngine';
import type { QuizQuestionItem } from '../../types/book';
import { SilentText } from './SilentText';

interface QuizSectionProps {
  questions: QuizQuestionItem[];
  highlightSilent: boolean;
  speechRate: 0.75 | 1;
  onInspectWord: (word: string) => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  questions,
  highlightSilent,
  speechRate,
  onInspectWord,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E7E0D4] dark:border-[#2A303B] bg-white/80 dark:bg-[#191E26] px-4 py-2.5">
        <span className="text-xs font-medium text-[#57534E] dark:text-[#A8A29E] tabular-nums">
          Score: <strong className="text-[#1E40AF] dark:text-[#60A5FA]">{correctCount}</strong> / {questions.length}
          {' · '}Answered {answeredCount}/{questions.length}
        </span>
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#1E40AF] dark:text-[#60A5FA] hover:underline cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Practice</span>
          </button>
        )}
      </div>

      <div className="space-y-4">
        {questions.map((q, qIdx) => {
          const picked = answers[q.id];
          const hasPicked = typeof picked === 'number';
          const isRight = picked === q.correctIndex;

          return (
            <div
              key={q.id}
              className="rounded-xl border border-[#E7E0D4] dark:border-[#2A303B] bg-white/80 dark:bg-[#191E26] p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <span className="text-[11px] font-medium text-[#78716C] dark:text-[#9CA3AF]">
                    Sawal {qIdx + 1} · {q.category}
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                    <SilentText
                      text={q.promptEnglish}
                      highlightSilent={highlightSilent}
                      onInspectWord={onInspectWord}
                    />
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">{q.promptRoman}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(q.promptEnglish, speechRate)}
                  aria-label="Listen to question"
                  className="min-h-[38px] min-w-[38px] shrink-0 inline-flex items-center justify-center rounded-lg border border-[#E7E0D4] dark:border-[#303744] text-[#1E40AF] dark:text-[#60A5FA] hover:bg-[#1E40AF]/10 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, optIdx) => {
                  const isThisPicked = picked === optIdx;
                  const isCorrectOpt = optIdx === q.correctIndex;

                  let style =
                    'border-[#E7E0D4] dark:border-[#2E3542] bg-[#FFFCF5]/70 dark:bg-[#13171E] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#1E40AF]';
                  if (hasPicked) {
                    if (isCorrectOpt) {
                      style =
                        'border-[#059669] bg-[#ECFDF5] dark:bg-[#064E3B]/40 text-[#065F46] dark:text-[#6EE7B7] font-semibold';
                    } else if (isThisPicked) {
                      style =
                        'border-[#DC2626] bg-[#FEF2F2] dark:bg-[#7F1D1D]/40 text-[#991B1B] dark:text-[#FCA5A5]';
                    } else {
                      style =
                        'border-[#E7E0D4] dark:border-[#2A303B] bg-transparent text-[#78716C] opacity-70';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                        speakEnglish(opt, speechRate);
                      }}
                      className={`min-h-[42px] px-3 py-2 rounded-lg border text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${style}`}
                    >
                      <span>
                        <SilentText text={opt} highlightSilent={highlightSilent} />
                      </span>
                      {hasPicked && isCorrectOpt && (
                        <CheckCircle2 className="w-4 h-4 shrink-0 text-[#059669] dark:text-[#34D399]" />
                      )}
                      {hasPicked && isThisPicked && !isCorrectOpt && (
                        <XCircle className="w-4 h-4 shrink-0 text-[#DC2626] dark:text-[#FB7185]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasPicked && (
                <div
                  className={`rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                    isRight
                      ? 'border-[#059669]/30 bg-[#ECFDF5]/60 dark:bg-[#064E3B]/25 text-[#065F46] dark:text-[#A7F3D0]'
                      : 'border-[#D97706]/30 bg-[#FFFBEB]/80 dark:bg-[#78350F]/25 text-[#92400E] dark:text-[#FDE68A]'
                  }`}
                >
                  <strong>{isRight ? 'Bilkul Sahi! ' : 'Samajhein: '}</strong>
                  {q.explanationRoman}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
