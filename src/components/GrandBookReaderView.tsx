import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  CheckCircle2,
  List,
  X,
  FileText,
  Search,
} from 'lucide-react';
import { BookCoverMiniature, BookEndColophon } from './BookLogoEmblem';
import type { BookEntry, LanguageMode } from '../types/library';

interface GrandBookReaderViewProps {
  books: BookEntry[];
  activeBookId: number;
  language: LanguageMode;
  fontSize: 'normal' | 'large';
  completedBooks: number[];
  bookmarkedBooks: number[];
  notes: Record<number, string>;
  onSelectBook: (bookId: number) => void;
  onToggleComplete: (bookId: number) => void;
  onToggleBookmark: (bookId: number) => void;
  onSaveNote: (bookId: number, note: string) => void;
  onOpenPdfAtBook: (bookId: number) => void;
}

export const GrandBookReaderView: React.FC<GrandBookReaderViewProps> = ({
  books,
  activeBookId,
  language,
  fontSize,
  completedBooks,
  bookmarkedBooks,
  notes,
  onSelectBook,
  onToggleComplete,
  onToggleBookmark,
  onSaveNote,
  onOpenPdfAtBook,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebarQuery, setSidebarQuery] = useState('');

  const book = books.find((b) => b.id === activeBookId) || books[0];
  const isCompleted = completedBooks.includes(book.id);
  const isBookmarked = bookmarkedBooks.includes(book.id);
  const showEn = language === 'both' || language === 'en';
  const showUr = language === 'both' || language === 'ur';

  const enTextClass =
    fontSize === 'large'
      ? 'text-[18px] leading-[1.85]'
      : 'text-[16px] leading-[1.78]';
  const urTextClass = fontSize === 'large' ? 'text-[19px]' : 'text-[17px]';

  const sidebarBooks = useMemo(() => {
    const q = sidebarQuery.trim().toLowerCase();
    if (!q) return books;
    return books.filter(
      (item) =>
        String(item.id).includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.titleUr.includes(q) ||
        item.authorEn.toLowerCase().includes(q)
    );
  }, [books, sidebarQuery]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT')) {
        return;
      }
      if (e.key === 'ArrowRight' && book.id < books.length) {
        onSelectBook(book.id + 1);
      } else if (e.key === 'ArrowLeft' && book.id > 1) {
        onSelectBook(book.id - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [book.id, books.length, onSelectBook]);

  const goPrev = () => {
    if (book.id > 1) {
      onSelectBook(book.id - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goNext = () => {
    if (book.id < books.length) {
      onSelectBook(book.id + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop 100-Book Index Sidebar with Search */}
        <aside className="hidden lg:flex lg:flex-col lg:col-span-3 sticky top-24 max-h-[calc(100vh-7.5rem)] bg-[#F3EFE6]/85 dark:bg-[#161C1E] border border-stone-200 dark:border-[#293337]">
          <div className="px-4 py-3 border-b border-stone-200 dark:border-[#293337] flex items-center justify-between">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#1C2B2D] dark:text-[#FCD34D]">
              Books (100)
            </span>
            <span className="text-xs text-stone-500 tabular-nums">
              {completedBooks.length}/100 Done
            </span>
          </div>

          <div className="p-2.5 border-b border-stone-200 dark:border-[#293337]">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={sidebarQuery}
                onChange={(e) => setSidebarQuery(e.target.value)}
                placeholder="Find book..."
                aria-label="Filter books in reader"
                className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-white dark:bg-[#111517] border border-stone-300 dark:border-[#344044] text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#1C2B2D]"
              />
            </div>
          </div>

          <div className="overflow-y-auto editorial-scroll divide-y divide-stone-200/70 dark:divide-[#242D30]">
            {sidebarBooks.map((item) => {
              const active = item.id === book.id;
              const itemDone = completedBooks.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectBook(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full text-left px-4 py-2.5 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1C2B2D] text-[#FAF7F0]'
                      : 'hover:bg-stone-200/50 dark:hover:bg-[#1E2629] text-stone-800 dark:text-stone-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold tabular-nums">
                    <span
                      className={
                        active
                          ? 'text-[#FCD34D]'
                          : 'text-[#9A3412] dark:text-[#E59866]'
                      }
                    >
                      Book {String(item.id).padStart(3, '0')}
                    </span>
                    {itemDone && <span>✓</span>}
                  </div>
                  <div className="text-xs font-medium truncate mt-0.5">
                    {language === 'ur' ? item.titleUr : item.titleEn}
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Mobile Chapter Drawer */}
        {drawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/50"
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />
            <div className="relative z-10 w-80 max-w-[85vw] bg-[#FBF9F5] dark:bg-[#111517] h-full flex flex-col border-r border-stone-300 dark:border-[#293337]">
              <div className="p-4 border-b border-stone-200 dark:border-[#293337] flex items-center justify-between">
                <span className="font-display text-sm font-bold text-[#1C2B2D] dark:text-[#FCD34D]">
                  All 100 Books
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 text-stone-600 dark:text-stone-300 cursor-pointer"
                  aria-label="Close books drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-3 border-b border-stone-200 dark:border-[#293337]">
                <input
                  type="text"
                  value={sidebarQuery}
                  onChange={(e) => setSidebarQuery(e.target.value)}
                  placeholder="Search 100 books..."
                  className="w-full px-3 py-2 text-xs bg-white dark:bg-[#161C1E] border border-stone-300 dark:border-[#344044] text-stone-900 dark:text-stone-100"
                />
              </div>
              <div className="overflow-y-auto editorial-scroll divide-y divide-stone-200 dark:divide-[#242D30] flex-1">
                {sidebarBooks.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectBook(item.id);
                      setDrawerOpen(false);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full text-left px-4 py-3 cursor-pointer ${
                      item.id === book.id
                        ? 'bg-[#1C2B2D] text-[#FAF7F0]'
                        : 'text-stone-800 dark:text-stone-200'
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#9A3412] dark:text-[#FCD34D] tabular-nums">
                      Book {String(item.id).padStart(3, '0')} · {item.authorEn}
                    </div>
                    <div className="text-sm font-medium mt-0.5">{item.titleEn}</div>
                    <div dir="rtl" className="font-urdu-body text-xs opacity-80 mt-0.5">
                      {item.titleUr}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Main Book Folio Page */}
        <article className="lg:col-span-9 bg-[#FFFDFA] dark:bg-[#161C1E] border border-stone-200 dark:border-[#293337] book-folio-shadow">
          {/* Running Book Header */}
          <div className="px-5 sm:px-10 py-3.5 border-b border-stone-200 dark:border-[#293337] flex flex-wrap items-center justify-between gap-3 bg-[#F3EFE6] dark:bg-[#1B2225]">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border border-stone-300 dark:border-[#344044] text-stone-700 dark:text-stone-200 cursor-pointer"
              >
                <List className="w-3.5 h-3.5" />
                <span>100 Books</span>
              </button>
              <span className="font-display text-xs tracking-[0.18em] uppercase text-stone-600 dark:text-stone-300 tabular-nums">
                Volume {String(book.id).padStart(3, '0')} of 100 · {book.category}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleBookmark(book.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isBookmarked
                    ? 'bg-[#9A3412] text-white border-[#9A3412]'
                    : 'border-stone-300 dark:border-[#344044] text-stone-700 dark:text-stone-200 hover:border-[#9A3412]'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                <span>{isBookmarked ? 'Saved' : 'Save'}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleComplete(book.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isCompleted
                    ? 'bg-[#1C2B2D] text-[#FCD34D] border-[#1C2B2D]'
                    : 'border-stone-300 dark:border-[#344044] text-stone-700 dark:text-stone-200 hover:border-[#1C2B2D]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isCompleted ? 'Completed' : 'Mark Done'}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenPdfAtBook(book.id)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-stone-300 dark:border-[#344044] text-stone-700 dark:text-stone-200 hover:border-[#1C2B2D] cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>PDF View</span>
              </button>
            </div>
          </div>

          {/* Book Content Body */}
          <div className="px-5 sm:px-12 py-8 sm:py-12 space-y-10">
            {/* Individual Book Cover & Title Header */}
            <header className="flex flex-col md:flex-row items-center md:items-start gap-7 border-b border-stone-200 dark:border-[#293337] pb-8">
              <BookCoverMiniature book={book} size="lg" />

              <div className="flex-1 text-center md:text-left space-y-3">
                <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#9A3412] dark:text-[#E59866] tabular-nums">
                  Book {String(book.id).padStart(3, '0')} · {book.authorEn} · {book.authorUr}
                </div>

                {showEn && (
                  <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#1C2B2D] dark:text-[#F4EFE6] leading-tight [text-wrap:balance]">
                    {book.titleEn}
                  </h1>
                )}

                {showUr && (
                  <h2
                    dir="rtl"
                    className="font-urdu-title text-xl sm:text-3xl font-bold text-[#9A3412] dark:text-[#FCD34D]"
                  >
                    {book.titleUr}
                  </h2>
                )}

                {showEn && (
                  <p className="text-sm font-medium text-stone-600 dark:text-stone-400">
                    {book.subtitleEn}
                  </p>
                )}
                {showUr && (
                  <p dir="rtl" className="font-urdu-body text-sm text-stone-600 dark:text-stone-400">
                    {book.subtitleUr}
                  </p>
                )}
              </div>
            </header>

            {/* 1. Core Thesis & Overview */}
            <section className="space-y-4">
              <div className="flex items-center justify-between border-b border-stone-200 dark:border-[#293337] pb-2">
                {showEn && (
                  <h3 className="font-display text-sm tracking-[0.18em] uppercase font-bold text-[#1C2B2D] dark:text-[#FCD34D]">
                    Core Thesis &amp; Summary
                  </h3>
                )}
                {showUr && (
                  <h3
                    dir="rtl"
                    className="font-urdu-title text-base font-bold text-[#9A3412] dark:text-[#E59866]"
                  >
                    کتاب کا مرکزی خیال اور خلاصہ
                  </h3>
                )}
              </div>

              <div
                className={`grid gap-6 bg-[#F3EFE6]/75 dark:bg-[#1B2225] border border-stone-200 dark:border-[#293337] p-5 sm:p-7 ${
                  language === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {showEn && (
                  <p
                    className={`font-serif-book text-stone-900 dark:text-stone-100 first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#9A3412] ${enTextClass}`}
                  >
                    {book.overviewEn}
                  </p>
                )}
                {showUr && (
                  <p
                    dir="rtl"
                    className={`font-urdu-body text-stone-900 dark:text-stone-100 ${urTextClass}`}
                  >
                    {book.overviewUr}
                  </p>
                )}
              </div>
            </section>

            {/* 2. All Written Chapters inside This Book */}
            <section className="space-y-8">
              {book.chapters.map((chap, idx) => (
                <div
                  key={idx}
                  className="border-t border-stone-200 dark:border-[#293337] pt-7 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    {showEn && (
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#1C2B2D] dark:text-[#F4EFE6]">
                        {chap.titleEn}
                      </h3>
                    )}
                    {showUr && (
                      <h3
                        dir="rtl"
                        className="font-urdu-title text-lg font-bold text-[#9A3412] dark:text-[#E59866]"
                      >
                        {chap.titleUr}
                      </h3>
                    )}
                  </div>

                  <div
                    className={`grid gap-8 ${
                      language === 'both'
                        ? 'grid-cols-1 md:grid-cols-2'
                        : 'grid-cols-1 max-w-3xl'
                    }`}
                  >
                    {showEn && (
                      <p
                        className={`font-serif-book text-stone-800 dark:text-stone-200 ${enTextClass}`}
                      >
                        {chap.bodyEn}
                      </p>
                    )}
                    {showUr && (
                      <p
                        dir="rtl"
                        className={`font-urdu-body text-stone-800 dark:text-stone-200 ${urTextClass}`}
                      >
                        {chap.bodyUr}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </section>

            {/* 3. Signature Quote */}
            <blockquote className="border-y border-stone-200 dark:border-[#293337] py-6 text-center space-y-2">
              {showEn && (
                <p className="font-serif-book italic text-lg sm:text-xl text-stone-900 dark:text-stone-100 max-w-2xl mx-auto">
                  {book.quoteEn}
                </p>
              )}
              {showUr && (
                <p
                  dir="rtl"
                  className="font-urdu-body text-base sm:text-lg text-[#1C2B2D] dark:text-[#FCD34D] max-w-2xl mx-auto"
                >
                  {book.quoteUr}
                </p>
              )}
              <footer className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
                — {book.authorEn}
              </footer>
            </blockquote>

            {/* 4. Practical Daily Action Plan */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                {showEn && (
                  <h3 className="font-display text-lg font-bold text-[#1C2B2D] dark:text-[#F4EFE6]">
                    Practical Action Steps
                  </h3>
                )}
                {showUr && (
                  <h3
                    dir="rtl"
                    className="font-urdu-title text-lg font-bold text-[#9A3412] dark:text-[#E59866]"
                  >
                    عملی مشق اور روزمرہ اقدامات
                  </h3>
                )}
              </div>

              <div
                className={`grid gap-8 ${
                  language === 'both'
                    ? 'grid-cols-1 md:grid-cols-2'
                    : 'grid-cols-1 max-w-3xl'
                }`}
              >
                {showEn && (
                  <ul className="space-y-2.5">
                    {book.actionsEn.map((act, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 font-serif-book text-sm sm:text-[15px] text-stone-700 dark:text-stone-300"
                      >
                        <span className="font-display font-bold text-[#9A3412] mt-0.5 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {showUr && (
                  <ul dir="rtl" className="space-y-2.5">
                    {book.actionsUr.map((act, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 font-urdu-body text-[15px] sm:text-base text-stone-700 dark:text-stone-300"
                      >
                        <span className="font-bold text-[#9A3412] dark:text-[#E59866] tabular-nums">
                          {idx + 1}.
                        </span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>

            {/* 5. Personal Study Reflection Note */}
            <section className="space-y-2.5 pt-2">
              <label
                htmlFor={`note-book-${book.id}`}
                className="block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400"
              >
                Personal Note / ذاتی نوٹ (Saved automatically)
              </label>
              <textarea
                id={`note-book-${book.id}`}
                rows={2}
                value={notes[book.id] || ''}
                onChange={(e) => onSaveNote(book.id, e.target.value)}
                placeholder="Write your favorite takeaway from this book..."
                className="w-full p-3 text-sm bg-[#F8F5EE] dark:bg-[#111517] border border-stone-200 dark:border-[#344044] text-stone-800 dark:text-stone-200 placeholder:text-stone-400 focus:outline-none focus:border-[#1C2B2D] dark:focus:border-[#FCD34D]"
              />
            </section>

            {/* 6. End-of-Book Bespoke Logo & Colophon Seal */}
            <BookEndColophon
              book={book}
              language={language}
              isCompleted={isCompleted}
              hasNext={book.id < books.length}
              onToggleComplete={() => onToggleComplete(book.id)}
              onNextBook={goNext}
            />
          </div>

          {/* Bottom Page Navigation */}
          <footer className="px-5 sm:px-10 py-4 border-t border-stone-200 dark:border-[#293337] bg-[#F3EFE6] dark:bg-[#1B2225] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={goPrev}
              disabled={book.id <= 1}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-stone-300 dark:border-[#344044] text-stone-800 dark:text-stone-200 disabled:opacity-40 hover:bg-white dark:hover:bg-[#232C30] transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Book</span>
            </button>

            <span className="text-xs font-semibold tracking-wider uppercase text-stone-500 dark:text-stone-400 tabular-nums">
              Book {book.id} of {books.length}
            </span>

            <button
              type="button"
              onClick={goNext}
              disabled={book.id >= books.length}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-[#1C2B2D] text-[#FAF7F0] disabled:opacity-40 hover:bg-[#263A3D] transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
            >
              <span>Next Book</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </footer>
        </article>
      </div>
    </div>
  );
};
