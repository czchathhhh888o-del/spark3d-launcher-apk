import React from 'react';

interface BookCoverArtProps {
  compact?: boolean;
  showUrduSeal?: boolean;
  className?: string;
}

export const BookCoverArt: React.FC<BookCoverArtProps> = ({
  compact = false,
  showUrduSeal = false,
  className = '',
}) => {
  return (
    <div
      className={`relative select-none overflow-hidden bg-[#C44313] book-cloth-grain ${className}`}
      style={{ aspectRatio: '2 / 3' }}
      aria-label="The 48 Laws of Power Book Cover"
    >
      {/* Left spine groove shadow for hardcover realism */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-black/10 to-transparent z-20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 left-[11px] w-[1px] bg-white/15 z-20"
        aria-hidden="true"
      />

      {/* Serrated Gold Starburst Seal matching the real cover */}
      <div
        className={`absolute z-10 ${
          compact ? 'top-3 left-3 w-12 h-12' : 'top-5 left-5 sm:top-7 sm:left-6 w-20 h-20 sm:w-24 sm:h-24'
        }`}
      >
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          <polygon
            points={Array.from({ length: 36 })
              .map((_, i) => {
                const angle = (i * Math.PI * 2) / 36;
                const r = i % 2 === 0 ? 56 : 49;
                const x = 60 + r * Math.cos(angle);
                const y = 60 + r * Math.sin(angle);
                return `${x.toFixed(1)},${y.toFixed(1)}`;
              })
              .join(' ')}
            fill="#C7C12D"
            stroke="#9C951A"
            strokeWidth="1.5"
          />
          <circle cx="60" cy="60" r="41" fill="none" stroke="#1E0A4D" strokeWidth="1.4" />
          <rect
            x="4"
            y="43"
            width="112"
            height="34"
            rx="14"
            fill="#C7C12D"
            stroke="#1E0A4D"
            strokeWidth="1.6"
          />
          <text
            x="60"
            y="57"
            textAnchor="middle"
            fill="#1E0A4D"
            fontFamily="Cinzel, Georgia, serif"
            fontSize="8.8"
            fontWeight="700"
            letterSpacing="0.5"
          >
            INTERNATIONAL
          </text>
          <text
            x="60"
            y="70"
            textAnchor="middle"
            fill="#1E0A4D"
            fontFamily="Cinzel, Georgia, serif"
            fontSize="8.8"
            fontWeight="700"
            letterSpacing="0.6"
          >
            BESTSELLER
          </text>
        </svg>
      </div>

      {/* Central Royal Indigo Vertical Band */}
      <div
        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[38%] bg-[#1E0A4D] flex flex-col items-center justify-between border-x border-[#C7C12D]/25 shadow-[inset_0_0_24px_rgba(0,0,0,0.45)]"
        style={{ padding: compact ? '12px 4px' : '22px 8px' }}
      >
        <div
          className={`font-display text-center tracking-[0.2em] text-[#C7C12D] font-semibold uppercase ${
            compact ? 'text-[7px]' : 'text-[10px] sm:text-xs'
          }`}
        >
          THE 48 LAWS OF
        </div>

        {/* Vertical P O W E R */}
        <div
          className={`flex flex-col items-center justify-center font-display font-bold text-[#C7C12D] leading-none ${
            compact ? 'gap-2 text-2xl' : 'gap-3 sm:gap-4 text-4xl sm:text-5xl md:text-[3.35rem]'
          }`}
        >
          <span>P</span>
          <span>O</span>
          <span>W</span>
          <span>E</span>
          <span>R</span>
        </div>

        {/* Author Credits */}
        <div className="flex flex-col items-center gap-1 text-center">
          <div
            className={`font-display tracking-[0.18em] text-[#C7C12D] font-semibold ${
              compact ? 'text-[6px]' : 'text-[9px] sm:text-[11px]'
            }`}
          >
            ROBERT GREENE
          </div>
          <div
            className={`font-display tracking-[0.16em] text-[#C7C12D]/90 ${
              compact ? 'text-[5.5px]' : 'text-[8px] sm:text-[10px]'
            }`}
          >
            JOOST ELFFERS
          </div>
        </div>
      </div>

      {/* Optional subtle Urdu edition emblem at bottom-right when bilingual */}
      {showUrduSeal && (
        <div
          dir="rtl"
          className="absolute bottom-4 right-3 sm:bottom-6 sm:right-4 bg-[#1E0A4D]/90 text-[#C7C12D] px-2.5 py-1 border border-[#C7C12D]/40 text-[11px] sm:text-xs font-urdu-body"
        >
          اردو · انگلش ایڈیشن
        </div>
      )}
    </div>
  );
};
