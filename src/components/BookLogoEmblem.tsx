import React from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import type { BookEntry, BookSymbol, LanguageMode } from '../types/library';

interface BookSymbolGlyphProps {
  symbol: BookSymbol;
  color: string;
  size?: number;
}

export const BookSymbolGlyph: React.FC<BookSymbolGlyphProps> = ({
  symbol,
  color,
  size = 28,
}) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 36 36',
    fill: 'none',
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (symbol) {
    case 'sun':
      return (
        <svg {...common}>
          <circle cx="18" cy="18" r="6.5" />
          <path d="M18 4v4M18 28v4M4 18h4M28 18h4M8.1 8.1l2.8 2.8M25.1 25.1l2.8 2.8M27.9 8.1l-2.8 2.8M10.9 25.1l-2.8 2.8" />
        </svg>
      );
    case 'compass':
      return (
        <svg {...common}>
          <circle cx="18" cy="18" r="12" />
          <polygon points="22.5,13.5 19.5,19.5 13.5,22.5 16.5,16.5" fill={color} fillOpacity="0.2" />
          <circle cx="18" cy="18" r="1.4" fill={color} />
        </svg>
      );
    case 'brain':
      return (
        <svg {...common}>
          <path d="M18 8c-3.5 0-6 2.3-6 5.3-2 .6-3.3 2.3-3.3 4.4 0 2 1.2 3.7 3 4.4-.2 2.7 2 5 4.8 5h1.5V8Z" />
          <path d="M18 8c3.5 0 6 2.3 6 5.3 2 .6 3.3 2.3 3.3 4.4 0 2-1.2 3.7-3 4.4.2 2.7-2 5-4.8 5H18V8Z" />
          <path d="M14 14.5h2M20 14.5h2M13.5 19.5h2.5M20 19.5h2.5" />
        </svg>
      );
    case 'coin':
      return (
        <svg {...common}>
          <circle cx="18" cy="18" r="11.5" />
          <circle cx="18" cy="18" r="7.5" strokeDasharray="2 2" />
          <path d="M18 12v12M15.2 14.8c0-1.2 1.2-2 2.8-2s2.8.8 2.8 2c0 2.5-5.6 1.5-5.6 4.4 0 1.2 1.2 2 2.8 2s2.8-.8 2.8-2" />
        </svg>
      );
    case 'flame':
      return (
        <svg {...common}>
          <path
            d="M18.5 5.5c1.5 4.5-3 6.5-3 10.5 0 2 1.2 3.3 2.8 3.3 1.8 0 3.2-1.5 3.2-4 3 2.3 4.5 5.3 4.5 8.2 0 4.5-3.6 7.5-8 7.5s-8-3-8-7.5c0-4.6 3.5-8 8.5-18Z"
            fill={color}
            fillOpacity="0.14"
          />
        </svg>
      );
    case 'hourglass':
      return (
        <svg {...common}>
          <path d="M10 6h16M10 30h16" />
          <path d="M12 6c0 6 6 8 6 12s-6 6-6 12h12c0-6-6-8-6-12s6-6 6-12Z" />
        </svg>
      );
    case 'crown':
      return (
        <svg {...common}>
          <path
            d="M6.5 26 5 12l7.5 6L18 9l5.5 9L31 12l-1.5 14H6.5Z"
            fill={color}
            fillOpacity="0.16"
          />
          <path d="M7 29h22" />
        </svg>
      );
    case 'leaf':
      return (
        <svg {...common}>
          <path d="M29 7C17 7 9 14 9 25c0 1.5.3 3 .8 4.2C21 29.5 29 21 29 7Z" />
          <path d="M8 29c4-4 10-10 17-17" />
        </svg>
      );
    case 'chess':
      return (
        <svg {...common}>
          <path d="M12 29h12M13 25h10l-1.5-10h-7L13 25Z" />
          <path d="M13 15V9h2.5v2.5h5V9H23v6" />
        </svg>
      );
    case 'owl':
      return (
        <svg {...common}>
          <path d="M10 12c0-3 3.5-5 8-5s8 2 8 5v9c0 5-3.5 8-8 8s-8-3-8-8v-9Z" />
          <circle cx="14.5" cy="14.5" r="2.2" />
          <circle cx="21.5" cy="14.5" r="2.2" />
          <path d="m18 17.5-1.5 2h3L18 17.5Z" />
        </svg>
      );
    case 'mountain':
      return (
        <svg {...common}>
          <path d="m4 27 9.5-14.5L20 22l4.5-6.5L32 27H4Z" fill={color} fillOpacity="0.14" />
          <path d="m11 16.5 2.5 1.8 2.2-1.5" />
        </svg>
      );
    case 'wave':
      return (
        <svg {...common}>
          <path d="M5 14c3.5-3 6.5-3 10 0s6.5 3 10 0 4.5-1.5 6 0" />
          <path d="M5 20c3.5-3 6.5-3 10 0s6.5 3 10 0 4.5-1.5 6 0" />
          <path d="M5 26c3.5-3 6.5-3 10 0s6.5 3 10 0 4.5-1.5 6 0" />
        </svg>
      );
    case 'spark':
      return (
        <svg {...common}>
          <path
            d="M18 4.5 20.8 14.2 30.5 17 20.8 19.8 18 29.5 15.2 19.8 5.5 17 15.2 14.2 18 4.5Z"
            fill={color}
            fillOpacity="0.16"
          />
        </svg>
      );
    case 'key':
      return (
        <svg {...common}>
          <circle cx="12.5" cy="18" r="5" />
          <path d="M17.5 18H30v4M25 18v3" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <path
            d="M18 5.5 28 9.5v7.8c0 6.5-4.3 11.2-10 13.2-5.7-2-10-6.7-10-13.2V9.5L18 5.5Z"
            fill={color}
            fillOpacity="0.14"
          />
          <path d="M18 11v12M13 16.5h10" />
        </svg>
      );
    case 'lotus':
      return (
        <svg {...common}>
          <path d="M18 7c3 4.5 3.5 9.5 0 14-3.5-4.5-3-9.5 0-14Z" />
          <path d="M18 21c4.5-1.5 8-5 9-10-4.5 1-7.5 4.5-9 10Z" />
          <path d="M18 21c-4.5-1.5-8-5-9-10 4.5 1 7.5 4.5 9 10Z" />
          <path d="M8 26.5c6 1.5 14 1.5 20 0" />
        </svg>
      );
    case 'prism':
      return (
        <svg {...common}>
          <polygon points="18,6 30,27 6,27" fill={color} fillOpacity="0.12" />
          <path d="M18 6v21M6 27l12-8.5L30 27" />
        </svg>
      );
    case 'book':
    default:
      return (
        <svg {...common}>
          <path d="M6.5 9.5c3.5-1 7.5-.5 11.5 2 4-2.5 8-3 11.5-2v17c-3.5-1-7.5-.5-11.5 2-4-2.5-8-3-11.5-2v-17Z" />
          <path d="M18 11.5v17" />
        </svg>
      );
  }
};

interface BookCoverMiniatureProps {
  book: BookEntry;
  size?: 'sm' | 'md' | 'lg';
}

export const BookCoverMiniature: React.FC<BookCoverMiniatureProps> = ({
  book,
  size = 'md',
}) => {
  const dimensions =
    size === 'sm'
      ? 'w-14 h-20 p-1.5'
      : size === 'lg'
        ? 'w-44 h-60 p-4'
        : 'w-24 h-34 p-2.5';

  const glyphSize = size === 'sm' ? 16 : size === 'lg' ? 42 : 24;

  return (
    <div
      className={`${dimensions} relative flex flex-col justify-between shrink-0 select-none overflow-hidden border border-black/15 book-cloth-grain`}
      style={{
        backgroundColor: book.coverBg,
        color: book.coverText,
        boxShadow: 'inset 4px 0 8px rgba(0,0,0,0.12), 0 4px 10px rgba(0,0,0,0.12)',
      }}
    >
      {/* Spine fold crease */}
      <div
        className="absolute inset-y-0 left-1.5 w-[1px] opacity-25"
        style={{ backgroundColor: book.coverText }}
        aria-hidden="true"
      />

      {/* Top Accent Hairline & Number */}
      <div className="flex items-center justify-between text-[9px] font-bold tracking-wider tabular-nums opacity-85">
        <span>{String(book.id).padStart(3, '0')}</span>
        <span
          className="w-2.5 h-0.5"
          style={{ backgroundColor: book.coverAccent }}
          aria-hidden="true"
        />
      </div>

      {/* Center Book Emblem Logo */}
      <div className="flex items-center justify-center my-auto">
        <div
          className="rounded-full flex items-center justify-center border"
          style={{
            borderColor: `${book.coverAccent}66`,
            padding: size === 'sm' ? '4px' : size === 'lg' ? '12px' : '7px',
          }}
        >
          <BookSymbolGlyph
            symbol={book.symbol}
            color={book.coverAccent}
            size={glyphSize}
          />
        </div>
      </div>

      {/* Bottom Title Strip */}
      <div className="space-y-0.5">
        <div
          className={`font-display font-bold leading-tight line-clamp-2 ${
            size === 'sm'
              ? 'text-[7px]'
              : size === 'lg'
                ? 'text-xs'
                : 'text-[9px]'
          }`}
        >
          {book.titleEn}
        </div>
        {size !== 'sm' && (
          <div className="text-[8px] opacity-75 truncate">{book.authorEn}</div>
        )}
      </div>
    </div>
  );
};

interface BookEndColophonProps {
  book: BookEntry;
  language: LanguageMode;
  isCompleted: boolean;
  hasNext: boolean;
  onToggleComplete: () => void;
  onNextBook: () => void;
}

export const BookEndColophon: React.FC<BookEndColophonProps> = ({
  book,
  language,
  isCompleted,
  hasNext,
  onToggleComplete,
  onNextBook,
}) => {
  const showEn = language === 'both' || language === 'en';
  const showUr = language === 'both' || language === 'ur';

  return (
    <section
      className="border border-stone-300 dark:border-[#344044] p-6 sm:p-8 text-center space-y-5"
      style={{
        background: `linear-gradient(180deg, ${book.coverBg}14 0%, transparent 100%)`,
      }}
    >
      {/* End-of-Book Bespoke Emblem Seal */}
      <div className="flex flex-col items-center gap-3">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center border-2"
          style={{
            backgroundColor: book.coverBg,
            borderColor: book.coverAccent,
          }}
        >
          <BookSymbolGlyph symbol={book.symbol} color={book.coverAccent} size={36} />
        </div>

        <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#9A3412] dark:text-[#E07A5F] tabular-nums">
          End of Book {String(book.id).padStart(3, '0')} · Colophon Seal
        </div>
      </div>

      <div className="space-y-2 max-w-xl mx-auto">
        {showEn && (
          <h4 className="font-display text-xl sm:text-2xl font-bold text-stone-900 dark:text-[#F4EFE6]">
            {book.titleEn} — Completed
          </h4>
        )}
        {showUr && (
          <h4
            dir="rtl"
            className="font-urdu-title text-xl font-bold text-[#9A3412] dark:text-[#E59866]"
          >
            اختتامِ کتاب: {book.titleUr}
          </h4>
        )}

        {showEn && (
          <p className="font-serif-book italic text-sm sm:text-base text-stone-600 dark:text-stone-300 pt-1">
            {book.endSealEn}
          </p>
        )}
        {showUr && (
          <p
            dir="rtl"
            className="font-urdu-body text-sm sm:text-base text-stone-600 dark:text-stone-300"
          >
            {book.endSealUr}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onToggleComplete}
          className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            isCompleted
              ? 'bg-[#1C2B2D] text-[#F4EFE6] border-[#1C2B2D]'
              : 'border-stone-400 dark:border-[#46555A] text-stone-800 dark:text-stone-200 hover:border-[#1C2B2D]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? 'Book Completed (مکمل شدہ)' : 'Mark Book Finished'}</span>
        </button>

        {hasNext && (
          <button
            type="button"
            onClick={onNextBook}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#9A3412] hover:bg-[#7C2D12] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Open Next Book ({String(book.id + 1).padStart(3, '0')})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </section>
  );
};
