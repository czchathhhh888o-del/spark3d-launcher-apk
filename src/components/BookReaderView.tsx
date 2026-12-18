import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  CheckCircle2,
  List,
  X,
  FileText,
} from 'lucide-react';
import type { LanguageMode, PowerLaw } from '../types/powerBook';

interface BookReaderViewProps {
  laws: PowerLaw[];
  activeLawNumber: number;
  language: LanguageMode;
  fontSize: 'normal' | 'large';
  readLaws: number[];
  bookmarkedLaws: number[];
  notes: Record<number, string>;
  onSelectLaw: (lawNumber: number) => void;
  onToggleRead: (lawNumber: number) => void;
  onToggleBookmark: (lawNumber: number) => void;
  onSaveNote: (lawNumber: number, note: string) => void;
  onOpenPdfAtLaw: (lawNumber: number) => void;
}

export const BookReaderView: React.FC<BookReaderViewProps> = ({
  laws,
  activeLawNumber,
  language,
  fontSize,
  readLaws,
  bookmarkedLaws,
  notes,
  onSelectLaw,
  onToggleRead,
  onToggleBookmark,
  onSaveNote,
  onOpenPdfAtLaw,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const law = laws.find((l) => l.number === activeLawNumber) || laws[0];
  const isRead = readLaws.includes(law.number);
  const isBookmarked = bookmarkedLaws.includes(law.number);
  const showEn = language === 'both' || language === 'en';
  const showUr = language === 'both' || language === 'ur';

  const enTextClass = fontSize === 'large' ? 'text-[18px] leading-[1.85]' : 'text-[16px] leading-[1.78]';
  const urTextClass = fontSize === 'large' ? 'text-[19px]' : 'text-[17px]';

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT')) return;
      if (e.key === 'ArrowRight' && law.number < laws.length) {
        onSelectLaw(law.number + 1);
      } else if (e.key === 'ArrowLeft' && law.number > 1) {
        onSelectLaw(law.number - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [law.number, laws.length, onSelectLaw]);

  const goPrev = () => {
    if (law.number > 1) onSelectLaw(law.number - 1);
  };

  const goNext = () => {
    if (law.number < laws.length) onSelectLaw(law.number + 1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Chapter Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-24 max-h-[calc(100vh-7.5rem)] overflow-y-auto editorial-scroll bg-[#F3EDE0]/75 dark:bg-[#19132B] border border-stone-200 dark:border-[#2E2648]">
          <div className="px-4 py-3 border-b border-stone-200 dark:border-[#2E2648] flex items-center justify-between">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-[#1E0A4D] dark:text-[#C7C12D]">
              Chapters (48)
            </span>
            <span className="text-xs text-stone-500 tabular-nums">
              {readLaws.length}/48 Read
            </span>
          </div>
          <div className="divide-y divide-stone-200/70 dark:divide-[#27203F]">
            {laws.map((item) => {
              const active = item.number === law.number;
              const itemRead = readLaws.includes(item.number);
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => onSelectLaw(item.number)}
                  className={`w-full text-left px-4 py-2.5 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1E0A4D] text-[#F4EFE6]'
                      : 'hover:bg-stone-200/50 dark:hover:bg-[#231B3B] text-stone-800 dark:text-stone-300'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-semibold tabular-nums">
                    <span className={active ? 'text-[#C7C12D]' : 'text-[#C44313] dark:text-[#E87042]'}>
                      Law {item.number} · {item.roman}
                    </span>
                    {itemRead && <span>✓</span>}
                  </div>
                  <div className="text-xs font-medium truncate mt-0.5">
                    {language === 'ur'
                      ? item.titleUr.replace(/^قانون\s+[۰-۹0-9]+:\s*/, '')
                      : item.titleEn}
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
            <div className="relative z-10 w-80 max-w-[85vw] bg-[#FAF7F0] dark:bg-[#140F24] h-full overflow-y-auto editorial-scroll border-r border-stone-300 dark:border-[#2E2648]">
              <div className="p-4 border-b border-stone-200 dark:border-[#2E2648] flex items-center justify-between sticky top-0 bg-[#FAF7F0] dark:bg-[#140F24]">
                <span className="font-display text-sm font-bold text-[#1E0A4D] dark:text-[#C7C12D]">
                  All 48 Laws
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 text-stone-600 dark:text-stone-300 cursor-pointer"
                  aria-label="Close chapters drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="divide-y divide-stone-200 dark:divide-[#27203F]">
                {laws.map((item) => (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => {
                      onSelectLaw(item.number);
                      setDrawerOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 cursor-pointer ${
                      item.number === law.number
                        ? 'bg-[#1E0A4D] text-[#F4EFE6]'
                        : 'text-stone-800 dark:text-stone-200'
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#C44313] dark:text-[#C7C12D] tabular-nums">
                      Law {item.number} ({item.roman})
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
        <article className="lg:col-span-9 bg-[#FFFDFA] dark:bg-[#171227] border border-stone-200 dark:border-[#2E2648] book-folio-shadow">
          {/* Running Book Header */}
          <div className="px-5 sm:px-10 py-3.5 border-b border-stone-200 dark:border-[#2D2546] flex flex-wrap items-center justify-between gap-3 bg-[#F6F1E7] dark:bg-[#1D1631]">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium border border-stone-300 dark:border-[#392F57] text-stone-700 dark:text-stone-200 cursor-pointer"
              >
                <List className="w-3.5 h-3.5" />
                <span>Chapters</span>
              </button>
              <span className="font-display text-xs tracking-[0.18em] uppercase text-stone-600 dark:text-stone-300">
                The 48 Laws of Power · Law {law.roman}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleBookmark(law.number)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isBookmarked
                    ? 'bg-[#C44313] text-white border-[#C44313]'
                    : 'border-stone-300 dark:border-[#392F57] text-stone-700 dark:text-stone-200 hover:border-[#C44313]'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
                <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleRead(law.number)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isRead
                    ? 'bg-[#1E0A4D] text-[#C7C12D] border-[#1E0A4D]'
                    : 'border-stone-300 dark:border-[#392F57] text-stone-700 dark:text-stone-200 hover:border-[#1E0A4D]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isRead ? 'Completed' : 'Mark Read'}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenPdfAtLaw(law.number)}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-stone-300 dark:border-[#392F57] text-stone-700 dark:text-stone-200 hover:border-[#1E0A4D] cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View in PDF</span>
              </button>
            </div>
          </div>

          {/* Book Content Body */}
          <div className="px-5 sm:px-12 py-8 sm:py-12 space-y-10">
            {/* Chapter Title Block */}
            <header className="text-center space-y-4 border-b border-stone-200 dark:border-[#2D2546] pb-8">
              <div className="font-display text-xs tracking-[0.26em] uppercase text-[#C44313] dark:text-[#E87042] font-bold">
                LAW {law.number} · {law.roman}
              </div>

              {showEn && (
                <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#1E0A4D] dark:text-[#F4EFE6] leading-tight max-w-3xl mx-auto [text-wrap:balance]">
                  {law.titleEn}
                </h1>
              )}

              {showUr && (
                <h2
                  dir="rtl"
                  className="font-urdu-title text-xl sm:text-3xl font-bold text-stone-800 dark:text-[#D9D23C] max-w-3xl mx-auto"
                >
                  {law.titleUr}
                </h2>
              )}
            </header>

            {/* 1. Judgment / بنیادی اصول */}
            <section className="space-y-4">
              <div className="flex items-center justify-between border-b border-stone-200 dark:border-[#2D2546] pb-2">
                {showEn && (
                  <h3 className="font-display text-sm tracking-[0.18em] uppercase font-bold text-[#1E0A4D] dark:text-[#C7C12D]">
                    Judgment
                  </h3>
                )}
                {showUr && (
                  <h3
                    dir="rtl"
                    className="font-urdu-title text-base font-bold text-[#C44313] dark:text-[#E87042]"
                  >
                    بنیادی اصول اور فیصلہ
                  </h3>
                )}
              </div>

              <div
                className={`grid gap-6 bg-[#F6F1E7]/75 dark:bg-[#1E1734] border border-stone-200 dark:border-[#2F274A] p-5 sm:p-7 ${
                  language === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {showEn && (
                  <p className={`font-serif-book text-stone-900 dark:text-stone-100 ${enTextClass}`}>
                    {law.judgmentEn}
                  </p>
                )}
                {showUr && (
                  <p
                    dir="rtl"
                    className={`font-urdu-body text-stone-900 dark:text-stone-100 ${urTextClass}`}
                  >
                    {law.judgmentUr}
                  </p>
                )}
              </div>
            </section>

            {/* 2. Historical Case Study / تاریخی واقعہ */}
            <section className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-stone-200 dark:border-[#2D2546] pb-2">
                {showEn && (
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#1E0A4D] dark:text-[#F4EFE6]">
                    Observance &amp; History: {law.historicalCaseTitleEn}
                  </h3>
                )}
                {showUr && (
                  <h3
                    dir="rtl"
                    className="font-urdu-title text-lg font-bold text-[#C44313] dark:text-[#E87042]"
                  >
                    تاریخی واقعہ: {law.historicalCaseTitleUr}
                  </h3>
                )}
              </div>

              <div
                className={`grid gap-8 ${
                  language === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 max-w-3xl'
                }`}
              >
                {showEn && (
                  <p
                    className={`font-serif-book text-stone-800 dark:text-stone-200 first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#1E0A4D] dark:first-letter:text-[#C7C12D] ${enTextClass}`}
                  >
                    {law.historicalCaseEn}
                  </p>
                )}
                {showUr && (
                  <p
                    dir="rtl"
                    className={`font-urdu-body text-stone-800 dark:text-stone-200 ${urTextClass}`}
                  >
                    {law.historicalCaseUr}
                  </p>
                )}
              </div>
            </section>

            {/* 3. Keys to Power / طاقت کی کلیدیں */}
            <section className="space-y-5 border-t border-stone-200 dark:border-[#2D2546] pt-8">
              <div className="flex items-center justify-between">
                {showEn && (
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#1E0A4D] dark:text-[#F4EFE6]">
                    Keys to Power
                  </h3>
                )}
                {showUr && (
                  <h3
                    dir="rtl"
                    className="font-urdu-title text-lg font-bold text-[#C44313] dark:text-[#E87042]"
                  >
                    طاقت کی کلیدیں اور عملی نکات
                  </h3>
                )}
              </div>

              <div
                className={`grid gap-8 ${
                  language === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 max-w-3xl'
                }`}
              >
                {showEn && (
                  <div className="space-y-4">
                    <p className={`font-serif-book text-stone-800 dark:text-stone-200 ${enTextClass}`}>
                      {law.keysToPowerEn}
                    </p>
                    <ul className="space-y-2.5 pt-2 border-t border-stone-200/80 dark:border-[#2D2546]">
                      {law.tacticsEn.map((t, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 font-serif-book text-sm sm:text-[15px] text-stone-700 dark:text-stone-300"
                        >
                          <span className="font-display font-bold text-[#C44313] mt-0.5 tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {showUr && (
                  <div dir="rtl" className="space-y-4">
                    <p className={`font-urdu-body text-stone-800 dark:text-stone-200 ${urTextClass}`}>
                      {law.keysToPowerUr}
                    </p>
                    <ul className="space-y-2.5 pt-2 border-t border-stone-200/80 dark:border-[#2D2546]">
                      {law.tacticsUr.map((t, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 font-urdu-body text-[15px] sm:text-base text-stone-700 dark:text-stone-300"
                        >
                          <span className="font-bold text-[#C44313] dark:text-[#E87042] tabular-nums">
                            {idx + 1}.
                          </span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>

            {/* 4. Reversal / استثنا */}
            <section className="space-y-4 border-t border-stone-200 dark:border-[#2D2546] pt-8">
              <div className="flex items-center justify-between">
                {showEn && (
                  <h3 className="font-display text-sm tracking-[0.18em] uppercase font-bold text-stone-700 dark:text-stone-300">
                    Reversal &amp; Boundaries
                  </h3>
                )}
                {showUr && (
                  <h3
                    dir="rtl"
                    className="font-urdu-title text-base font-bold text-stone-700 dark:text-stone-300"
                  >
                    استثنا اور احتیاط (الٹ پہلو)
                  </h3>
                )}
              </div>

              <div
                className={`grid gap-6 ${
                  language === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 max-w-3xl'
                }`}
              >
                {showEn && (
                  <p className={`font-serif-book text-stone-700 dark:text-stone-300 ${enTextClass}`}>
                    {law.reversalEn}
                  </p>
                )}
                {showUr && (
                  <p
                    dir="rtl"
                    className={`font-urdu-body text-stone-700 dark:text-stone-300 ${urTextClass}`}
                  >
                    {law.reversalUr}
                  </p>
                )}
              </div>
            </section>

            {/* 5. Epigram Quote */}
            <blockquote className="border-y border-stone-200 dark:border-[#2D2546] py-6 text-center space-y-2">
              {showEn && (
                <p className="font-serif-book italic text-lg sm:text-xl text-stone-900 dark:text-stone-100 max-w-2xl mx-auto">
                  {law.quoteEn}
                </p>
              )}
              {showUr && (
                <p
                  dir="rtl"
                  className="font-urdu-body text-base sm:text-lg text-[#1E0A4D] dark:text-[#C7C12D] max-w-2xl mx-auto"
                >
                  {law.quoteUr}
                </p>
              )}
              <footer className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400">
                — {law.quoteAuthor}
              </footer>
            </blockquote>

            {/* 6. Personal Study Margin Note */}
            <section className="space-y-2.5 pt-2">
              <label
                htmlFor={`note-law-${law.number}`}
                className="block text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400"
              >
                Personal Reflection / ذاتی نوٹ (Saved automatically)
              </label>
              <textarea
                id={`note-law-${law.number}`}
                rows={2}
                value={notes[law.number] || ''}
                onChange={(e) => onSaveNote(law.number, e.target.value)}
                placeholder="Write a personal note or takeaway for Law..."
                className="w-full p-3 text-sm bg-[#F8F4EC] dark:bg-[#1E1734] border border-stone-200 dark:border-[#342A50] text-stone-800 dark:text-stone-200 placeholder:text-stone-400 focus:outline-none focus:border-[#1E0A4D] dark:focus:border-[#C7C12D]"
              />
            </section>
          </div>

          {/* Bottom Page Navigation */}
          <footer className="px-5 sm:px-10 py-4 border-t border-stone-200 dark:border-[#2D2546] bg-[#F6F1E7] dark:bg-[#1D1631] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={goPrev}
              disabled={law.number <= 1}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium border border-stone-300 dark:border-[#392F57] text-stone-800 dark:text-stone-200 disabled:opacity-40 hover:bg-white dark:hover:bg-[#251D3D] transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Law</span>
            </button>

            <span className="text-xs font-semibold tracking-wider uppercase text-stone-500 dark:text-stone-400 tabular-nums">
              Law {law.number} of {laws.length}
            </span>

            <button
              type="button"
              onClick={goNext}
              disabled={law.number >= laws.length}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-[#1E0A4D] text-[#F4EFE6] disabled:opacity-40 hover:bg-[#2B106B] transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
            >
              <span>Next Law</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </footer>
        </article>
      </div>
    </div>
  );
};
