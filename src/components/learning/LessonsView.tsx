import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Search,
  Volume2,
} from 'lucide-react';
import { BOOK_PAGES } from '../../data/bookPages';
import { analyzeWordSilentLetters } from '../../lib/silentLetters';
import { speakEnglish } from '../../lib/speechEngine';
import type { BookPageData } from '../../types/book';
import type { LearnerProgress } from '../../types/learning';
import { SilentText } from '../book/SilentText';
import { RealBookExamPanel } from './RealBookExamPanel';

interface LessonsViewProps {
  progress: LearnerProgress;
  activePageNumber: number;
  onSelectPage: (pageNumber: number) => void;
  onToggleCompletePage: (pageNumber: number) => void;
  onToggleBookmarkPage: (pageNumber: number) => void;
  onInspectWord: (word: string) => void;
  onToggleSaveWord: (word: string) => void;
  onQuizScore: (pct: number) => void;
}

const EXCLUDED_KINDS = new Set(['cover', 'toc', 'notebook-back', 'study-plan']);

export const LessonsView: React.FC<LessonsViewProps> = ({
  progress,
  activePageNumber,
  onSelectPage,
  onToggleCompletePage,
  onToggleBookmarkPage,
  onInspectWord,
  onToggleSaveWord,
  onQuizScore,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [partFilter, setPartFilter] = useState('All');
  const [scannerInput, setScannerInput] = useState('Knowledge, Wednesday, Knife, Honest, Psychology, Wrist');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [roleplayStepMap, setRoleplayStepMap] = useState<Record<string, number>>({});
  const [roleplayChoiceMap, setRoleplayChoiceMap] = useState<Record<string, number>>({});

  const lessonPages = useMemo(
    () => BOOK_PAGES.filter((p) => !EXCLUDED_KINDS.has(p.kind)),
    []
  );

  const partOptions = useMemo(() => {
    const seen = new Set<string>();
    for (const p of lessonPages) {
      seen.add(p.partName);
    }
    return ['All', ...Array.from(seen)];
  }, [lessonPages]);

  const filteredPages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return lessonPages.filter((p) => {
      if (partFilter !== 'All' && p.partName !== partFilter) return false;
      if (!q) return true;
      return (
        p.chapterTitle.toLowerCase().includes(q) ||
        p.chapterRomanTitle.toLowerCase().includes(q) ||
        p.partName.toLowerCase().includes(q) ||
        (p.introRoman || '').toLowerCase().includes(q) ||
        Boolean(
          p.dictionaryEntries?.some(
            (d) =>
              d.word.toLowerCase().includes(q) ||
              d.romanMeaning.toLowerCase().includes(q)
          )
        )
      );
    });
  }, [lessonPages, partFilter, searchQuery]);

  const activePage: BookPageData = useMemo(() => {
    return (
      lessonPages.find((p) => p.pageNumber === activePageNumber) ||
      filteredPages[0] ||
      lessonPages[0]
    );
  }, [lessonPages, filteredPages, activePageNumber]);

  const currentIdx = lessonPages.findIndex((p) => p.pageNumber === activePage.pageNumber);
  const prevPage = currentIdx > 0 ? lessonPages[currentIdx - 1] : null;
  const nextPage =
    currentIdx >= 0 && currentIdx < lessonPages.length - 1
      ? lessonPages[currentIdx + 1]
      : null;

  const isCompleted = progress.completedLessonPages.includes(activePage.pageNumber);
  const isBookmarked = progress.bookmarkedPages.includes(activePage.pageNumber);

  const scannerTokens = useMemo(() => {
    return scannerInput
      .split(/[\s,.;:!?]+/)
      .map((w) => w.trim())
      .filter((w) => w.length > 0)
      .slice(0, 40)
      .map((w) => analyzeWordSilentLetters(w));
  }, [scannerInput]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone: Curriculum Sidebar */}
        <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden lg:sticky lg:top-20">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Course Lessons ({filteredPages.length})
              </h2>
              <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400 tabular-nums">
                {progress.completedLessonPages.length} Done
              </span>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Sabak dhoondein (Phonics, Tenses, Doctor...)"
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
              />
            </div>

            <select
              aria-label="Filter course module"
              value={partFilter}
              onChange={(e) => setPartFilter(e.target.value)}
              className="w-full px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
            >
              {partOptions.map((part) => (
                <option key={part} value={part}>
                  {part === 'All' ? 'All Modules (Complete Course)' : part}
                </option>
              ))}
            </select>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800 max-h-[540px] overflow-y-auto studio-scroll">
            {filteredPages.map((p, idx) => {
              const active = p.pageNumber === activePage.pageNumber;
              const done = progress.completedLessonPages.includes(p.pageNumber);
              return (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => {
                    onSelectPage(p.pageNumber);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full text-left px-4 py-3 transition-colors cursor-pointer ${
                    active
                      ? 'bg-sky-50 dark:bg-sky-950/40'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    <span className="truncate">{p.partName}</span>
                    {done && (
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold shrink-0 ml-2">
                        ✓ Done
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5 line-clamp-1">
                    {String(idx + 1).padStart(2, '0')}. {p.chapterTitle}
                  </div>
                  {progress.showRoman && (
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {p.chapterRomanTitle}
                    </div>
                  )}
                </button>
              );
            })}
            {filteredPages.length === 0 && (
              <div className="p-6 text-center text-xs text-slate-500 dark:text-slate-400">
                Koi sabak nahi mila. Doosra lafz search karein.
              </div>
            )}
          </div>
        </aside>

        {/* Right Zone: Active Interactive Lesson Stage */}
        <section className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 space-y-8">
          {/* Lesson Header */}
          <header className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {activePage.partName} · Lesson {activePage.pageNumber}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleBookmarkPage(activePage.pageNumber)}
                  className="min-h-[36px] px-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  {isBookmarked ? (
                    <BookmarkCheck className="w-4 h-4 text-[#0284C7]" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                  <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleCompletePage(activePage.pageNumber)}
                  className={`min-h-[36px] px-3.5 inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#0284C7] hover:bg-[#0369A1] text-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isCompleted ? 'Completed' : 'Mark Complete (+20 XP)'}</span>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white text-balance">
                {activePage.chapterTitle}
              </h1>
              {progress.showRoman && (
                <p className="text-base font-medium text-[#0284C7] dark:text-[#38BDF8]">
                  {activePage.chapterRomanTitle}
                </p>
              )}
              {activePage.introRoman && progress.showRoman && (
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activePage.introRoman}
                </p>
              )}
            </div>
          </header>

          {/* 1. Silent Rules & Phonics */}
          {activePage.silentRules && activePage.silentRules.length > 0 && (
            <div className="space-y-6">
              {activePage.silentRules.map((rule, rIdx) => (
                <div
                  key={rIdx}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-4"
                >
                  <div className="space-y-1">
                    <div className="font-formula text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                      {rule.letter}
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {rule.ruleTitle}
                    </h3>
                    {progress.showRoman && (
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {rule.romanExplanation}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {rule.examples.map((ex, eIdx) => (
                      <div
                        key={eIdx}
                        className="p-4 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-base font-bold text-slate-900 dark:text-white">
                              <SilentText
                                text={ex.word}
                                highlightSilent={progress.highlightSilent}
                                onInspectWord={onInspectWord}
                              />
                            </div>
                            <div className="font-formula text-xs text-[#0284C7] dark:text-[#38BDF8]">
                              {ex.spokenAs}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakEnglish(ex.sampleSentence, progress.speechRate)}
                            aria-label={`Hear ${ex.word}`}
                            className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-md bg-[#0284C7] hover:bg-[#0369A1] text-white cursor-pointer shrink-0"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                        {progress.showRoman && (
                          <div className="text-xs font-medium text-slate-700 dark:text-slate-200">
                            Matlab: {ex.romanMeaning}
                          </div>
                        )}
                        <div className="text-xs text-slate-600 dark:text-slate-300 pt-1 border-t border-slate-100 dark:border-slate-800">
                          <SilentText
                            text={ex.sampleSentence}
                            highlightSilent={progress.highlightSilent}
                            onInspectWord={onInspectWord}
                          />
                          {progress.showRoman && (
                            <div className="text-slate-500 dark:text-slate-400 mt-0.5">
                              {ex.sampleRoman}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 2. Grammar Points & Sentence Lessons */}
          {activePage.grammarPoints && activePage.grammarPoints.length > 0 && (
            <div className="space-y-8">
              {activePage.grammarPoints.map((gp, gIdx) => (
                <div key={gIdx} className="space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {gp.title}
                    </h3>
                    {progress.showRoman && (
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {gp.romanExplanation}
                      </p>
                    )}
                    <div className="font-formula text-xs px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 w-fit">
                      Formula: {gp.formula}
                    </div>
                  </div>

                  <div className="space-y-3">
                    {gp.examples.map((ex) => (
                      <div
                        key={ex.id}
                        className="p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1 min-w-0">
                            <div className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-snug">
                              <SilentText
                                text={ex.english}
                                highlightSilent={progress.highlightSilent}
                                onInspectWord={onInspectWord}
                              />
                            </div>
                            {progress.showRoman && (
                              <p className="text-sm text-slate-600 dark:text-slate-300">
                                {ex.romanUrdu}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => speakEnglish(ex.english, progress.speechRate)}
                            aria-label="Hear sentence"
                            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white cursor-pointer shrink-0"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>

                        {progress.showRoman && (
                          <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1 pt-2 border-t border-slate-200/70 dark:border-slate-700/70">
                            <div className="font-formula text-[#0284C7] dark:text-[#38BDF8]">
                              {ex.formula}
                            </div>
                            <p>{ex.howBuilt}</p>
                            {ex.wordMeanings.length > 0 && (
                              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                                {ex.wordMeanings.map((wm, wIdx) => (
                                  <button
                                    key={wIdx}
                                    type="button"
                                    onClick={() => onInspectWord(wm.word)}
                                    className="text-left hover:underline cursor-pointer"
                                  >
                                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                                      {wm.word}
                                    </span>{' '}
                                    = {wm.meaning}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 3. Tenses Cards */}
          {activePage.tenseCards && activePage.tenseCards.length > 0 && (
            <div className="space-y-5">
              {activePage.tenseCards.map((tc, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {tc.name}
                    </h3>
                    <span className="font-formula text-xs text-[#0284C7] dark:text-[#38BDF8]">
                      {tc.formula}
                    </span>
                  </div>
                  {progress.showRoman && (
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Pehchan: {tc.romanIdentity} · Kab bolein: {tc.whenToUse}
                    </p>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      { label: 'Positive', data: tc.positive },
                      { label: 'Negative', data: tc.negative },
                      { label: 'Question', data: tc.question },
                    ].map((block) => (
                      <div
                        key={block.label}
                        className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            {block.label}
                          </span>
                          <button
                            type="button"
                            onClick={() => speakEnglish(block.data.english, progress.speechRate)}
                            aria-label={`Hear ${block.label}`}
                            className="p-1.5 rounded bg-[#0284C7] text-white cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                          {block.data.english}
                        </div>
                        {progress.showRoman && (
                          <div className="text-xs text-slate-600 dark:text-slate-300">
                            {block.data.romanUrdu}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 4. Q&A Pairs */}
          {activePage.qaPairs && activePage.qaPairs.length > 0 && (
            <div className="space-y-5">
              {activePage.qaPairs.map((qa) => (
                <div
                  key={qa.id}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {qa.situation}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                        <SilentText
                          text={qa.questionEnglish}
                          highlightSilent={progress.highlightSilent}
                          onInspectWord={onInspectWord}
                        />
                      </h3>
                      {progress.showRoman && (
                        <p className="text-sm text-slate-600 dark:text-slate-300">
                          {qa.questionRoman}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(qa.questionEnglish, progress.speechRate)}
                      className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg bg-[#0284C7] text-white cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {qa.replies.map((rep, rIdx) => (
                      <div
                        key={rIdx}
                        className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700 space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                            {rep.tone} Reply
                          </span>
                          <button
                            type="button"
                            onClick={() => speakEnglish(rep.english, progress.speechRate)}
                            className="p-1.5 rounded bg-slate-200 dark:bg-slate-700 hover:bg-[#0284C7] hover:text-white text-slate-700 dark:text-slate-200 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-white">
                          {rep.english}
                        </div>
                        {progress.showRoman && (
                          <div className="text-xs text-slate-600 dark:text-slate-300">
                            {rep.romanUrdu}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 5. Friend Chat & Slang */}
          {activePage.chatSections && activePage.chatSections.length > 0 && (
            <div className="space-y-6">
              {activePage.chatSections.map((sec, sIdx) => (
                <div
                  key={sIdx}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4"
                >
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {sec.title}
                    </h3>
                    {progress.showRoman && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {sec.romanSubtitle}
                      </p>
                    )}
                  </div>
                  <div className="space-y-3">
                    {sec.messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`p-4 rounded-xl border flex items-start justify-between gap-3 ${
                          msg.sender === 'me'
                            ? 'bg-sky-50/70 dark:bg-sky-950/30 border-sky-200 dark:border-sky-900 ml-4 sm:ml-10'
                            : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 mr-4 sm:mr-10'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {msg.senderName} · {msg.time}
                          </div>
                          <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                            <SilentText
                              text={msg.english}
                              highlightSilent={progress.highlightSilent}
                              onInspectWord={onInspectWord}
                            />
                          </div>
                          {progress.showRoman && (
                            <div className="text-xs text-slate-600 dark:text-slate-300">
                              {msg.romanUrdu}
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglish(msg.english, progress.speechRate)}
                          className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-md bg-[#0284C7] text-white cursor-pointer shrink-0"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activePage.slangList && activePage.slangList.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activePage.slangList.map((sl, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-display text-lg font-bold text-[#0284C7] dark:text-[#38BDF8]">
                        {sl.short}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 ml-2">
                        ({sl.fullForm})
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(sl.example, progress.speechRate)}
                      className="p-2 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-[#0284C7] hover:text-white cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  {progress.showRoman && (
                    <div className="text-xs font-medium text-slate-700 dark:text-slate-200">
                      {sl.romanMeaning}
                    </div>
                  )}
                  <div className="text-sm text-slate-900 dark:text-white pt-1 border-t border-slate-100 dark:border-slate-800">
                    {sl.example}
                    {progress.showRoman && (
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {sl.exampleRoman}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 6. Conversation Dialogues */}
          {activePage.conversationLines && activePage.conversationLines.length > 0 && (
            <div className="space-y-4">
              {activePage.conversationScene && (
                <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-600 dark:text-slate-300">
                  Scene: {activePage.conversationScene}
                </div>
              )}
              <div className="space-y-3">
                {activePage.conversationLines.map((line, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                        {line.speaker}
                      </div>
                      <div className="text-base font-semibold text-slate-900 dark:text-white">
                        <SilentText
                          text={line.english}
                          highlightSilent={progress.highlightSilent}
                          onInspectWord={onInspectWord}
                        />
                      </div>
                      {progress.showRoman && (
                        <>
                          <div className="text-sm text-slate-600 dark:text-slate-300">
                            {line.romanUrdu}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {line.howBuilt}
                          </div>
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(line.english, progress.speechRate)}
                      className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg bg-[#0284C7] text-white cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. Reading Story */}
          {activePage.storyParagraphs && activePage.storyParagraphs.length > 0 && (
            <div className="space-y-4">
              {activePage.storyParagraphs.map((para) => (
                <div
                  key={para.id}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-base leading-relaxed text-slate-900 dark:text-white font-medium">
                      <SilentText
                        text={para.english}
                        highlightSilent={progress.highlightSilent}
                        onInspectWord={onInspectWord}
                      />
                    </p>
                    <button
                      type="button"
                      onClick={() => speakEnglish(para.english, progress.speechRate)}
                      className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg bg-[#0284C7] text-white cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  {progress.showRoman && (
                    <div className="text-sm text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">
                      {para.romanUrdu}
                      <div className="text-xs text-[#0284C7] dark:text-[#38BDF8] mt-1">
                        Tip: {para.grammarTip}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* 8. Novel Real Book Story */}
          {activePage.novelStory && (
            <div className="space-y-5">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {activePage.novelStory.category} · {activePage.novelStory.readingMinutes} min read
              </div>
              {activePage.novelStory.paragraphs.map((group, pIdx) => (
                <div
                  key={pIdx}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                      Paragraph {pIdx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(
                          group.map((l) => l.english).join(' '),
                          progress.speechRate
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0284C7] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Listen Paragraph</span>
                    </button>
                  </div>
                  {group.map((line, lIdx) => (
                    <div key={lIdx} className="space-y-0.5">
                      <div className="text-base text-slate-900 dark:text-white leading-relaxed">
                        <SilentText
                          text={line.english}
                          highlightSilent={progress.highlightSilent}
                          onInspectWord={onInspectWord}
                        />
                      </div>
                      {progress.showRoman && (
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {line.romanUrdu}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
              {progress.showRoman && (
                <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-sm text-emerald-900 dark:text-emerald-200">
                  <strong>Moral:</strong> {activePage.novelStory.moralRoman}
                </div>
              )}
            </div>
          )}

          {/* 9. Silent Letter Scanner Lab */}
          {activePage.kind === 'silent-scanner' && (
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Koi bhi English lafz ya jumla type karein — Silent Letters turant pakdein:
                </label>
                <textarea
                  rows={3}
                  value={scannerInput}
                  onChange={(e) => setScannerInput(e.target.value)}
                  className="w-full p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {scannerTokens.map((tok, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-base font-bold text-slate-900 dark:text-white">
                        <SilentText text={tok.cleanWord} highlightSilent />
                      </div>
                      <div className="font-formula text-xs text-[#0284C7] dark:text-[#38BDF8]">
                        Bolne ka tareeqa: {tok.spokenGuide}
                      </div>
                      {tok.hasSilent && (
                        <div className="text-xs text-amber-700 dark:text-amber-400">
                          Silent ({tok.silentLettersLabel}): {tok.explanationRoman}
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(tok.cleanWord, progress.speechRate)}
                      className="p-2 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-[#0284C7] hover:text-white cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 10. Sentence Directory / Encyclopedia */}
          {activePage.sentenceGroups && activePage.sentenceGroups.length > 0 && (
            <div className="space-y-6">
              {activePage.sentenceGroups.map((grp, gIdx) => (
                <div key={gIdx} className="space-y-3">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {grp.category} {progress.showRoman ? `— ${grp.romanCategory}` : ''}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {grp.items.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="text-sm font-semibold text-slate-900 dark:text-white">
                            <SilentText
                              text={item.english}
                              highlightSilent={progress.highlightSilent}
                              onInspectWord={onInspectWord}
                            />
                          </div>
                          {progress.showRoman && (
                            <div className="text-xs text-slate-600 dark:text-slate-300">
                              {item.romanUrdu}
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglish(item.english, progress.speechRate)}
                          className="p-2 rounded-md bg-[#0284C7] text-white cursor-pointer shrink-0"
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

          {/* 11. Roleplay Scenarios */}
          {activePage.roleplayScenarios && activePage.roleplayScenarios.length > 0 && (
            <div className="space-y-6">
              {activePage.roleplayScenarios.map((sc) => {
                const stepIdx = roleplayStepMap[sc.id] ?? 0;
                const step = sc.steps[stepIdx] || sc.steps[0];
                const chosenIdx = roleplayChoiceMap[`${sc.id}-${stepIdx}`];
                return (
                  <div
                    key={sc.id}
                    className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                          {sc.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {sc.situationRoman}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                        Step {stepIdx + 1} / {sc.steps.length}
                      </span>
                    </div>

                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                          {sc.partnerName}
                        </div>
                        <div className="text-base font-semibold text-slate-900 dark:text-white mt-0.5">
                          {step.partnerLine}
                        </div>
                        {progress.showRoman && (
                          <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                            {step.partnerRoman}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(step.partnerLine, progress.speechRate)}
                        className="p-2 rounded-md bg-[#0284C7] text-white cursor-pointer shrink-0"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {step.options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => {
                            setRoleplayChoiceMap((prev) => ({
                              ...prev,
                              [`${sc.id}-${stepIdx}`]: oIdx,
                            }));
                            speakEnglish(opt.english, progress.speechRate);
                          }}
                          className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                            chosenIdx === oIdx
                              ? 'border-[#0284C7] bg-sky-50 dark:bg-sky-950/30'
                              : 'border-slate-200 dark:border-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <div className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                            {opt.tone}
                          </div>
                          <div className="text-sm font-semibold text-slate-900 dark:text-white">
                            {opt.english}
                          </div>
                          {progress.showRoman && (
                            <div className="text-xs text-slate-600 dark:text-slate-300">
                              {opt.romanUrdu} · Tip: {opt.tipRoman}
                            </div>
                          )}
                        </button>
                      ))}
                    </div>

                    <div className="flex justify-end gap-2">
                      {stepIdx < sc.steps.length - 1 ? (
                        <button
                          type="button"
                          onClick={() =>
                            setRoleplayStepMap((prev) => ({ ...prev, [sc.id]: stepIdx + 1 }))
                          }
                          className="px-4 py-2 rounded-lg bg-[#0284C7] text-white text-xs font-semibold cursor-pointer"
                        >
                          Next Dialogue →
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setRoleplayStepMap((prev) => ({ ...prev, [sc.id]: 0 }))
                          }
                          className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          Replay Dialogue
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 12. Dictionary Entries & Vocab Bank */}
          {activePage.dictionaryEntries && activePage.dictionaryEntries.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activePage.dictionaryEntries.map((entry) => {
                const isSaved = progress.savedWords.some(
                  (w) => w.toLowerCase() === entry.word.toLowerCase()
                );
                return (
                  <div
                    key={entry.word}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-base font-bold text-slate-900 dark:text-white">
                          {entry.word}{' '}
                          <span className="text-xs font-normal text-slate-500">· {entry.pos}</span>
                        </div>
                        <div className="font-formula text-xs text-[#0284C7] dark:text-[#38BDF8]">
                          {entry.spokenAs}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => speakEnglish(entry.word, progress.speechRate)}
                          className="p-1.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-[#0284C7] hover:text-white cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSaveWord(entry.word)}
                          className="p-1.5 rounded border border-slate-200 dark:border-slate-700 cursor-pointer"
                        >
                          {isSaved ? (
                            <BookmarkCheck className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Bookmark className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                    {progress.showRoman && (
                      <div className="text-xs text-slate-700 dark:text-slate-200 font-medium">
                        {entry.romanMeaning}
                      </div>
                    )}
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {entry.example}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activePage.vocabRows && activePage.vocabRows.length > 0 && (
            <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="p-3 font-semibold">V1 (Base)</th>
                    <th className="p-3 font-semibold">V2 (Past)</th>
                    <th className="p-3 font-semibold">V3 (Participle)</th>
                    <th className="p-3 font-semibold">Roman Urdu</th>
                    <th className="p-3 font-semibold text-right">Listen</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {activePage.vocabRows.map((row, idx) => (
                    <tr key={idx}>
                      <td className="p-3 font-semibold text-slate-900 dark:text-white">{row.base}</td>
                      <td className="p-3 text-slate-700 dark:text-slate-300">{row.past}</td>
                      <td className="p-3 text-slate-700 dark:text-slate-300">{row.participle}</td>
                      <td className="p-3 text-slate-600 dark:text-slate-300">{row.romanMeaning}</td>
                      <td className="p-3 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            speakEnglish(`${row.base}, ${row.past}, ${row.participle}`, progress.speechRate)
                          }
                          className="p-1.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-[#0284C7] hover:text-white cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* 13. Doctors / Vegetables / Body Parts Guides */}
          {activePage.doctorSpecialists && activePage.doctorSpecialists.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activePage.doctorSpecialists.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{doc.organTag}</div>
                      <div className="text-base font-bold text-slate-900 dark:text-white">
                        {doc.title}
                      </div>
                      <div className="font-formula text-xs text-[#0284C7] dark:text-[#38BDF8]">
                        {doc.spokenAs}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(doc.sampleSentence, progress.speechRate)}
                      className="p-2 rounded-md bg-[#0284C7] text-white cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  {progress.showRoman && (
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {doc.treatsRoman} · {doc.whenToVisitRoman}
                    </p>
                  )}
                  <div className="text-xs text-slate-800 dark:text-slate-200 pt-1 border-t border-slate-100 dark:border-slate-800">
                    {doc.sampleSentence}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activePage.vegetablesList && activePage.vegetablesList.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {activePage.vegetablesList.map((veg) => (
                <div
                  key={veg.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-slate-900 dark:text-white">
                      {veg.english}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish(veg.sampleSentence, progress.speechRate)}
                      className="p-1.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-[#0284C7] hover:text-white cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="font-formula text-xs text-[#0284C7] dark:text-[#38BDF8]">
                    {veg.spokenAs}
                  </div>
                  {progress.showRoman && (
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      {veg.romanUrdu}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activePage.bodyPartsList && activePage.bodyPartsList.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {activePage.bodyPartsList.map((bp) => (
                <div
                  key={bp.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-bold text-slate-900 dark:text-white">
                      {bp.english}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish(bp.sampleSentence, progress.speechRate)}
                      className="p-1.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-[#0284C7] hover:text-white cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="font-formula text-xs text-[#0284C7] dark:text-[#38BDF8]">
                    {bp.spokenAs}
                  </div>
                  {progress.showRoman && (
                    <div className="text-xs text-slate-600 dark:text-slate-300">
                      {bp.romanUrdu}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* 14. Pronunciation Master */}
          {activePage.pronunciationMaster && (
            <div className="space-y-6">
              {activePage.pronunciationMaster.sections.map((sec) => (
                <div key={sec.id} className="space-y-3">
                  <div className="space-y-1">
                    <div className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                      {sec.levelTag} · {sec.tabLabel}
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      {sec.title}
                    </h3>
                    {progress.showRoman && (
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {sec.romanExplanation}
                      </p>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {sec.cards.map((card, cIdx) => (
                      <div
                        key={cIdx}
                        className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-base font-bold text-slate-900 dark:text-white">
                            {card.word}
                          </span>
                          <button
                            type="button"
                            onClick={() => speakEnglish(card.sampleSentence, progress.speechRate)}
                            className="p-1.5 rounded bg-[#0284C7] text-white cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="font-formula text-xs text-[#0284C7] dark:text-[#38BDF8]">
                          {card.spokenAs} · {card.ruleBadge}
                        </div>
                        {progress.showRoman && (
                          <div className="text-xs text-slate-600 dark:text-slate-300">
                            {card.romanMeaning} — {card.whyRoman}
                          </div>
                        )}
                        <div className="text-xs text-slate-800 dark:text-slate-200 pt-1 border-t border-slate-100 dark:border-slate-800">
                          {card.sampleSentence}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 15. Funny Posters & Tongue Twisters */}
          {activePage.funnyGallery && (
            <div className="space-y-6">
              {activePage.funnyGallery.funnyCards && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activePage.funnyGallery.funnyCards.map((fc) => (
                    <div
                      key={fc.id}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2"
                    >
                      <div className="text-xs text-slate-500 dark:text-slate-400">{fc.tag}</div>
                      <div className="text-xs text-rose-700 dark:text-rose-400 line-through">
                        Galat Literal: {fc.wrongLiteral}
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                          Sahih: {fc.realEnglish}
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglish(fc.realEnglish, progress.speechRate)}
                          className="p-1.5 rounded bg-[#0284C7] text-white cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      {progress.showRoman && (
                        <div className="text-xs text-slate-600 dark:text-slate-300">
                          {fc.romanMeaning} · {fc.whyTipRoman}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
              {activePage.funnyGallery.tongueTwisters && (
                <div className="space-y-2.5">
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Tongue Twisters (Zabaan Saaf Karne Ke Liye)
                  </h3>
                  {activePage.funnyGallery.tongueTwisters.map((tt) => (
                    <div
                      key={tt.id}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="text-xs text-slate-500 dark:text-slate-400">{tt.level}</div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          {tt.english}
                        </div>
                        {progress.showRoman && (
                          <div className="text-xs text-slate-600 dark:text-slate-300">
                            {tt.romanMeaning} — {tt.tipRoman}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => speakEnglish(tt.english, progress.speechRate)}
                        className="p-2 rounded-md bg-[#0284C7] text-white cursor-pointer shrink-0"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 16. Real Book Exam OR Static Master Quiz Questions */}
          {activePage.isRealExam && (
            <RealBookExamPanel
              speechRate={progress.speechRate}
              onExamComplete={onQuizScore}
            />
          )}

          {!activePage.isRealExam && activePage.quizQuestions && activePage.quizQuestions.length > 0 && (
            <div className="space-y-4">
              {activePage.quizQuestions.map((q) => {
                const chosen = quizAnswers[q.id];
                const answered = chosen !== undefined;
                return (
                  <div
                    key={q.id}
                    className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3"
                  >
                    <div className="text-xs text-slate-500 dark:text-slate-400">{q.category}</div>
                    <div className="text-base font-bold text-slate-900 dark:text-white">
                      {q.promptEnglish}
                    </div>
                    {progress.showRoman && (
                      <div className="text-xs text-slate-600 dark:text-slate-300">
                        {q.promptRoman}
                      </div>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isCorrect = oIdx === q.correctIndex;
                        const isSelected = chosen === oIdx;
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
                            key={oIdx}
                            type="button"
                            onClick={() => {
                              const next = { ...quizAnswers, [q.id]: oIdx };
                              setQuizAnswers(next);
                              const total = activePage.quizQuestions?.length || 1;
                              const correctCount = (activePage.quizQuestions || []).filter(
                                (item) => next[item.id] === item.correctIndex
                              ).length;
                              onQuizScore(Math.round((correctCount / total) * 100));
                            }}
                            className={`text-left p-3 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${style}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {chosen === q.correctIndex ? '✓ Sahi! ' : '✗ Galat. '}
                        {q.explanationRoman}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Footer Navigation */}
          <footer className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={!prevPage}
              onClick={() => {
                if (prevPage) {
                  onSelectPage(prevPage.pageNumber);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="min-h-[42px] px-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Lesson</span>
            </button>

            <button
              type="button"
              disabled={!nextPage}
              onClick={() => {
                if (nextPage) {
                  if (!isCompleted) onToggleCompletePage(activePage.pageNumber);
                  onSelectPage(nextPage.pageNumber);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="min-h-[42px] px-5 inline-flex items-center gap-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
            >
              <span>Complete &amp; Next Lesson</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </footer>
        </section>
      </div>
    </div>
  );
};
