import React, { useState } from 'react';
import { BookOpen, Mic, Sparkles, Volume2, X } from 'lucide-react';
import { speakEnglish } from '../../lib/speechEngine';
import type { NovelLine, NovelStoryData } from '../../types/book';
import { SentencePracticeCoach } from './SentencePracticeCoach';
import { SilentText } from './SilentText';

interface NovelStoryViewProps {
  story: NovelStoryData;
  highlightSilent: boolean;
  speechRate: 0.75 | 1;
  onInspectWord: (word: string) => void;
  onPracticeSuccess?: (sentence: string) => void;
}

export const NovelStoryView: React.FC<NovelStoryViewProps> = ({
  story,
  highlightSilent,
  speechRate,
  onInspectWord,
  onPracticeSuccess,
}) => {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [practiceOpen, setPracticeOpen] = useState(false);

  const fullStoryText = story.paragraphs
    .map((para) => para.map((l) => l.english).join(' '))
    .join(' ');

  const handleSelectLine = (key: string) => {
    setSelectedKey((prev) => (prev === key ? null : key));
    setPracticeOpen(false);
  };

  return (
    <div className="space-y-5">
      {/* Story Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/85 dark:bg-[#1A1F27] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold text-[#1E40AF] dark:text-[#60A5FA]">
            {story.category}
          </span>
          <span className="text-[#A8A29E]">·</span>
          <span className="text-[#57534E] dark:text-[#A8A29E] inline-flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{story.readingMinutes} min read</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => speakEnglish(fullStoryText, speechRate)}
          className="inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-semibold cursor-pointer"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>Listen Full Story</span>
        </button>
      </div>

      {/* Subtle reader tip */}
      <p className="text-[11px] text-[#78716C] dark:text-[#9CA3AF] italic">
        Tip: Poori kahani English mein padhein. Jis line ka matlab samajhna ho, bas us line par tap/click karein — Roman Urdu neeche khul jayega.
      </p>

      {/* Pure English Book Paragraphs */}
      <div className="space-y-4">
        {story.paragraphs.map((paragraph, pIdx) => {
          let activeLineInPara: { line: NovelLine; key: string } | null = null;
          paragraph.forEach((line, lIdx) => {
            const key = `${pIdx}-${lIdx}`;
            if (selectedKey === key) {
              activeLineInPara = { line, key };
            }
          });

          return (
            <div key={pIdx} className="space-y-2">
              <p className="font-book text-[16px] sm:text-[17px] leading-[1.9] text-[#1C1917] dark:text-[#F5F2EB]">
                {paragraph.map((line, lIdx) => {
                  const key = `${pIdx}-${lIdx}`;
                  const isSelected = selectedKey === key;
                  return (
                    <React.Fragment key={key}>
                      <span
                        role="button"
                        tabIndex={0}
                        data-no-swipe="true"
                        onClick={() => handleSelectLine(key)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleSelectLine(key);
                          }
                        }}
                        className={`rounded px-1 py-0.5 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FEF3C7] dark:bg-[#3A2E14] text-[#1C1917] dark:text-[#FEF3C7] underline decoration-[#D97706] decoration-2 underline-offset-4'
                            : 'hover:bg-[#EFF6FF]/70 dark:hover:bg-[#172554]/70'
                        }`}
                      >
                        <SilentText
                          text={line.english}
                          highlightSilent={highlightSilent}
                        />
                      </span>{' '}
                    </React.Fragment>
                  );
                })}
              </p>

              {/* Inline Roman Urdu Meaning Card right below the paragraph when a line is clicked */}
              {activeLineInPara && (
                <div
                  data-no-swipe="true"
                  className="rounded-xl border-l-4 border-l-[#1E40AF] dark:border-l-[#60A5FA] border border-[#D7CFC2] dark:border-[#2C3340] bg-[#FFFCF5] dark:bg-[#13171E] p-3.5 shadow-sm space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1 flex-1 min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1E40AF] dark:text-[#60A5FA]">
                        Roman Urdu Meaning (Har Lafz Tap Karein)
                      </p>
                      <p className="text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#FFFCF5] leading-relaxed">
                        <SilentText
                          text={(activeLineInPara as { line: NovelLine }).line.english}
                          highlightSilent={highlightSilent}
                          onInspectWord={onInspectWord}
                        />
                      </p>
                      <p className="text-sm font-semibold text-[#B45309] dark:text-[#FBBF24] leading-relaxed pt-0.5">
                        {(activeLineInPara as { line: NovelLine }).line.romanUrdu}
                      </p>
                      {(activeLineInPara as { line: NovelLine }).line.note && (
                        <p className="text-xs text-[#57534E] dark:text-[#A8A29E] pt-0.5">
                          <strong>Tip:</strong> {(activeLineInPara as { line: NovelLine }).line.note}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedKey(null)}
                      aria-label="Close meaning"
                      className="min-h-[30px] min-w-[30px] inline-flex items-center justify-center rounded-lg text-[#78716C] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(
                          (activeLineInPara as { line: NovelLine }).line.english,
                          speechRate
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-[#1E242D] border border-[#DFD7CA] dark:border-[#303744] text-xs font-semibold text-[#1E40AF] dark:text-[#60A5FA] cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Sunein</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPracticeOpen((v) => !v)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                        practiceOpen
                          ? 'bg-[#1E40AF] text-white'
                          : 'bg-white dark:bg-[#1E242D] border border-[#DFD7CA] dark:border-[#303744] text-[#B45309] dark:text-[#FBBF24]'
                      }`}
                    >
                      <Mic className="w-3.5 h-3.5" />
                      <span>Khud Bolo / Likho</span>
                    </button>
                  </div>

                  {practiceOpen && (
                    <SentencePracticeCoach
                      targetEnglish={(activeLineInPara as { line: NovelLine }).line.english}
                      promptRoman={(activeLineInPara as { line: NovelLine }).line.romanUrdu}
                      speechRate={speechRate}
                      onPracticeSuccess={onPracticeSuccess}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Story Moral Takeaway */}
      <div className="rounded-xl border border-[#BFDBFE] dark:border-[#1E3A8A] bg-[#EFF6FF]/70 dark:bg-[#172554]/70 p-4 space-y-1">
        <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E40AF] dark:text-[#60A5FA]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Is Kahani Ka Asli Sabaq (Key Lesson)</span>
        </p>
        <p className="text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F5F2EB] leading-relaxed">
          {story.moralRoman}
        </p>
      </div>
    </div>
  );
};
