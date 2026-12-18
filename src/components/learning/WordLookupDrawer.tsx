import React, { useEffect, useState } from 'react';
import { Bookmark, BookmarkCheck, Volume2, X } from 'lucide-react';
import { analyzeWordSilentLetters } from '../../lib/silentLetters';
import {
  getSelectedVoiceId,
  getSpeechState,
  NATURAL_VOICE_OPTIONS,
  prefetchSpeech,
  speakEnglish,
  subscribeSpeechState,
  type SpeechPlaybackState,
} from '../../lib/speechEngine';
import { lookupWordMeaning } from '../../lib/wordDictionary';
import { SilentText } from '../book/SilentText';

interface WordLookupDrawerProps {
  word: string | null;
  speechRate: 0.75 | 1;
  savedWords: string[];
  onToggleSaveWord: (word: string) => void;
  onClose: () => void;
}

export const WordLookupDrawer: React.FC<WordLookupDrawerProps> = ({
  word,
  speechRate,
  savedWords,
  onToggleSaveWord,
  onClose,
}) => {
  const [speechState, setSpeechState] = useState<SpeechPlaybackState>(() =>
    getSpeechState()
  );

  useEffect(() => {
    return subscribeSpeechState(setSpeechState);
  }, []);

  useEffect(() => {
    if (!word) return;
    const clean = analyzeWordSilentLetters(word).cleanWord;
    if (clean) {
      prefetchSpeech(clean, speechRate);
    }
  }, [word, speechRate]);

  if (!word) return null;

  const silentInfo = analyzeWordSilentLetters(word);
  const dictEntry = lookupWordMeaning(word);
  const cleanLower = silentInfo.cleanWord.toLowerCase();
  const isSaved = savedWords.some((w) => w.toLowerCase() === cleanLower);

  const isSpeakingThisWord =
    speechState.status !== 'idle' &&
    speechState.activeText.toLowerCase() === cleanLower;
  const activeVoice = NATURAL_VOICE_OPTIONS.find(
    (v) => v.id === getSelectedVoiceId()
  );

  return (
    <div
      role="dialog"
      aria-label={`Word details for ${silentInfo.cleanWord}`}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl p-4 sm:p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <h4 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              <SilentText text={silentInfo.cleanWord} highlightSilent />
            </h4>
            <span className="font-formula text-xs text-[#0284C7] dark:text-[#38BDF8]">
              Pronunciation: &quot;
              {silentInfo.hasSilent
                ? silentInfo.spokenGuide
                : dictEntry?.spoken || silentInfo.spokenGuide}
              &quot;
            </span>
            {dictEntry?.pos && (
              <span className="text-xs text-slate-500 dark:text-slate-400">
                · {dictEntry.pos}
              </span>
            )}
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-200">
            <span className="text-slate-500 dark:text-slate-400">Roman Urdu Matlab: </span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {dictEntry
                ? dictEntry.meaning
                : 'Is lafz ka matlab jumle ke context se dekhein ya Vocabulary dictionary mein search karein.'}
            </span>
          </p>

          {dictEntry?.example && (
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              <span className="font-semibold">Misal:</span> {dictEntry.example}
              {dictEntry.exampleRoman ? ` — ${dictEntry.exampleRoman}` : ''}
            </p>
          )}

          {silentInfo.hasSilent && (
            <p className="text-xs text-amber-700 dark:text-amber-400 leading-relaxed">
              Silent Letter ({silentInfo.silentLettersLabel}): {silentInfo.explanationRoman}
            </p>
          )}

          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Voice: {activeVoice?.label || 'Hamza (UK Teacher)'} · {speechRate === 0.75 ? '0.75x Slow' : '1.0x Normal'}
          </p>

          {speechState.errorNotice && (
            <p className="text-xs text-amber-700 dark:text-amber-400 font-medium">
              {speechState.errorNotice}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => speakEnglish(silentInfo.cleanWord, speechRate)}
            aria-label="Hear pronunciation"
            className={`min-h-[40px] px-3 inline-flex items-center gap-1.5 rounded-lg text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isSpeakingThisWord
                ? 'bg-emerald-600 hover:bg-emerald-700'
                : 'bg-[#0284C7] hover:bg-[#0369A1]'
            }`}
          >
            <Volume2 className={`w-4 h-4 ${isSpeakingThisWord ? 'animate-pulse' : ''}`} />
            <span>
              {isSpeakingThisWord
                ? speechState.status === 'loading'
                  ? 'Loading...'
                  : 'Playing...'
                : 'Sunein'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => onToggleSaveWord(silentInfo.cleanWord)}
            aria-label={isSaved ? 'Remove saved word' : 'Save word to flashcards'}
            className="min-h-[40px] px-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Bookmark className="w-4 h-4" />
                <span>Save</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close word lookup"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
