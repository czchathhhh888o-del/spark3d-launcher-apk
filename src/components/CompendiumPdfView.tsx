import React, { useState } from 'react';
import { Printer } from 'lucide-react';
import { BookCoverMiniature, BookSymbolGlyph } from './BookLogoEmblem';
import { COMPENDIUM_META } from '../data/allBooks';
import type { BookEntry, LanguageMode } from '../types/library';

interface CompendiumPdfViewProps {
  books: BookEntry[];
  language: LanguageMode;
  onChangeLanguage: (lang: LanguageMode) => void;
  focusBookId: number | null;
}

export const CompendiumPdfView: React.FC<CompendiumPdfViewProps> = ({
  books,
  language,
  onChangeLanguage,
  focusBookId,
}) => {
  const [scope, setScope] = useState<'all' | 'single'>(
    focusBookId ? 'single' : 'all'
  );

  const visibleBooks =
    scope === 'single' && focusBookId
      ? books.filter((b) => b.id === focusBookId)
      : books;

  const showEn = language === 'both' || language === 'en';
  const showUr = language === 'both' || language === 'ur';

  return (
    <div className="bg-stone-200/80 dark:bg-[#0D1012] min-h-screen py-6 sm:py-10">
      {/* Floating Print Controls */}
      <div className="no-print max-w-[210mm] mx-auto px-4 mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center bg-white dark:bg-[#161C1E] border border-stone-300 dark:border-[#344044] p-0.5">
            {(
              [
                { id: 'both', label: 'English + اردو' },
                { id: 'en', label: 'English' },
                { id: 'ur', label: 'اردو' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLanguage(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  language === opt.id
                    ? 'bg-[#1C2B2D] text-[#FCD34D]'
                    : 'text-stone-700 dark:text-stone-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {focusBookId && (
            <div className="flex items-center bg-white dark:bg-[#161C1E] border border-stone-300 dark:border-[#344044] p-0.5">
              <button
                type="button"
                onClick={() => setScope('single')}
                className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  scope === 'single'
                    ? 'bg-[#9A3412] text-white'
                    : 'text-stone-700 dark:text-stone-300'
                }`}
              >
                Book #{focusBookId}
              </button>
              <button
                type="button"
                onClick={() => setScope('all')}
                className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  scope === 'all'
                    ? 'bg-[#9A3412] text-white'
                    : 'text-stone-700 dark:text-stone-300'
                }`}
              >
                All 100 Books
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1C2B2D] hover:bg-[#263A3D] text-[#FCD34D] text-xs font-bold uppercase tracking-wider cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Save / Print PDF</span>
        </button>
      </div>

      {/* Printable A4 Sheets */}
      <div className="print-only-container max-w-[210mm] mx-auto space-y-8 px-2 sm:px-0">
        {scope === 'all' && (
          <section className="pdf-page-sheet bg-white text-[#1C1917] p-10 sm:p-14 print-page-break flex flex-col items-center justify-center text-center min-h-[270mm] space-y-6">
            <div className="w-56 overflow-hidden border-4 border-[#1C2B2D] shadow-md">
              <img
                src="/app-icon.jpeg"
                alt="100 Wisdom Books Cover"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="space-y-2 max-w-lg">
              <div className="text-xs uppercase tracking-[0.25em] text-[#9A3412] font-bold">
                Complete Bilingual Compendium · 100 Books
              </div>
              <h1 className="font-display text-3xl font-bold text-[#1C2B2D]">
                {COMPENDIUM_META.titleEn}
              </h1>
              <h2 dir="rtl" className="font-urdu-title text-2xl font-bold text-[#9A3412]">
                {COMPENDIUM_META.titleUr}
              </h2>
              <p className="font-serif-book text-sm text-stone-600 pt-2">
                {COMPENDIUM_META.subtitleEn}
              </p>
              <p dir="rtl" className="font-urdu-body text-sm text-stone-600">
                {COMPENDIUM_META.subtitleUr}
              </p>
            </div>
          </section>
        )}

        {visibleBooks.map((book) => (
          <section
            key={book.id}
            className="pdf-page-sheet bg-white text-[#1C1917] p-8 sm:p-12 print-page-break space-y-6"
          >
            {/* Header with Book Miniature & Metadata */}
            <div className="flex items-start gap-5 border-b border-stone-300 pb-5">
              <BookCoverMiniature book={book} size="md" />
              <div className="flex-1 space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-widest text-[#9A3412] tabular-nums">
                  Book {String(book.id).padStart(3, '0')} · {book.authorEn} · {book.category}
                </div>
                {showEn && (
                  <h2 className="font-display text-2xl font-bold text-[#1C2B2D]">
                    {book.titleEn}
                  </h2>
                )}
                {showUr && (
                  <h3 dir="rtl" className="font-urdu-title text-xl font-bold text-[#9A3412]">
                    {book.titleUr}
                  </h3>
                )}
              </div>
            </div>

            {/* Overview */}
            <div className={`grid gap-5 ${language === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
              {showEn && (
                <p className="font-serif-book text-sm leading-relaxed text-stone-800">
                  {book.overviewEn}
                </p>
              )}
              {showUr && (
                <p dir="rtl" className="font-urdu-body text-sm text-stone-800">
                  {book.overviewUr}
                </p>
              )}
            </div>

            {/* Chapters */}
            <div className="space-y-4">
              {book.chapters.map((ch, idx) => (
                <div key={idx} className="border-t border-stone-200 pt-3 space-y-2 print-avoid-break">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    {showEn && (
                      <h4 className="font-display text-sm font-bold text-[#1C2B2D]">
                        {ch.titleEn}
                      </h4>
                    )}
                    {showUr && (
                      <h4 dir="rtl" className="font-urdu-title text-sm font-bold text-[#9A3412]">
                        {ch.titleUr}
                      </h4>
                    )}
                  </div>
                  <div className={`grid gap-4 ${language === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                    {showEn && (
                      <p className="font-serif-book text-xs leading-relaxed text-stone-700">
                        {ch.bodyEn}
                      </p>
                    )}
                    {showUr && (
                      <p dir="rtl" className="font-urdu-body text-xs text-stone-700">
                        {ch.bodyUr}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* End-of-Book Colophon Stamp */}
            <div className="border-t border-stone-300 pt-4 flex items-center justify-between gap-4 print-avoid-break">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center border"
                  style={{ backgroundColor: book.coverBg, borderColor: book.coverAccent }}
                >
                  <BookSymbolGlyph symbol={book.symbol} color={book.coverAccent} size={20} />
                </div>
                <div className="text-xs text-stone-600">
                  <div className="font-semibold text-stone-900">{book.endSealEn}</div>
                  <div dir="rtl" className="font-urdu-body">{book.endSealUr}</div>
                </div>
              </div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-stone-400 tabular-nums">
                {String(book.id).padStart(3, '0')} / 100
              </span>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
