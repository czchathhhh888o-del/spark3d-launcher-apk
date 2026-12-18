import React, { useState, useMemo } from 'react';
import { Search, Bookmark, Check, ArrowRight } from 'lucide-react';
import type { LanguageMode, PowerLaw } from '../types/powerBook';

interface IndexCatalogViewProps {
  laws: PowerLaw[];
  language: LanguageMode;
  readLaws: number[];
  bookmarkedLaws: number[];
  onSelectLaw: (lawNumber: number) => void;
}

type IndexFilter = 'all' | 'bookmarked' | 'unread' | 'read';

export const IndexCatalogView: React.FC<IndexCatalogViewProps> = ({
  laws,
  language,
  readLaws,
  bookmarkedLaws,
  onSelectLaw,
}) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<IndexFilter>('all');

  const showEn = language === 'both' || language === 'en';
  const showUr = language === 'both' || language === 'ur';

  const filteredLaws = useMemo(() => {
    const q = query.trim().toLowerCase();
    return laws.filter((law) => {
      if (filter === 'bookmarked' && !bookmarkedLaws.includes(law.number)) return false;
      if (filter === 'read' && !readLaws.includes(law.number)) return false;
      if (filter === 'unread' && readLaws.includes(law.number)) return false;
      if (!q) return true;
      return (
        String(law.number).includes(q) ||
        law.roman.toLowerCase().includes(q) ||
        law.titleEn.toLowerCase().includes(q) ||
        law.titleUr.includes(q) ||
        law.judgmentEn.toLowerCase().includes(q) ||
        law.judgmentUr.includes(q) ||
        law.historicalCaseTitleEn.toLowerCase().includes(q) ||
        law.historicalCaseTitleUr.includes(q)
      );
    });
  }, [laws, query, filter, bookmarkedLaws, readLaws]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 dark:border-[#2D2546] pb-6">
        <div className="space-y-1.5">
          {showEn && (
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1E0A4D] dark:text-[#F4EFE6]">
              Complete Index · 48 Laws
            </h1>
          )}
          {showUr && (
            <h2
              dir="rtl"
              className="font-urdu-title text-2xl font-bold text-[#C44313] dark:text-[#E87042]"
            >
              مکمل فہرستِ قوانین (۱ تا ۴۸)
            </h2>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search Input */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search laws (English or اردو)..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white dark:bg-[#19132B] border border-stone-300 dark:border-[#342A50] text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-[#1E0A4D] dark:focus:border-[#C7C12D]"
            />
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex items-center gap-1 p-1 bg-[#EFE9DC] dark:bg-[#19132B] border border-stone-200 dark:border-[#2E2648]">
            {(
              [
                { id: 'all', label: `All (${laws.length})` },
                { id: 'bookmarked', label: `Saved (${bookmarkedLaws.length})` },
                { id: 'read', label: `Read (${readLaws.length})` },
                { id: 'unread', label: 'Unread' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  filter === tab.id
                    ? 'bg-[#1E0A4D] text-[#F4EFE6]'
                    : 'text-stone-700 dark:text-stone-300 hover:text-[#1E0A4D] dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredLaws.length === 0 ? (
        <div className="py-16 text-center space-y-2 border border-dashed border-stone-300 dark:border-[#342A50]">
          <p className="text-base font-medium text-stone-700 dark:text-stone-300">
            No laws match your current search or filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setFilter('all');
            }}
            className="text-sm font-semibold text-[#C44313] hover:underline cursor-pointer"
          >
            Reset search &amp; filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-stone-200 dark:divide-[#2D2546] border-y border-stone-200 dark:border-[#2D2546]">
          {filteredLaws.map((law) => {
            const isRead = readLaws.includes(law.number);
            const isBookmarked = bookmarkedLaws.includes(law.number);
            return (
              <button
                key={law.number}
                type="button"
                onClick={() => onSelectLaw(law.number)}
                className="w-full text-left py-5 px-2 sm:px-4 hover:bg-[#F3EDE0]/70 dark:hover:bg-[#19132B]/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 group cursor-pointer"
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                    <span className="font-display font-bold text-[#C44313] dark:text-[#E87042] tabular-nums">
                      LAW {String(law.number).padStart(2, '0')} ({law.roman})
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{law.historicalCaseTitleEn}</span>
                    {isRead && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#1E0A4D] dark:text-[#C7C12D] font-medium">
                          <Check className="w-3.5 h-3.5" /> Read
                        </span>
                      </>
                    )}
                    {isBookmarked && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#C44313] dark:text-[#E87042] font-medium">
                          <Bookmark className="w-3.5 h-3.5 fill-current" /> Bookmarked
                        </span>
                      </>
                    )}
                  </div>

                  {showEn && (
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-stone-900 dark:text-[#F4EFE6] group-hover:text-[#1E0A4D] dark:group-hover:text-[#C7C12D] transition-colors">
                      {law.titleEn}
                    </h3>
                  )}

                  {showUr && (
                    <p
                      dir="rtl"
                      className="font-urdu-title text-base sm:text-lg text-stone-700 dark:text-stone-300"
                    >
                      {law.titleUr}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-[#1E0A4D] dark:text-[#C7C12D] shrink-0">
                  <span>Open Chapter</span>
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
