import React from 'react';
import { analyzeWordSilentLetters } from '../../lib/silentLetters';

interface SilentTextProps {
  text: string;
  highlightSilent?: boolean;
  onInspectWord?: (word: string) => void;
  className?: string;
}

export const SilentText: React.FC<SilentTextProps> = ({
  text,
  highlightSilent = true,
  onInspectWord,
  className = '',
}) => {
  const parts = text.split(/(\s+)/);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (!part || /^\s+$/.test(part)) {
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        }

        const match = part.match(/^([^A-Za-z]*)([A-Za-z]+(?:'[A-Za-z]+)?)([^A-Za-z]*)$/);
        if (!match) {
          return <React.Fragment key={idx}>{part}</React.Fragment>;
        }

        const [, lead, wordCore, trail] = match;
        const analysis = analyzeWordSilentLetters(wordCore);
        const silentSet = new Set(analysis.silentIndices);

        const wordContent = (
          <>
            {wordCore.split('').map((char, cIdx) => {
              const isSilent = highlightSilent && silentSet.has(cIdx);
              if (!isSilent) {
                return <React.Fragment key={cIdx}>{char}</React.Fragment>;
              }
              return (
                <span
                  key={cIdx}
                  title={`Silent letter "${char.toUpperCase()}" (${analysis.spokenGuide})`}
                  className="inline-block rounded-[3px] px-[1px] font-semibold text-[#DC2626] dark:text-[#FB7185] bg-[#DC2626]/10 dark:bg-[#FB7185]/15 underline decoration-dotted decoration-[#DC2626]/70 dark:decoration-[#FB7185]/70 underline-offset-4"
                >
                  {char}
                </span>
              );
            })}
          </>
        );

        return (
          <React.Fragment key={idx}>
            {lead}
            {onInspectWord ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onInspectWord(wordCore);
                }}
                className={`inline text-left rounded px-0.5 -mx-0.5 transition-colors hover:bg-[#1E40AF]/10 dark:hover:bg-[#60A5FA]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] cursor-pointer ${
                  analysis.hasSilent && highlightSilent ? 'font-medium' : ''
                }`}
              >
                {wordContent}
              </button>
            ) : (
              <span>{wordContent}</span>
            )}
            {trail}
          </React.Fragment>
        );
      })}
    </span>
  );
};
