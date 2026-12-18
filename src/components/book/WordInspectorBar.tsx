import React from 'react';
import { Bookmark, BookmarkCheck, Volume2, X } from 'lucide-react';
import { analyzeWordSilentLetters } from '../../lib/silentLetters';
import { speakEnglish } from '../../lib/speechEngine';
import { lookupWordMeaning } from '../../lib/wordDictionary';
import { SilentText } from './SilentText';

interface WordInspectorBarProps {
  word: string | null;
  speechRate: 0.75 | 1;
  savedWords: string[];
  onToggleSaveWord: (word: string) => void;
  onClose: () => void;
}

export const WordInspectorBar: React.FC<WordInspectorBarProps> = ({
  word,
  speechRate,
  savedWords,
  onToggleSaveWord,
  onClose,
}) => {
  if (!word) return null;

  const silentInfo = analyzeWordSilentLetters(word);
  const dictEntry = lookupWordMeaning(word);
  const cleanLower = silentInfo.cleanWord.toLowerCase();
  const isSaved = savedWords.some((w) => w.toLowerCase() === cleanLower);

  return (
    <div className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-xl rounded-2xl border border-[#D6CEC0] dark:border-[#303744] bg-[#FFFCF5] dark:bg-[#191E26] shadow-2xl p-4 space-y-2.5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h4 className="font-book text-xl font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
              <SilentText text={silentInfo.cleanWord} highlightSilent />
            </h4>
            <span className="text-xs font-formula text-[#1E40AF] dark:text-[#60A5FA]">
              Bolne ka tareeqa: &quot;
              {silentInfo.hasSilent
                ? silentInfo.spokenGuide
                : dictEntry?.spoken || silentInfo.spokenGuide}
              &quot;
            </span>
            {dictEntry?.pos && (
              <span className="text-xs text-[#78716C] dark:text-[#9CA3AF]">
                · {dictEntry.pos}
              </span>
            )}
          </div>

          <p className="text-sm font-medium text-[#292524] dark:text-[#E7E5E4]">
            Roman Urdu Matlab:{' '}
            <span className="text-[#1E40AF] dark:text-[#60A5FA] font-semibold">
              {dictEntry
                ? dictEntry.meaning
                : 'Is lafz ka bunyadi matlab upar/neeche ke jumle se dekhein ya A–Z Dictionary mein search karein'}
            </span>
          </p>

          {dictEntry?.example && (
            <p className="text-xs text-[#44403C] dark:text-[#C4BEB4] leading-relaxed">
              <strong>Misal:</strong> {dictEntry.example}
              {dictEntry.exampleRoman ? ` — ${dictEntry.exampleRoman}` : ''}
            </p>
          )}

          {silentInfo.hasSilent && (
            <p className="text-xs text-[#DC2626] dark:text-[#FB7185] leading-relaxed">
              Silent Letter ({silentInfo.silentLettersLabel}): {silentInfo.explanationRoman}
            </p>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => speakEnglish(silentInfo.cleanWord, speechRate)}
            aria-label="Speak word"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onToggleSaveWord(silentInfo.cleanWord)}
            aria-label={isSaved ? 'Remove from saved words' : 'Save word to notebook'}
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border border-[#D6CEC0] dark:border-[#303744] bg-white dark:bg-[#232934] text-[#1C1917] dark:text-[#F5F2EB] hover:bg-[#E5E9F0] dark:hover:bg-[#2B323F] transition-colors cursor-pointer"
          >
            {isSaved ? (
              <BookmarkCheck className="w-4 h-4 text-[#1E40AF] dark:text-[#60A5FA]" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close word inspector"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
