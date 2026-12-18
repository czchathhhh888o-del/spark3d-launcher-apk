import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Mic, Volume2 } from 'lucide-react';
import { analyzeWordSilentLetters } from '../../lib/silentLetters';
import { speakEnglish } from '../../lib/speechEngine';
import { lookupWordMeaning } from '../../lib/wordDictionary';
import type { SentenceLesson } from '../../types/book';
import { SentencePracticeCoach } from './SentencePracticeCoach';
import { SilentText } from './SilentText';

interface SentenceLessonCardProps {
  lesson: SentenceLesson;
  highlightSilent: boolean;
  speechRate: 0.75 | 1;
  showTranslation?: boolean;
  onInspectWord: (word: string) => void;
  onPracticeSuccess?: (sentence: string) => void;
}

export const SentenceLessonCard: React.FC<SentenceLessonCardProps> = ({
  lesson,
  highlightSilent,
  speechRate,
  showTranslation = true,
  onInspectWord,
  onPracticeSuccess,
}) => {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [showPractice, setShowPractice] = useState(false);

  const fullWordGlosses = useMemo(() => {
    const cleanSentence = lesson.english.replace(/\s*\(NOT\s+[^)]+\)/gi, '');
    const tokens = cleanSentence.split(/\s+/).filter(Boolean);
    const seen = new Set<string>();
    const results: Array<{
      word: string;
      meaning: string;
      spoken?: string;
      silentNote?: string;
    }> = [];

    // Build quick lookup from curated wordMeanings first
    const curatedMap = new Map<string, string>();
    for (const wm of lesson.wordMeanings) {
      curatedMap.set(wm.word.toLowerCase().trim(), wm.meaning);
    }

    for (const raw of tokens) {
      const clean = raw
        .replace(/’/g, "'")
        .replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, '');
      const lower = clean.toLowerCase();
      if (!lower || seen.has(lower)) continue;
      seen.add(lower);

      const dict = lookupWordMeaning(lower);
      const silent = analyzeWordSilentLetters(lower);
      const meaning = curatedMap.get(lower) || dict?.meaning;
      if (meaning || silent.hasSilent) {
        results.push({
          word: clean,
          meaning: meaning || 'Sentence context dekh kar samjhein',
          spoken: silent.hasSilent ? silent.spokenGuide : dict?.spoken,
          silentNote: silent.hasSilent
            ? `${silent.silentLettersLabel} silent`
            : undefined,
        });
      }
    }
    return results;
  }, [lesson.english, lesson.wordMeanings]);

  return (
    <div className="rounded-xl border border-[#E7E0D4] dark:border-[#2A303B] bg-white/75 dark:bg-[#1A1F27] p-4 space-y-3 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5 min-w-0 flex-1">
          <p className="text-[16px] sm:text-[17px] leading-relaxed font-medium text-[#1C1917] dark:text-[#F5F2EB]">
            <SilentText
              text={lesson.english}
              highlightSilent={highlightSilent}
              onInspectWord={onInspectWord}
            />
          </p>
          {showTranslation && (
            <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
              {lesson.romanUrdu}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => speakEnglish(lesson.english.replace(/\s*\(NOT\s+[^)]+\)/gi, ''), speechRate)}
          aria-label="Listen to English sentence"
          className="min-h-[40px] min-w-[40px] shrink-0 inline-flex items-center justify-center rounded-lg border border-[#E7E0D4] dark:border-[#303744] bg-[#FFFCF5] dark:bg-[#232934] text-[#1E40AF] dark:text-[#60A5FA] hover:bg-[#1E40AF]/10 transition-colors cursor-pointer"
        >
          <Volume2 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#F0EAE0] dark:border-[#262C36]">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowBreakdown((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E40AF] dark:text-[#60A5FA] hover:underline py-1 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Har Lafz Ka Matlab &amp; Formula</span>
            {showBreakdown ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowPractice((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 text-xs font-medium py-1 px-2 rounded-md transition-colors cursor-pointer ${
              showPractice
                ? 'bg-[#1E40AF] text-white'
                : 'text-[#B45309] dark:text-[#FBBF24] hover:underline'
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            <span>Khud Bolo / Likho</span>
          </button>
        </div>

        <span className="text-[11px] text-[#78716C] dark:text-[#8E8A84]">
          Lafz par tap karein
        </span>
      </div>

      {showBreakdown && (
        <div className="pt-2 space-y-3 border-t border-[#F0EAE0] dark:border-[#262C36]">
          <div className="rounded-lg bg-[#FFFCF5] dark:bg-[#13171E] border border-[#E7E0D4] dark:border-[#2A303B] p-3 space-y-1.5">
            <p className="text-[11px] font-semibold text-[#1E40AF] dark:text-[#60A5FA]">
              Sentence Kaise Bana (Formula)
            </p>
            <p className="font-formula text-xs text-[#1C1917] dark:text-[#E7E5E4]">
              {lesson.formula}
            </p>
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
              {lesson.howBuilt}
            </p>
          </div>

          {lesson.wordMeanings.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {lesson.wordMeanings.map((wm, idx) => (
                <button
                  key={`${wm.word}-${idx}`}
                  type="button"
                  onClick={() => speakEnglish(wm.word, speechRate)}
                  className="flex items-start justify-between gap-2 text-left rounded-lg border border-[#EDE6DA] dark:border-[#2A303B] bg-[#FFFCF5]/70 dark:bg-[#151921] px-3 py-2 hover:border-[#1E40AF]/40 transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                      <SilentText text={wm.word} highlightSilent={highlightSilent} />
                    </p>
                    <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5">
                      {wm.meaning}
                    </p>
                    {wm.silentNote && (
                      <p className="text-[11px] text-[#DC2626] dark:text-[#FB7185] mt-0.5">
                        {wm.silentNote}
                      </p>
                    )}
                  </div>
                  <Volume2 className="w-3.5 h-3.5 text-[#78716C] shrink-0 mt-0.5" />
                </button>
              ))}
            </div>
          )}

          {fullWordGlosses.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold text-[#57534E] dark:text-[#9CA3AF]">
                Jumle Ka Har Ek Lafz (Tap To Inspect &amp; Listen):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {fullWordGlosses.map((g, idx) => (
                  <button
                    key={`${g.word}-${idx}`}
                    type="button"
                    onClick={() => {
                      speakEnglish(g.word, speechRate);
                      onInspectWord(g.word);
                    }}
                    className="rounded-md bg-[#FFFCF5] dark:bg-[#13171E] border border-[#E5DDD0] dark:border-[#2E3542] px-2.5 py-1 text-left text-xs hover:border-[#1E40AF] transition-colors cursor-pointer"
                  >
                    <strong className="text-[#1C1917] dark:text-[#F5F2EB]">
                      <SilentText text={g.word} highlightSilent={highlightSilent} />
                    </strong>
                    {g.spoken && (
                      <span className="font-formula text-[10px] text-[#1E40AF] dark:text-[#60A5FA] ml-1">
                        [{g.spoken}]
                      </span>
                    )}
                    <span className="text-[#57534E] dark:text-[#A8A29E]">
                      {' '}
                      = {g.meaning}
                    </span>
                    {g.silentNote && (
                      <span className="text-[10px] text-[#DC2626] dark:text-[#FB7185] ml-1">
                        ({g.silentNote})
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {showPractice && (
        <SentencePracticeCoach
          targetEnglish={lesson.english}
          promptRoman={lesson.romanUrdu}
          speechRate={speechRate}
          onPracticeSuccess={onPracticeSuccess}
        />
      )}
    </div>
  );
};

