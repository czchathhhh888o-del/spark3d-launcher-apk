import React, { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  HelpCircle,
  Keyboard,
  Mic,
  MicOff,
  Puzzle,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import {
  compareSpokenSentence,
  isSpeechRecognitionSupported,
  speakEnglish,
  startEnglishSpeechCheck,
} from '../../lib/speechEngine';

interface SentencePracticeCoachProps {
  targetEnglish: string;
  promptRoman: string;
  speechRate: 0.75 | 1;
  onPracticeSuccess?: (sentence: string) => void;
}

type PracticeTab = 'speak' | 'tiles' | 'type';

function cleanPracticeTarget(raw: string): string {
  // Remove editorial parenthetical notes like `(NOT "I am go")`
  return raw.replace(/\s*\(NOT\s+[^)]+\)/gi, '').trim();
}

function normalizeSentence(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function scrambleWords(words: string[], seedText: string): string[] {
  const arr = [...words];
  let seed = 0;
  for (let i = 0; i < seedText.length; i++) {
    seed = (seed * 31 + seedText.charCodeAt(i)) % 9973;
  }
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 17 + 13) % 9973;
    const j = seed % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  // Ensure order differs from original when length > 1
  if (arr.length > 1 && arr.every((w, idx) => w === words[idx])) {
    const first = arr.shift()!;
    arr.push(first);
  }
  return arr;
}

export const SentencePracticeCoach: React.FC<SentencePracticeCoachProps> = ({
  targetEnglish,
  promptRoman,
  speechRate,
  onPracticeSuccess,
}) => {
  const practiceTarget = useMemo(
    () => cleanPracticeTarget(targetEnglish),
    [targetEnglish]
  );

  const [tab, setTab] = useState<PracticeTab>('speak');

  // Speak state
  const [listening, setListening] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [micError, setMicError] = useState('');
  const stopMicRef = useRef<(() => void) | null>(null);
  const micSupported = useMemo(() => isSpeechRecognitionSupported(), []);

  // Tile scramble state
  const targetTokens = useMemo(
    () => practiceTarget.split(/\s+/).filter(Boolean),
    [practiceTarget]
  );
  const scrambledPool = useMemo(
    () =>
      scrambleWords(targetTokens, practiceTarget).map((word, idx) => ({
        id: `${idx}-${word}`,
        word,
      })),
    [practiceTarget, targetTokens]
  );
  const [pickedTileIds, setPickedTileIds] = useState<string[]>([]);
  const [tilesChecked, setTilesChecked] = useState<boolean | null>(null);

  // Typing state
  const [typedInput, setTypedInput] = useState('');
  const [typeFeedback, setTypeFeedback] = useState<{
    passed: boolean;
    accuracy: number;
    words: Array<{ targetWord: string; matched: boolean }>;
  } | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const spokenComparison = useMemo(() => {
    if (!spokenText.trim()) return null;
    return compareSpokenSentence(practiceTarget, spokenText);
  }, [practiceTarget, spokenText]);

  const handleToggleMic = () => {
    if (listening) {
      stopMicRef.current?.();
      setListening(false);
      return;
    }
    setMicError('');
    setSpokenText('');
    setListening(true);
    stopMicRef.current = startEnglishSpeechCheck({
      onTranscript: (text, isFinal) => {
        setSpokenText(text);
        if (isFinal && text) {
          const res = compareSpokenSentence(practiceTarget, text);
          if (res.accuracy >= 80) {
            onPracticeSuccess?.(practiceTarget);
          }
        }
      },
      onError: (reason) => {
        setMicError(reason);
        setListening(false);
      },
      onEnd: () => {
        setListening(false);
      },
    });
  };

  const assembledWords = pickedTileIds
    .map((id) => scrambledPool.find((t) => t.id === id)?.word || '')
    .filter(Boolean);

  const handlePickTile = (tileId: string) => {
    if (pickedTileIds.includes(tileId)) return;
    const next = [...pickedTileIds, tileId];
    setPickedTileIds(next);
    setTilesChecked(null);

    if (next.length === targetTokens.length) {
      const builtStr = next
        .map((id) => scrambledPool.find((t) => t.id === id)?.word || '')
        .join(' ');
      const ok = normalizeSentence(builtStr) === normalizeSentence(practiceTarget);
      setTilesChecked(ok);
      if (ok) {
        speakEnglish(practiceTarget, speechRate);
        onPracticeSuccess?.(practiceTarget);
      }
    }
  };

  const handleUndoTile = (tileId: string) => {
    setPickedTileIds((prev) => prev.filter((id) => id !== tileId));
    setTilesChecked(null);
  };

  const handleResetTiles = () => {
    setPickedTileIds([]);
    setTilesChecked(null);
  };

  const handleCheckTyping = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedInput.trim()) return;
    const cmp = compareSpokenSentence(practiceTarget, typedInput);
    const passed =
      normalizeSentence(typedInput) === normalizeSentence(practiceTarget) ||
      cmp.accuracy === 100;
    setTypeFeedback({
      passed,
      accuracy: cmp.accuracy,
      words: cmp.wordMatches,
    });
    if (passed) {
      speakEnglish(practiceTarget, speechRate);
      onPracticeSuccess?.(practiceTarget);
    }
  };

  return (
    <div className="rounded-xl border border-[#1E40AF]/30 dark:border-[#60A5FA]/30 bg-[#FFFCF5] dark:bg-[#13171E] p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-[#1E40AF] dark:text-[#60A5FA]">
          Khud Mashq Karein (Self-Teacher Practice)
        </p>

        <div className="inline-flex rounded-lg bg-[#E5E9F0] dark:bg-[#1D232C] p-0.5 gap-0.5">
          {[
            { id: 'speak' as const, label: 'Bolo (Mic)', Icon: Mic },
            { id: 'tiles' as const, label: 'Jodo (Words)', Icon: Puzzle },
            { id: 'type' as const, label: 'Likho (Type)', Icon: Keyboard },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === id
                  ? 'bg-white dark:bg-[#2A323F] text-[#1E40AF] dark:text-[#60A5FA] shadow-xs'
                  : 'text-[#57534E] dark:text-[#9CA3AF]'
              }`}
            >
              <Icon className="w-3 h-3" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {tab === 'speak' && (
        <div className="space-y-2.5">
          <p className="text-xs text-[#44403C] dark:text-[#B8B2A8]">
            Pehle aawaz sunein, phir <strong>Mic Dabakar</strong> yahi English jumla saaf bolein:
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => speakEnglish(practiceTarget, 0.75)}
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg border border-[#D6CEC0] dark:border-[#303744] bg-white dark:bg-[#1B212A] text-xs font-medium text-[#1C1917] dark:text-[#F5F2EB] cursor-pointer whitespace-nowrap"
            >
              <Volume2 className="w-3.5 h-3.5 text-[#1E40AF] dark:text-[#60A5FA]" />
              <span>Slow Sunein (0.75x)</span>
            </button>

            <button
              type="button"
              onClick={handleToggleMic}
              className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                listening
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-[#1E40AF] hover:bg-[#1E3A8A] text-white'
              }`}
            >
              {listening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              <span>{listening ? 'Sun Raha Hoon... (Stop)' : 'Mic Dabakar Bolein'}</span>
            </button>

            {!micSupported && (
              <button
                type="button"
                onClick={() => onPracticeSuccess?.(practiceTarget)}
                className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 rounded-lg border border-[#059669]/40 bg-[#ECFDF5]/60 dark:bg-[#064E3B]/25 text-xs font-medium text-[#065F46] dark:text-[#6EE7B7] cursor-pointer whitespace-nowrap"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Bol Kar Mashq Kar Li</span>
              </button>
            )}
          </div>

          {micError && (
            <p className="text-xs text-[#DC2626] dark:text-[#FB7185]">{micError}</p>
          )}

          {spokenText && spokenComparison && (
            <div className="rounded-lg border border-[#E5DDD0] dark:border-[#2C3340] bg-white dark:bg-[#191E26] p-3 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-[#57534E] dark:text-[#A8A29E]">
                  Aapne bola: <strong className="text-[#1C1917] dark:text-[#F5F2EB]">&quot;{spokenText}&quot;</strong>
                </span>
                <span
                  className={`font-formula font-bold tabular-nums ${
                    spokenComparison.accuracy >= 80
                      ? 'text-[#059669] dark:text-[#34D399]'
                      : 'text-[#D97706] dark:text-[#FBBF24]'
                  }`}
                >
                  {spokenComparison.accuracy}% Match
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {spokenComparison.wordMatches.map((wm, idx) => (
                  <span
                    key={`${wm.targetWord}-${idx}`}
                    className={`text-xs px-2 py-0.5 rounded border ${
                      wm.matched
                        ? 'border-[#059669]/35 bg-[#ECFDF5] dark:bg-[#064E3B]/35 text-[#065F46] dark:text-[#6EE7B7]'
                        : 'border-[#D97706]/35 bg-[#FFFBEB] dark:bg-[#78350F]/35 text-[#92400E] dark:text-[#FDE68A]'
                    }`}
                  >
                    {wm.targetWord}
                  </span>
                ))}
              </div>

              <p className="text-xs text-[#44403C] dark:text-[#C4BEB4]">
                {spokenComparison.feedbackRoman}
              </p>
            </div>
          )}
        </div>
      )}

      {tab === 'tiles' && (
        <div className="space-y-2.5">
          <p className="text-xs text-[#44403C] dark:text-[#B8B2A8]">
            Roman Urdu dekh kar lafzon ko sahi tarteeb mein jodein:{' '}
            <strong className="text-[#1C1917] dark:text-[#F5F2EB]">{promptRoman}</strong>
          </p>

          <div className="min-h-[44px] rounded-lg border border-dashed border-[#C6BCAE] dark:border-[#363E4D] bg-white dark:bg-[#191E26] p-2 flex flex-wrap items-center gap-1.5">
            {assembledWords.length === 0 ? (
              <span className="text-xs text-[#78716C] px-1">
                Neeche se alfaaz chun kar yahan jumla banayein...
              </span>
            ) : (
              pickedTileIds.map((id) => {
                const word = scrambledPool.find((t) => t.id === id)?.word || '';
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleUndoTile(id)}
                    className="px-2.5 py-1 rounded-md bg-[#1E40AF] text-white text-xs font-medium cursor-pointer"
                  >
                    {word}
                  </button>
                );
              })
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {scrambledPool.map((tile) => {
              const used = pickedTileIds.includes(tile.id);
              return (
                <button
                  key={tile.id}
                  type="button"
                  disabled={used}
                  onClick={() => handlePickTile(tile.id)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                    used
                      ? 'opacity-30 border-[#E5DDD0] dark:border-[#2A303B] cursor-default'
                      : 'border-[#D6CEC0] dark:border-[#323A48] bg-white dark:bg-[#1D232C] text-[#1C1917] dark:text-[#F5F2EB] hover:border-[#1E40AF]'
                  }`}
                >
                  {tile.word}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleResetTiles}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#57534E] dark:text-[#9CA3AF] hover:text-[#1E40AF] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Dobara Reset</span>
            </button>

            {tilesChecked === true && (
              <span className="text-xs font-semibold text-[#059669] dark:text-[#34D399]">
                Bilkul Sahi! Aapne khud English jumla bana liya.
              </span>
            )}
            {tilesChecked === false && (
              <span className="text-xs font-semibold text-[#DC2626] dark:text-[#FB7185]">
                Tarteeb thodi alag hai — lafz par tap karke wapas hatayein aur dobara jodein.
              </span>
            )}
          </div>
        </div>
      )}

      {tab === 'type' && (
        <form onSubmit={handleCheckTyping} className="space-y-2.5">
          <p className="text-xs text-[#44403C] dark:text-[#B8B2A8]">
            Iski English khud likhein:{' '}
            <strong className="text-[#1C1917] dark:text-[#F5F2EB]">{promptRoman}</strong>
          </p>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={typedInput}
              onChange={(e) => {
                setTypedInput(e.target.value);
                setTypeFeedback(null);
              }}
              placeholder="Yahan English sentence type karein..."
              className="flex-1 h-10 px-3 rounded-lg border border-[#D6CEC0] dark:border-[#303744] bg-white dark:bg-[#191E26] text-sm text-[#1C1917] dark:text-[#F5F2EB] focus:outline-none focus:border-[#1E40AF]"
            />
            <button
              type="submit"
              className="min-h-[40px] px-4 py-1.5 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
            >
              Check Karein
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setShowAnswer((v) => !v)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#57534E] dark:text-[#9CA3AF] hover:text-[#1E40AF] cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showAnswer ? 'Jawab Chhupayein' : 'Hint / Sahi Jawab Dekhein'}</span>
            </button>

            {typeFeedback && (
              <span
                className={`text-xs font-semibold tabular-nums ${
                  typeFeedback.passed
                    ? 'text-[#059669] dark:text-[#34D399]'
                    : 'text-[#D97706] dark:text-[#FBBF24]'
                }`}
              >
                {typeFeedback.passed
                  ? '100% Sahi Likha!'
                  : `${typeFeedback.accuracy}% Sahi — peele lafz check karein`}
              </span>
            )}
          </div>

          {showAnswer && (
            <p className="text-xs rounded-lg bg-white dark:bg-[#191E26] border border-[#E5DDD0] dark:border-[#2C3340] px-3 py-2 text-[#1C1917] dark:text-[#F5F2EB]">
              <strong>Sahi English:</strong> {practiceTarget}
            </p>
          )}

          {typeFeedback && !typeFeedback.passed && (
            <div className="flex flex-wrap gap-1.5">
              {typeFeedback.words.map((wm, idx) => (
                <span
                  key={`${wm.targetWord}-${idx}`}
                  className={`text-xs px-2 py-0.5 rounded border ${
                    wm.matched
                      ? 'border-[#059669]/35 bg-[#ECFDF5] dark:bg-[#064E3B]/35 text-[#065F46] dark:text-[#6EE7B7]'
                      : 'border-[#D97706]/35 bg-[#FFFBEB] dark:bg-[#78350F]/35 text-[#92400E] dark:text-[#FDE68A]'
                  }`}
                >
                  {wm.matched ? wm.targetWord : `${wm.targetWord[0]}___`}
                </span>
              ))}
            </div>
          )}
        </form>
      )}
    </div>
  );
};
