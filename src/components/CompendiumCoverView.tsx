import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Search,
  FileText,
  Github,
  ArrowRight,
  Bookmark,
  Check,
} from 'lucide-react';
import { BookCoverMiniature } from './BookLogoEmblem';
import { GitHubApkBuilderView } from './GitHubApkBuilderView';
import { COMPENDIUM_META } from '../data/allBooks';
import type { BookCategory, BookEntry, LanguageMode } from '../types/library';

interface CompendiumCoverViewProps {
  language: LanguageMode;
  books: BookEntry[];
  completedBooks: number[];
  bookmarkedBooks: number[];
  activeBookId: number;
  onOpenBook: (bookId: number) => void;
  onOpenBooksSection: () => void;
  onOpenPdf: () => void;
  onOpenGitHub: () => void;
}

const CATEGORIES: Array<'All' | BookCategory> = [
  'All',
  'Mindset & Psychology',
  'Habits & Productivity',
  'Wealth & Strategy',
  'Communication & Influence',
  'Philosophy & Wisdom',
];

export const CompendiumCoverView: React.FC<CompendiumCoverViewProps> = ({
  language,
  books,
  completedBooks,
  bookmarkedBooks,
  activeBookId,
  onOpenBook,
  onOpenBooksSection,
  onOpenPdf,
  onOpenGitHub,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | BookCategory>('All');
  const [onlyPhotoBooks, setOnlyPhotoBooks] = useState(false);

  const showEn = language === 'both' || language === 'en';
  const showUr = language === 'both' || language === 'ur';
  const progressPercent = Math.round((completedBooks.length / books.length) * 100);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return books.filter((b) => {
      if (onlyPhotoBooks && !b.fromPhoto) return false;
      if (selectedCategory !== 'All' && b.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        String(b.id).includes(q) ||
        b.titleEn.toLowerCase().includes(q) ||
        b.titleUr.includes(q) ||
        b.authorEn.toLowerCase().includes(q) ||
        b.authorUr.includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.categoryUr.includes(q)
      );
    });
  }, [books, searchQuery, selectedCategory, onlyPhotoBooks]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-14">
      {/* 1. Grand Master Book Frontispiece Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left: Grand Compendium Book Cover Featuring the User's Photo */}
        <div className="lg:col-span-5 flex items-center justify-center bg-[#F3EFE6] dark:bg-[#161C1E] border border-stone-200 dark:border-[#293337] p-6 sm:p-10">
          <div className="w-full max-w-[340px] bg-[#1C2B2D] text-[#FAF7F0] p-4 sm:p-5 border border-[#B45309]/50 book-folio-shadow relative book-cloth-grain">
            <div className="border border-[#D97706]/40 p-3 space-y-3">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#FCD34D]">
                <span>Master Volume</span>
                <span className="tabular-nums">100 Books</span>
              </div>

              {/* User's Attached Photo Framed as the Book Plate */}
              <div className="aspect-[4/5] w-full overflow-hidden border border-[#D97706]/40 bg-stone-900">
                <img
                  src="/app-icon.jpeg"
                  alt="100 Wisdom Books Master Collection"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-center space-y-1 pt-1">
                <div className="font-display text-lg font-bold tracking-wide text-[#FAF7F0]">
                  100 Wisdom Books
                </div>
                <div dir="rtl" className="font-urdu-title text-base text-[#FCD34D]">
                  سو عظیم کتب کا جامع خزانہ
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Editorial Overview & Direct Actions */}
        <div className="lg:col-span-7 flex flex-col justify-between py-2 space-y-7">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider uppercase text-stone-500 dark:text-stone-400">
              <span>{COMPENDIUM_META.editorEn}</span>
              <span aria-hidden="true">·</span>
              <span>English &amp; اردو</span>
            </div>

            {showEn && (
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1C2B2D] dark:text-[#F4EFE6] leading-[1.12] [text-wrap:balance]">
                {COMPENDIUM_META.titleEn}
              </h1>
            )}

            {showUr && (
              <h2
                dir="rtl"
                className="font-urdu-title text-2xl sm:text-4xl font-bold text-[#9A3412] dark:text-[#E59866]"
              >
                {COMPENDIUM_META.titleUr}
              </h2>
            )}

            <div className="border-t border-stone-200 dark:border-[#293337] pt-4 space-y-3">
              {showEn && (
                <p className="font-serif-book text-base sm:text-lg text-stone-700 dark:text-stone-300 leading-relaxed max-w-2xl">
                  {COMPENDIUM_META.prefaceParagraphsEn[0]}
                </p>
              )}
              {showUr && (
                <p
                  dir="rtl"
                  className="font-urdu-body text-base sm:text-lg text-stone-700 dark:text-stone-300"
                >
                  {COMPENDIUM_META.prefaceParagraphsUr[0]}
                </p>
              )}
            </div>
          </div>

          {/* Reading Progress & Primary CTAs */}
          <div className="space-y-5">
            <div className="bg-[#F3EFE6] dark:bg-[#161C1E] border border-stone-200 dark:border-[#293337] p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between text-xs sm:text-sm text-stone-700 dark:text-stone-300">
                <span className="font-medium">
                  Library Progress · {completedBooks.length} of {books.length} Books Finished
                </span>
                <span className="tabular-nums font-semibold text-[#1C2B2D] dark:text-[#FCD34D]">
                  {progressPercent}%
                </span>
              </div>
              <div className="h-1.5 w-full bg-stone-200 dark:bg-[#263034] overflow-hidden">
                <div
                  className="h-full bg-[#9A3412] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 pt-1">
                <span>Bookmarked: {bookmarkedBooks.length} books</span>
                <span className="tabular-nums">Active Volume: Book #{activeBookId}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBook(activeBookId || 1)}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#1C2B2D] hover:bg-[#263A3D] text-[#FAF7F0] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4 text-[#FCD34D]" />
                <span>
                  {completedBooks.length > 0
                    ? `Continue Book #${activeBookId}`
                    : 'Open Master Book Reader'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenBooksSection}
                className="inline-flex items-center gap-2 px-5 py-3 border border-stone-300 dark:border-[#344044] hover:bg-stone-100 dark:hover:bg-[#1D2528] text-stone-800 dark:text-stone-200 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Bookmark className="w-4 h-4" />
                <span>Full 100-Book Catalog</span>
              </button>

              <button
                type="button"
                onClick={onOpenPdf}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#9A3412] hover:bg-[#7C2D12] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4" />
                <span>Printable PDF Book</span>
              </button>

              <button
                type="button"
                onClick={onOpenGitHub}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#1C2B2D] dark:border-[#FCD34D] text-[#1C2B2D] dark:text-[#FCD34D] hover:bg-[#1C2B2D] hover:text-[#FAF7F0] dark:hover:bg-[#FCD34D] dark:hover:text-[#111517] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Token &amp; App</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Integrated Search Bar & 100-Books Shelf Section */}
      <section
        id="books-search-section"
        className="border-t border-stone-200 dark:border-[#293337] pt-10 space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-1">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A3412] dark:text-[#E59866]">
              Complete Bilingual Collection · 100 Separate Books
            </div>
            {showEn && (
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1C2B2D] dark:text-[#F4EFE6]">
                Search &amp; Read All 100 Books
              </h2>
            )}
            {showUr && (
              <h3
                dir="rtl"
                className="font-urdu-title text-xl sm:text-2xl font-bold text-stone-700 dark:text-[#FCD34D]"
              >
                تلاش کریں اور تمام ۱۰۰ کتابیں الگ الگ پڑھیں
              </h3>
            )}
          </div>

          {/* Search Input Bar */}
          <div className="w-full lg:w-96 relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 100 books (Title, Author, اردو)..."
              aria-label="Search 100 books"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-[#161C1E] border border-stone-300 dark:border-[#344044] text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-[#1C2B2D] dark:focus:border-[#FCD34D]"
            />
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#1C2B2D] text-[#FAF7F0] border-[#1C2B2D]'
                    : 'bg-white/70 dark:bg-[#161C1E] border-stone-200 dark:border-[#293337] text-stone-700 dark:text-stone-300 hover:border-[#1C2B2D]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOnlyPhotoBooks((v) => !v)}
            className={`px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              onlyPhotoBooks
                ? 'bg-[#9A3412] text-white border-[#9A3412]'
                : 'bg-white/70 dark:bg-[#161C1E] border-stone-300 dark:border-[#344044] text-stone-700 dark:text-stone-300'
            }`}
          >
            {onlyPhotoBooks ? 'Showing 30 Cover Photo Books' : 'Filter: Cover Photo Books (30)'}
          </button>
        </div>

        <div className="text-xs text-stone-500 dark:text-stone-400 tabular-nums">
          Showing {filteredBooks.length} of {books.length} books
        </div>

        {/* 100-Book Grid with Bespoke Covers & Logos */}
        {filteredBooks.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-stone-300 dark:border-[#344044] space-y-2">
            <p className="text-sm text-stone-600 dark:text-stone-300">
              No books matched your search query.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setOnlyPhotoBooks(false);
              }}
              className="text-xs font-semibold text-[#9A3412] hover:underline cursor-pointer"
            >
              Reset search &amp; filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBooks.map((book) => {
              const isDone = completedBooks.includes(book.id);
              const isSaved = bookmarkedBooks.includes(book.id);
              return (
                <button
                  key={book.id}
                  type="button"
                  onClick={() => onOpenBook(book.id)}
                  className="text-left p-4 bg-[#FFFDFA] dark:bg-[#161C1E] border border-stone-200 dark:border-[#293337] hover:border-[#9A3412] dark:hover:border-[#E59866] transition-colors flex items-start gap-4 group cursor-pointer"
                >
                  <BookCoverMiniature book={book} size="sm" />

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-stone-500 dark:text-stone-400 tabular-nums">
                      <span className="font-semibold text-[#9A3412] dark:text-[#E59866]">
                        BOOK {String(book.id).padStart(3, '0')}
                        {book.fromPhoto ? ' · Cover Photo' : ''}
                      </span>
                      <span className="flex items-center gap-1.5">
                        {isDone && (
                          <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                        )}
                        {isSaved && (
                          <Bookmark className="w-3.5 h-3.5 text-[#9A3412] fill-current" />
                        )}
                      </span>
                    </div>

                    {showEn && (
                      <h4 className="font-display text-base font-bold text-stone-900 dark:text-[#F4EFE6] group-hover:text-[#9A3412] dark:group-hover:text-[#FCD34D] transition-colors line-clamp-1">
                        {book.titleEn}
                      </h4>
                    )}

                    {showUr && (
                      <div
                        dir="rtl"
                        className="font-urdu-title text-sm text-stone-700 dark:text-stone-300 line-clamp-1"
                      >
                        {book.titleUr}
                      </div>
                    )}

                    <div className="text-xs text-stone-500 dark:text-stone-400 truncate pt-0.5">
                      {book.authorEn} · {book.category}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. End-of-Page GitHub Token & Application Builder Option */}
      <section className="border-t border-stone-200 dark:border-[#293337] pt-10">
        <GitHubApkBuilderView language={language} embedded />
      </section>
    </div>
  );
};
