import React, { useMemo, useState } from 'react';
import { Search, Bookmark, Check, ArrowRight } from 'lucide-react';
import { BookCoverMiniature } from './BookLogoEmblem';
import type { BookCategory, BookEntry, LanguageMode } from '../types/library';

interface BooksCatalogViewProps {
  books: BookEntry[];
  language: LanguageMode;
  completedBooks: number[];
  bookmarkedBooks: number[];
  onSelectBook: (bookId: number) => void;
}

type StatusFilter = 'all' | 'photo' | 'bookmarked' | 'completed' | 'unread';

const CATEGORIES: Array<'All' | BookCategory> = [
  'All',
  'Mindset & Psychology',
  'Habits & Productivity',
  'Wealth & Strategy',
  'Communication & Influence',
  'Philosophy & Wisdom',
];

export const BooksCatalogView: React.FC<BooksCatalogViewProps> = ({
  books,
  language,
  completedBooks,
  bookmarkedBooks,
  onSelectBook,
}) => {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [category, setCategory] = useState<'All' | BookCategory>('All');

  const showEn = language === 'both' || language === 'en';
  const showUr = language === 'both' || language === 'ur';

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return books.filter((book) => {
      if (statusFilter === 'photo' && !book.fromPhoto) return false;
      if (statusFilter === 'bookmarked' && !bookmarkedBooks.includes(book.id)) return false;
      if (statusFilter === 'completed' && !completedBooks.includes(book.id)) return false;
      if (statusFilter === 'unread' && completedBooks.includes(book.id)) return false;
      if (category !== 'All' && book.category !== category) return false;

      if (!q) return true;
      return (
        String(book.id).includes(q) ||
        book.titleEn.toLowerCase().includes(q) ||
        book.titleUr.includes(q) ||
        book.authorEn.toLowerCase().includes(q) ||
        book.authorUr.includes(q) ||
        book.overviewEn.toLowerCase().includes(q) ||
        book.overviewUr.includes(q)
      );
    });
  }, [books, query, statusFilter, category, bookmarkedBooks, completedBooks]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 dark:border-[#293337] pb-6">
        <div className="space-y-1.5">
          {showEn && (
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C2B2D] dark:text-[#F4EFE6]">
              Complete Library · 100 Books
            </h1>
          )}
          {showUr && (
            <h2
              dir="rtl"
              className="font-urdu-title text-2xl font-bold text-[#9A3412] dark:text-[#E59866]"
            >
              مکمل فہرستِ کتب (۰۰۱ تا ۱۰۰)
            </h2>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search books (English, اردو, Author)..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-[#161C1E] border border-stone-300 dark:border-[#344044] text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-[#1C2B2D] dark:focus:border-[#FCD34D]"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-[#EFECE3] dark:bg-[#161C1E] border border-stone-200 dark:border-[#293337] overflow-x-auto">
            {(
              [
                { id: 'all', label: `All (${books.length})` },
                { id: 'photo', label: 'Photo (30)' },
                { id: 'bookmarked', label: `Saved (${bookmarkedBooks.length})` },
                { id: 'completed', label: `Done (${completedBooks.length})` },
                { id: 'unread', label: 'Unread' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  statusFilter === tab.id
                    ? 'bg-[#1C2B2D] text-[#FAF7F0]'
                    : 'text-stone-700 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              category === cat
                ? 'bg-[#9A3412] text-white border-[#9A3412]'
                : 'bg-white/70 dark:bg-[#161C1E] border-stone-200 dark:border-[#293337] text-stone-700 dark:text-stone-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredBooks.length === 0 ? (
        <div className="py-16 text-center space-y-2 border border-dashed border-stone-300 dark:border-[#344044]">
          <p className="text-base font-medium text-stone-700 dark:text-stone-300">
            No books match your current search or filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setStatusFilter('all');
              setCategory('All');
            }}
            className="text-sm font-semibold text-[#9A3412] hover:underline cursor-pointer"
          >
            Reset search &amp; filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-stone-200 dark:divide-[#293337] border-y border-stone-200 dark:border-[#293337]">
          {filteredBooks.map((book) => {
            const isDone = completedBooks.includes(book.id);
            const isBookmarked = bookmarkedBooks.includes(book.id);
            return (
              <button
                key={book.id}
                type="button"
                onClick={() => onSelectBook(book.id)}
                className="w-full text-left py-5 px-2 sm:px-4 hover:bg-[#F3EFE6]/70 dark:hover:bg-[#161C1E]/90 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 group cursor-pointer"
              >
                <div className="flex items-start sm:items-center gap-4 flex-1 min-w-0">
                  <BookCoverMiniature book={book} size="sm" />

                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                      <span className="font-display font-bold text-[#9A3412] dark:text-[#E59866] tabular-nums">
                        BOOK {String(book.id).padStart(3, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{book.authorEn}</span>
                      <span aria-hidden="true">·</span>
                      <span>{book.category}</span>
                      {isDone && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                            <Check className="w-3.5 h-3.5" /> Finished
                          </span>
                        </>
                      )}
                      {isBookmarked && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-[#9A3412] dark:text-[#E59866] font-medium">
                            <Bookmark className="w-3.5 h-3.5 fill-current" /> Saved
                          </span>
                        </>
                      )}
                    </div>

                    {showEn && (
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-stone-900 dark:text-[#F4EFE6] group-hover:text-[#9A3412] dark:group-hover:text-[#FCD34D] transition-colors">
                        {book.titleEn}
                      </h3>
                    )}

                    {showUr && (
                      <p
                        dir="rtl"
                        className="font-urdu-title text-base sm:text-lg text-stone-700 dark:text-stone-300"
                      >
                        {book.titleUr}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-[#1C2B2D] dark:text-[#FCD34D] shrink-0">
                  <span>Open Book</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
