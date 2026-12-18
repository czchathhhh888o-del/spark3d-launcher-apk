import React, { useMemo, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { extractSilentWordsFromText } from '../../lib/silentLetters';
import { speakEnglish } from '../../lib/speechEngine';
import { SilentText } from './SilentText';

interface SilentScannerLabProps {
  highlightSilent: boolean;
  speechRate: 0.75 | 1;
  onInspectWord: (word: string) => void;
}

const PRESET_PARAGRAPHS = [
  {
    label: 'Daily Conversation',
    text: 'Honestly, I did not know you would walk home on Wednesday night. Please listen carefully and write down the right answer before you climb the stairs.',
  },
  {
    label: 'Story Reading',
    text: 'Two honest knights visited an old castle on a quiet island in autumn. Though the wind whispered softly, they stayed calm and bought warm bread with a knife.',
  },
  {
    label: 'Office & Friends',
    text: 'Could you check the receipt in the cupboard? My friend is studying psychology and science, though he often plays the guitar at eight.',
  },
];

export const SilentScannerLab: React.FC<SilentScannerLabProps> = ({
  highlightSilent,
  speechRate,
  onInspectWord,
}) => {
  const [inputText, setInputText] = useState(PRESET_PARAGRAPHS[0].text);

  const detectedSilentWords = useMemo(
    () => extractSilentWordsFromText(inputText),
    [inputText]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {PRESET_PARAGRAPHS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => setInputText(preset.text)}
            className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              inputText === preset.text
                ? 'bg-[#1E40AF] text-white'
                : 'bg-white/80 dark:bg-[#1D232C] text-[#44403C] dark:text-[#D6D3D1] border border-[#E7E0D4] dark:border-[#2E3542]'
            }`}
          >
            Sample: {preset.label}
          </button>
        ))}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="silent-scanner-input"
          className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]"
        >
          Yahan koi bhi English likhein ya paste karein:
        </label>
        <textarea
          id="silent-scanner-input"
          rows={3}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type or paste any English sentence or paragraph here..."
          className="w-full rounded-xl border border-[#D6CEC0] dark:border-[#303744] bg-white dark:bg-[#141820] p-3 text-sm text-[#1C1917] dark:text-[#F5F2EB] focus:outline-none focus:border-[#1E40AF]"
        />
      </div>

      <div className="rounded-xl border border-[#E7E0D4] dark:border-[#2A303B] bg-white/85 dark:bg-[#1A1F27] p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#1E40AF] dark:text-[#60A5FA]">
            Reading View (Silent Letters Colored · Lafz Par Tap Karein)
          </span>
          <button
            type="button"
            onClick={() => speakEnglish(inputText, speechRate)}
            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg bg-[#1E40AF] text-white text-xs font-medium hover:bg-[#1E3A8A] transition-colors cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Read Aloud</span>
          </button>
        </div>

        <p className="text-base sm:text-lg leading-relaxed text-[#1C1917] dark:text-[#F5F2EB]">
          <SilentText
            text={inputText || 'Type something above to scan silent letters.'}
            highlightSilent={highlightSilent}
            onInspectWord={onInspectWord}
          />
        </p>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E] tabular-nums">
          Is paragraph mein {detectedSilentWords.length} silent-letter words mile:
        </p>
        {detectedSilentWords.length === 0 ? (
          <p className="text-xs text-[#78716C] dark:text-[#8E8A84]">
            Abhi koi silent-letter word nahi mila. "know, island, honest, Wednesday, write, calm" jaise words likh kar dekhein!
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {detectedSilentWords.map((item) => (
              <button
                key={item.cleanWord}
                type="button"
                onClick={() => {
                  speakEnglish(item.cleanWord, speechRate);
                  onInspectWord(item.cleanWord);
                }}
                className="flex items-start justify-between gap-2 text-left rounded-lg border border-[#E7E0D4] dark:border-[#2A303B] bg-white/80 dark:bg-[#191F27] p-2.5 hover:border-[#1E40AF]/40 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                      <SilentText text={item.cleanWord} highlightSilent />
                    </span>
                    <span className="font-formula text-[11px] text-[#1E40AF] dark:text-[#60A5FA]">
                      "{item.spokenGuide}"
                    </span>
                  </div>
                  <p className="text-[11px] text-[#57534E] dark:text-[#A8A29E] mt-0.5 leading-snug">
                    {item.explanationRoman}
                  </p>
                </div>
                <Volume2 className="w-3.5 h-3.5 text-[#78716C] shrink-0 mt-1" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
