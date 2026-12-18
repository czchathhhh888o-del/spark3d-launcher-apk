import React, { useState } from 'react';
import {
  BookmarkPlus,
  Check,
  Languages,
  Loader2,
  Send,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { safeFetchJson } from '../../lib/apiBase';
import { speakEnglish } from '../../lib/speechEngine';
import { SilentText } from './SilentText';

interface TutorWordMeaning {
  word: string;
  meaning: string;
}

interface TutorResult {
  simpleEnglish: string;
  simpleRoman: string;
  spokenGuide: string;
  politeEnglish: string;
  politeRoman: string;
  casualEnglish: string;
  casualRoman: string;
  howBuiltRoman: string;
  silentTipRoman: string;
  wordMeanings: TutorWordMeaning[];
}

interface PocketTutorModalProps {
  isOpen: boolean;
  highlightSilent: boolean;
  speechRate: 0.75 | 1;
  savedWords: string[];
  onInspectWord: (word: string) => void;
  onToggleSaveWord: (word: string) => void;
  onPracticeSuccess: (sentence: string) => void;
  onClose: () => void;
}

const QUICK_SCENARIOS = [
  'Doctor ko batana hai ke gale aur pait mein dard hai',
  'Boss se kal ek din ki chhutti maangni hai',
  'Dukandar se thoda rate kam karwana hai',
  'Kisi se English mein tameez se rasta poochhna hai',
];

export const PocketTutorModal: React.FC<PocketTutorModalProps> = ({
  isOpen,
  highlightSilent,
  speechRate,
  savedWords,
  onInspectWord,
  onToggleSaveWord,
  onPracticeSuccess,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<TutorResult | null>(null);
  const [practicedKey, setPracticedKey] = useState<string | null>(null);

  if (!isOpen) return null;

  const runTranslate = async (textToAsk: string) => {
    const clean = textToAsk.trim();
    if (!clean || loading) return;

    setQuery(clean);
    setLoading(true);
    setErrorMsg(null);
    setPracticedKey(null);

    try {
      const res = await safeFetchJson<Partial<TutorResult> & { error?: string }>(
        '/api/tutor',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: clean }),
        }
      );

      const data = res.data;
      if (!res.ok || !data?.simpleEnglish) {
        setErrorMsg(res.error || 'Abhi jawab tayyar nahi ho saka — dobara koshish karein.');
        return;
      }

      setResult({
        simpleEnglish: data.simpleEnglish,
        simpleRoman: data.simpleRoman || clean,
        spokenGuide: data.spokenGuide || '',
        politeEnglish: data.politeEnglish || data.simpleEnglish,
        politeRoman: data.politeRoman || '',
        casualEnglish: data.casualEnglish || data.simpleEnglish,
        casualRoman: data.casualRoman || '',
        howBuiltRoman: data.howBuiltRoman || '',
        silentTipRoman: data.silentTipRoman || '',
        wordMeanings: Array.isArray(data.wordMeanings) ? data.wordMeanings : [],
      });
    } catch {
      setErrorMsg('Internet check karein aur dobara "English Banao" dabayein.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void runTranslate(query);
  };

  const handleListenAndPractice = (variantKey: string, english: string) => {
    speakEnglish(english, speechRate);
    onPracticeSuccess(english);
    setPracticedKey(variantKey);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-2xl max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-[#FFFCF5] dark:bg-[#14181F] border border-[#DCD3C4] dark:border-[#242A34] shadow-2xl p-5 sm:p-6 space-y-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] dark:bg-[#172554] text-[#1E40AF] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-book text-xl font-bold text-[#1C1917] dark:text-[#FFFCF5]">
                Translate &amp; Bolo — Pocket Teacher
              </h2>
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                Roman Urdu, Hindi ya Urdu likhein — 3 tarah ki asli spoken English aur aawaz paayein
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close pocket tutor"
            className="min-h-[36px] min-w-[36px] rounded-full flex items-center justify-center text-[#57534E] dark:text-[#A8A29E] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Maslan: Mujhe doctor ko batana hai ke pait mein dard hai..."
              className="flex-1 min-h-[44px] px-3.5 rounded-xl border border-[#D6CEC0] dark:border-[#303744] bg-white dark:bg-[#1A1F27] text-sm text-[#1C1917] dark:text-[#FFFCF5] placeholder:text-[#78716C] focus:outline-none focus:border-[#1E40AF]"
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="min-h-[44px] px-5 rounded-xl bg-[#1E40AF] hover:bg-[#1E3A8A] disabled:opacity-45 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              <span>{loading ? 'Ban raha hai...' : 'English Banao'}</span>
            </button>
          </div>

          {/* Quick Scenario Prompts */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-medium text-[#78716C] dark:text-[#9CA3AF]">
              Aam bol-chaal ki misalein (Tap karke dekhein):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_SCENARIOS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => void runTranslate(item)}
                  className="text-left text-xs px-3 py-1.5 rounded-lg border border-[#DFD7CA] dark:border-[#282E38] bg-white/80 dark:bg-[#1A1F27] hover:border-[#1E40AF] text-[#44403C] dark:text-[#D6D3D1] transition-colors cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </form>

        {errorMsg && (
          <div className="p-3 rounded-xl bg-[#FEF2F2] dark:bg-[#3B181F] border border-[#FECACA] dark:border-[#7F1D1D] text-xs text-[#B91C1C] dark:text-[#FCA5A5]">
            {errorMsg}
          </div>
        )}

        {result && (
          <div className="space-y-4 pt-1">
            {/* 3 Spoken Variations */}
            <div className="space-y-2.5">
              {[
                {
                  key: 'simple',
                  label: '1. Simple & Clear (Rozmarra Aasaan)',
                  english: result.simpleEnglish,
                  roman: result.simpleRoman,
                },
                {
                  key: 'polite',
                  label: '2. Polite & Respectful (Izzat / Office / Doctor)',
                  english: result.politeEnglish,
                  roman: result.politeRoman,
                },
                {
                  key: 'casual',
                  label: '3. Casual Friend Style (Dostana Guftagu)',
                  english: result.casualEnglish,
                  roman: result.casualRoman,
                },
              ].map((item) => (
                <div
                  key={item.key}
                  className="p-4 rounded-xl bg-white dark:bg-[#1A1F27] border border-[#E5DDD0] dark:border-[#282E38] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1E40AF] dark:text-[#60A5FA]">
                      {item.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleListenAndPractice(item.key, item.english)}
                      className="min-h-[34px] px-3 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                    >
                      {practicedKey === item.key ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>Sunain &amp; Bolein</span>
                    </button>
                  </div>

                  <p className="font-book text-lg sm:text-xl font-bold text-[#1C1917] dark:text-[#FFFCF5] leading-snug">
                    <SilentText
                      text={item.english}
                      highlightSilent={highlightSilent}
                      onInspectWord={onInspectWord}
                    />
                  </p>

                  {item.roman && (
                    <p className="text-xs text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
                      {item.roman}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Pronunciation + How Built Breakdown */}
            <div className="p-4 rounded-xl bg-[#F3ECE0]/70 dark:bg-[#181D26] border border-[#DFD7CA] dark:border-[#282E38] space-y-2 text-xs text-[#44403C] dark:text-[#D6D3D1]">
              {result.spokenGuide && (
                <p>
                  <strong className="text-[#1C1917] dark:text-[#FFFCF5]">Bolne ka Tariqa: </strong>
                  {result.spokenGuide}
                </p>
              )}
              {result.howBuiltRoman && (
                <p>
                  <strong className="text-[#1C1917] dark:text-[#FFFCF5]">Jumla Kaise Bana: </strong>
                  {result.howBuiltRoman}
                </p>
              )}
              {result.silentTipRoman && (
                <p className="inline-flex items-start gap-1.5 text-[#1E40AF] dark:text-[#60A5FA]">
                  <Sparkles className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <span>{result.silentTipRoman}</span>
                </p>
              )}
            </div>

            {/* Key Word Meanings */}
            {result.wordMeanings.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#1C1917] dark:text-[#FFFCF5]">
                  Khaas Alfaaz (Tap karke sunein ya Diary mein save karein):
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {result.wordMeanings.map((wm, idx) => {
                    const isSaved = savedWords.some(
                      (s) => s.toLowerCase() === wm.word.toLowerCase()
                    );
                    return (
                      <div
                        key={`${wm.word}-${idx}`}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white dark:bg-[#1A1F27] border border-[#E5DDD0] dark:border-[#282E38]"
                      >
                        <button
                          type="button"
                          onClick={() => speakEnglish(wm.word, speechRate)}
                          className="min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <p className="text-sm font-bold text-[#1C1917] dark:text-[#FFFCF5] truncate">
                            {wm.word}
                          </p>
                          <p className="text-[11px] text-[#57534E] dark:text-[#A8A29E] truncate">
                            {wm.meaning}
                          </p>
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleSaveWord(wm.word)}
                          aria-label={isSaved ? 'Saved in diary' : 'Save word'}
                          className={`min-h-[32px] min-w-[32px] rounded-lg flex items-center justify-center border cursor-pointer shrink-0 ${
                            isSaved
                              ? 'bg-[#1E40AF] border-[#1E40AF] text-white'
                              : 'border-[#DFD7CA] dark:border-[#2A303B] text-[#57534E] dark:text-[#A8A29E]'
                          }`}
                        >
                          {isSaved ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <BookmarkPlus className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
