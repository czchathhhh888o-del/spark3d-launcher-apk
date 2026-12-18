import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Search,
  Volume2,
} from 'lucide-react';
import { DICTIONARY_PAGES_AM } from '../../data/dictionaryEntriesAM';
import { DICTIONARY_PAGES_NZ } from '../../data/dictionaryEntriesNZ';
import { CORE_SPOKEN_3000_PAGES } from '../../data/coreSpoken3000All';
import {
  LEVEL_EXAM_QUESTIONS,
  RAPID_FIRE_QUESTIONS,
  WORD_FAMILIES,
} from '../../data/speakUpHubData';
import { speakEnglish } from '../../lib/speechEngine';
import { lookupWordMeaning } from '../../lib/wordDictionary';
import type { DictionaryWordEntry } from '../../types/book';
import type { LearnerProgress } from '../../types/learning';
import { RealBookExamPanel } from './RealBookExamPanel';

interface VocabularyQuizViewProps {
  progress: LearnerProgress;
  onToggleSaveWord: (word: string) => void;
  onToggleMasteredWord: (word: string) => void;
  onQuizScore: (pct: number) => void;
}

type VocabSubTab = 'dictionary' | 'flashcards' | 'families' | 'quiz' | 'exam';

export const VocabularyQuizView: React.FC<VocabularyQuizViewProps> = ({
  progress,
  onToggleSaveWord,
  onToggleMasteredWord,
  onQuizScore,
}) => {
  const [subTab, setSubTab] = useState<VocabSubTab>('dictionary');
  const [searchQuery, setSearchQuery] = useState('');
  const [letterFilter, setLetterFilter] = useState('All');
  const [packFilter, setPackFilter] = useState<'all' | 'core3000' | 'classic'>('all');
  const [dictPage, setDictPage] = useState(0);

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  type TaggedDictEntry = DictionaryWordEntry & { sourcePack: 'classic' | 'core3000' };

  const allDictionaryWords = useMemo<TaggedDictEntry[]>(() => {
    const rows: TaggedDictEntry[] = [];
    const seen = new Set<string>();
    const addPages = (pages: typeof DICTIONARY_PAGES_AM, sourcePack: 'classic' | 'core3000') => {
      for (const page of pages) {
        for (const [word, pos, spokenAs, romanMeaning, example, exampleRoman] of page.entries) {
          const key = word.toLowerCase().trim();
          if (seen.has(key)) continue;
          seen.add(key);
          rows.push({ word, pos, spokenAs, romanMeaning, example, exampleRoman, sourcePack });
        }
      }
    };
    addPages(DICTIONARY_PAGES_AM, 'classic');
    addPages(DICTIONARY_PAGES_NZ, 'classic');
    addPages(CORE_SPOKEN_3000_PAGES, 'core3000');
    return rows;
  }, []);

  const filteredDictionary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allDictionaryWords.filter((entry) => {
      if (packFilter !== 'all' && entry.sourcePack !== packFilter) {
        return false;
      }
      if (letterFilter !== 'All' && !entry.word.toUpperCase().startsWith(letterFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        entry.word.toLowerCase().includes(q) ||
        entry.romanMeaning.toLowerCase().includes(q) ||
        entry.example.toLowerCase().includes(q)
      );
    });
  }, [allDictionaryWords, letterFilter, packFilter, searchQuery]);

  const PAGE_SIZE = 48;
  const totalDictPages = Math.max(1, Math.ceil(filteredDictionary.length / PAGE_SIZE));
  const safeDictPage = Math.min(dictPage, totalDictPages - 1);
  const pagedDictionary = useMemo(() => {
    const start = safeDictPage * PAGE_SIZE;
    return filteredDictionary.slice(start, start + PAGE_SIZE);
  }, [filteredDictionary, safeDictPage]);

  const combinedQuiz = useMemo(() => {
    const items = [
      ...RAPID_FIRE_QUESTIONS.map((q) => ({
        id: q.id,
        prompt: q.romanPrompt,
        options: q.options,
        correctIndex: Math.max(0, q.options.indexOf(q.correctEnglish)),
      })),
      ...LEVEL_EXAM_QUESTIONS.map((q) => ({
        id: q.id,
        prompt: q.promptRoman,
        options: q.options,
        correctIndex: q.correctIndex,
      })),
    ];
    return items;
  }, []);

  const flashcardWords = progress.savedWords;
  const activeFlashWord =
    flashcardWords.length > 0 ? flashcardWords[cardIdx % flashcardWords.length] : null;
  const activeFlashInfo = useMemo(() => {
    if (!activeFlashWord) return null;
    const exact = allDictionaryWords.find(
      (d) => d.word.toLowerCase() === activeFlashWord.toLowerCase()
    );
    if (exact) return exact;
    const quick = lookupWordMeaning(activeFlashWord);
    return {
      word: activeFlashWord,
      pos: quick?.pos || 'Word',
      spokenAs: quick?.spoken || activeFlashWord,
      romanMeaning: quick?.meaning || 'Dictionary mein search karein',
      example: quick?.example || `I use the word "${activeFlashWord}" every day.`,
      exampleRoman: quick?.exampleRoman || '',
    };
  }, [activeFlashWord, allDictionaryWords]);

  const letters = ['All', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Header & Sub-Tabs */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
            {allDictionaryWords.length.toLocaleString()} Dictionary Words (Movies + Daily Talk) · {progress.savedWords.length} Saved Flashcards
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white text-balance">
            Vocabulary, Flashcards &amp; Rapid Quiz
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Rozana bol-chaal aur English movies ke 3,000+ zaroori lafz seekhein, flashcards se yaad karein, aur rapid-fire quiz se apni tayari test karein.
          </p>
        </div>

        <div className="flex flex-wrap gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
          {(
            [
              { id: 'dictionary', label: 'A–Z Dictionary' },
              { id: 'flashcards', label: `Flashcards (${progress.savedWords.length})` },
              { id: 'families', label: 'Word Families' },
              { id: 'quiz', label: 'Quick Quiz' },
              { id: 'exam', label: 'Real Book Test' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                subTab === t.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>

      {/* SUBTAB 1: A-Z DICTIONARY */}
      {subTab === 'dictionary' && (
        <div className="space-y-5">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[240px] max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setDictPage(0);
                  }}
                  placeholder="English ya Roman Urdu mein lafz search karein..."
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                {(
                  [
                    { id: 'all', label: `All Words (${allDictionaryWords.length.toLocaleString()})` },
                    { id: 'core3000', label: 'Movies & Daily 3000' },
                    { id: 'classic', label: 'A–Z Classic' },
                  ] as const
                ).map((pk) => (
                  <button
                    key={pk.id}
                    type="button"
                    onClick={() => {
                      setPackFilter(pk.id);
                      setDictPage(0);
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      packFilter === pk.id
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {pk.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1">
              {letters.map((ltr) => (
                <button
                  key={ltr}
                  type="button"
                  onClick={() => {
                    setLetterFilter(ltr);
                    setDictPage(0);
                  }}
                  className={`px-2.5 py-1 text-xs font-semibold rounded cursor-pointer transition-colors ${
                    letterFilter === ltr
                      ? 'bg-[#0284C7] text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {ltr}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span>
                {filteredDictionary.length === 0
                  ? '0 lafz mile'
                  : `Showing ${safeDictPage * PAGE_SIZE + 1}–${Math.min(
                      (safeDictPage + 1) * PAGE_SIZE,
                      filteredDictionary.length
                    )} of ${filteredDictionary.length.toLocaleString()} words`}
              </span>
              {totalDictPages > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safeDictPage === 0}
                    onClick={() => setDictPage((p) => Math.max(0, p - 1))}
                    className="px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-200 font-medium cursor-pointer"
                  >
                    ← Prev
                  </button>
                  <span>
                    Page {safeDictPage + 1} / {totalDictPages}
                  </span>
                  <button
                    type="button"
                    disabled={safeDictPage >= totalDictPages - 1}
                    onClick={() => setDictPage((p) => Math.min(totalDictPages - 1, p + 1))}
                    className="px-2.5 py-1 rounded border border-slate-200 dark:border-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-200 font-medium cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pagedDictionary.map((entry) => {
              const isSaved = progress.savedWords.some(
                (w) => w.toLowerCase() === entry.word.toLowerCase()
              );
              return (
                <article
                  key={entry.word}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                          {entry.word}
                        </h3>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {entry.pos} · <span className="font-formula text-[#0284C7] dark:text-[#38BDF8]">{entry.spokenAs}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => speakEnglish(entry.word, progress.speechRate)}
                          aria-label={`Pronounce ${entry.word}`}
                          className="p-2 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-[#0284C7] hover:text-white text-slate-700 dark:text-slate-200 cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSaveWord(entry.word)}
                          aria-label={isSaved ? 'Unsave word' : 'Save word'}
                          className="p-2 rounded-md border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                        >
                          {isSaved ? (
                            <BookmarkCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Bookmark className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {progress.showRoman && (
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {entry.romanMeaning}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-start justify-between gap-2">
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      <div>{entry.example}</div>
                      {progress.showRoman && (
                        <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                          {entry.exampleRoman}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(entry.example, progress.speechRate)}
                      aria-label="Hear example sentence"
                      className="p-1.5 rounded text-[#0284C7] hover:bg-sky-50 dark:hover:bg-sky-950/40 cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {totalDictPages > 1 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              <button
                type="button"
                disabled={safeDictPage === 0}
                onClick={() => {
                  setDictPage((p) => Math.max(0, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 font-semibold cursor-pointer"
              >
                ← Previous Page
              </button>
              <span>
                Page {safeDictPage + 1} of {totalDictPages}
              </span>
              <button
                type="button"
                disabled={safeDictPage >= totalDictPages - 1}
                onClick={() => {
                  setDictPage((p) => Math.min(totalDictPages - 1, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 font-semibold cursor-pointer"
              >
                Next Page →
              </button>
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 2: INTERACTIVE FLASHCARDS */}
      {subTab === 'flashcards' && (
        <div className="max-w-2xl mx-auto space-y-6">
          {activeFlashInfo ? (
            <>
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                <span>
                  Card {(cardIdx % flashcardWords.length) + 1} of {flashcardWords.length}
                </span>
                <span>
                  {progress.masteredWords.length} Mastered
                </span>
              </div>

              <div
                onClick={() => setFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFlipped((f) => !f);
                  }
                }}
                className="min-h-[280px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 flex flex-col items-center justify-center text-center space-y-4 cursor-pointer hover:border-[#0284C7] transition-colors"
              >
                {!flipped ? (
                  <>
                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {activeFlashInfo.pos} · Tap card to flip
                    </div>
                    <div className="font-display text-4xl font-bold text-slate-900 dark:text-white">
                      {activeFlashInfo.word}
                    </div>
                    <div className="font-formula text-sm text-[#0284C7] dark:text-[#38BDF8]">
                      {activeFlashInfo.spokenAs}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      Roman Urdu Matlab
                    </div>
                    <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                      {activeFlashInfo.romanMeaning}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-300 max-w-md">
                      &quot;{activeFlashInfo.example}&quot;
                    </div>
                    {activeFlashInfo.exampleRoman && (
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {activeFlashInfo.exampleRoman}
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFlipped(false);
                      setCardIdx((i) => (i - 1 + flashcardWords.length) % flashcardWords.length);
                    }}
                    className="min-h-[42px] px-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFlipped(false);
                      setCardIdx((i) => (i + 1) % flashcardWords.length);
                    }}
                    className="min-h-[42px] px-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakEnglish(activeFlashInfo.word, progress.speechRate)}
                    className="min-h-[42px] px-4 inline-flex items-center gap-1.5 rounded-lg bg-[#0284C7] text-white text-sm font-semibold cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Listen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFlipped((f) => !f)}
                    className="min-h-[42px] px-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium cursor-pointer"
                  >
                    <RotateCw className="w-4 h-4" />
                    <span>Flip</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onToggleMasteredWord(activeFlashInfo.word);
                      setFlipped(false);
                      setCardIdx((i) => (i + 1) % flashcardWords.length);
                    }}
                    className={`min-h-[42px] px-4 inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold cursor-pointer ${
                      progress.masteredWords.includes(activeFlashInfo.word)
                        ? 'bg-emerald-600 text-white'
                        : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {progress.masteredWords.includes(activeFlashInfo.word)
                        ? 'Mastered'
                        : 'Got It (+10 XP)'}
                    </span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="p-8 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-600 dark:text-slate-300">
              Dictionary ya Lessons se lafz save karein taake yahan flashcards ban sakein.
            </div>
          )}
        </div>
      )}

      {/* SUBTAB 3: WORD FAMILIES */}
      {subTab === 'families' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WORD_FAMILIES.map((fam) => (
            <div
              key={fam.root}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4"
            >
              <div>
                <div className="text-xs font-medium text-[#0284C7] dark:text-[#38BDF8]">
                  Root Word Family
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {fam.root} — {fam.rootMeaning}
                </h3>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg">
                {fam.members.map((m) => (
                  <div key={m.word} className="p-3.5 flex items-start justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {m.word}{' '}
                        <span className="text-xs font-normal text-slate-500">· {m.partOfSpeech}</span>
                      </div>
                      {progress.showRoman && (
                        <div className="text-xs font-medium text-[#0284C7] dark:text-[#38BDF8]">
                          {m.meaningRoman}
                        </div>
                      )}
                      <div className="text-xs text-slate-600 dark:text-slate-300">
                        {m.example}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(m.example, progress.speechRate)}
                      className="p-2 rounded bg-slate-100 dark:bg-slate-800 hover:bg-[#0284C7] hover:text-white cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBTAB 4: RAPID-FIRE QUIZ */}
      {subTab === 'quiz' && (
        <div className="space-y-5 max-w-4xl mx-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-900 dark:text-white tabular-nums">
              Answered: {Object.keys(quizAnswers).length} / {combinedQuiz.length}
            </div>
            <button
              type="button"
              onClick={() => setQuizAnswers({})}
              className="px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Reset Quiz
            </button>
          </div>

          <div className="space-y-4">
            {combinedQuiz.map((q) => {
              const chosen = quizAnswers[q.id];
              const answered = chosen !== undefined;
              return (
                <div
                  key={q.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3"
                >
                  <div className="text-base font-bold text-slate-900 dark:text-white">
                    {q.prompt}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {q.options.map((opt, idx) => {
                      const isCorrect = idx === q.correctIndex;
                      const isSelected = chosen === idx;
                      let style =
                        'border-slate-200 dark:border-slate-700 hover:border-[#0284C7]';
                      if (answered) {
                        if (isCorrect) {
                          style =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                        } else if (isSelected) {
                          style =
                            'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                        }
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            const next = { ...quizAnswers, [q.id]: idx };
                            setQuizAnswers(next);
                            speakEnglish(opt, progress.speechRate);
                            const correctCount = combinedQuiz.filter(
                              (item) => next[item.id] === item.correctIndex
                            ).length;
                            onQuizScore(Math.round((correctCount / combinedQuiz.length) * 100));
                          }}
                          className={`text-left p-3.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${style}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {/* SUBTAB 5: REAL BOOK TEST */}
      {subTab === 'exam' && (
        <RealBookExamPanel
          speechRate={progress.speechRate}
          onExamComplete={onQuizScore}
        />
      )}
    </div>
  );
};
