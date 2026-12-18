import React from 'react';
import { BookOpen, FileText, ArrowRight, Bookmark, Github } from 'lucide-react';
import { BookCoverArt } from './BookCoverArt';
import { BOOK_META } from '../data/bookMeta';
import type { LanguageMode, PowerLaw } from '../types/powerBook';

interface CoverShowcaseViewProps {
  language: LanguageMode;
  laws: PowerLaw[];
  readLaws: number[];
  bookmarkedLaws: number[];
  lastLawNumber: number;
  onStartReading: (lawNumber: number) => void;
  onOpenIndex: () => void;
  onOpenPdf: () => void;
  onOpenGitHub: () => void;
}

export const CoverShowcaseView: React.FC<CoverShowcaseViewProps> = ({
  language,
  laws,
  readLaws,
  bookmarkedLaws,
  lastLawNumber,
  onStartReading,
  onOpenIndex,
  onOpenPdf,
  onOpenGitHub,
}) => {
  const showEn = language === 'both' || language === 'en';
  const showUr = language === 'both' || language === 'ur';
  const progressPercent = Math.round((readLaws.length / laws.length) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-12">
      {/* 2-Column Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Left: Authentic Hardcover Showcase */}
        <div className="lg:col-span-5 flex items-center justify-center bg-[#F2ECE0] dark:bg-[#19132B] border border-stone-200/80 dark:border-[#2E2648] p-6 sm:p-10">
          <div className="w-full max-w-[320px] book-folio-shadow transition-transform duration-300 hover:-translate-y-1">
            <BookCoverArt showUrduSeal={showUr} className="w-full" />
          </div>
        </div>

        {/* Right: Editorial Dossier & Primary Actions */}
        <div className="lg:col-span-7 flex flex-col justify-between py-2 space-y-8">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider uppercase text-stone-500 dark:text-stone-400">
              <span>{BOOK_META.authorsEn}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">48 Complete Laws</span>
              <span aria-hidden="true">·</span>
              <span>English &amp; Urdu</span>
            </div>

            {showEn && (
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1E0A4D] dark:text-[#F4EFE6] leading-[1.12] [text-wrap:balance]">
                {BOOK_META.titleEn}
              </h1>
            )}

            {showUr && (
              <h2
                dir="rtl"
                className="font-urdu-title text-2xl sm:text-4xl font-bold text-[#C44313] dark:text-[#E87042]"
              >
                {BOOK_META.titleUr}
              </h2>
            )}

            <div className="border-t border-stone-200 dark:border-[#2D2546] pt-5 space-y-3">
              {showEn && (
                <p className="font-serif-book text-base sm:text-lg text-stone-700 dark:text-stone-300 leading-relaxed max-w-2xl">
                  {BOOK_META.subtitleEn}. Study every law in depth with its core judgment, historical case study, strategic keys, and reversal—seamlessly readable in English, Urdu, or side-by-side bilingual layout.
                </p>
              )}
              {showUr && (
                <p
                  dir="rtl"
                  className="font-urdu-body text-base sm:text-lg text-stone-700 dark:text-stone-300"
                >
                  یہ مکمل کتاب انگریزی اور اردو دونوں زبانوں میں دستیاب ہے۔ ہر قانون کے ساتھ اس کا بنیادی اصول، مستند تاریخی واقعہ، طاقت کی عملی کلیدیں اور استثنا شامل ہے—اور پوری کتاب مکمل پی ڈی ایف کی صورت میں بھی محفوظ کی جا سکتی ہے۔
                </p>
              )}
            </div>
          </div>

          {/* Reading Progress & Primary CTAs */}
          <div className="space-y-6 pt-2">
            <div className="bg-[#F3EDE0]/80 dark:bg-[#19132B] border border-stone-200 dark:border-[#2E2648] p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between text-xs sm:text-sm text-stone-600 dark:text-stone-300">
                <span className="font-medium">
                  Reading Progress · {readLaws.length} of {laws.length} Laws Read
                </span>
                <span className="tabular-nums font-semibold text-[#1E0A4D] dark:text-[#D9D23C]">
                  {progressPercent}%
                </span>
              </div>
              <div className="h-1.5 w-full bg-stone-200 dark:bg-[#2A2242] overflow-hidden">
                <div
                  className="h-full bg-[#C44313] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 pt-1">
                <span>Bookmarked: {bookmarkedLaws.length} laws</span>
                <span>Current Chapter: Law {lastLawNumber}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onStartReading(lastLawNumber || 1)}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#1E0A4D] hover:bg-[#2B106B] text-[#F4EFE6] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4 text-[#C7C12D]" />
                <span>
                  {readLaws.length > 0 ? `Continue Law ${lastLawNumber}` : 'Start Reading Book'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenPdf}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#C44313] hover:bg-[#AD380E] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4" />
                <span>Open Complete PDF Edition</span>
              </button>

              <button
                type="button"
                onClick={onOpenIndex}
                className="inline-flex items-center gap-2 px-5 py-3 border border-stone-300 dark:border-[#392F57] hover:bg-stone-100 dark:hover:bg-[#1E1734] text-stone-800 dark:text-stone-200 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Bookmark className="w-4 h-4" />
                <span>Browse All 48 Laws</span>
              </button>

              <button
                type="button"
                onClick={onOpenGitHub}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#1E0A4D] dark:border-[#C7C12D] hover:bg-[#1E0A4D] hover:text-[#C7C12D] dark:hover:bg-[#C7C12D] dark:hover:text-[#1E0A4D] text-[#1E0A4D] dark:text-[#C7C12D] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Token &amp; Build App</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Preface / دیباچہ Section */}
      <section className="border-t border-stone-200 dark:border-[#2D2546] pt-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          {showEn && (
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E0A4D] dark:text-[#F4EFE6]">
              {BOOK_META.prefaceTitleEn}
            </h2>
          )}
          {showUr && (
            <h2
              dir="rtl"
              className="font-urdu-title text-xl sm:text-2xl font-bold text-[#C44313] dark:text-[#E87042]"
            >
              {BOOK_META.prefaceTitleUr}
            </h2>
          )}
        </div>

        <div
          className={`grid gap-8 ${
            language === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-3xl'
          }`}
        >
          {showEn && (
            <div className="space-y-4 font-serif-book text-[16px] leading-[1.8] text-stone-800 dark:text-stone-200">
              {BOOK_META.prefaceParagraphsEn.map((para, idx) => (
                <p
                  key={idx}
                  className={
                    idx === 0
                      ? 'first-letter:text-5xl first-letter:font-display first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#C44313]'
                      : ''
                  }
                >
                  {para}
                </p>
              ))}
            </div>
          )}

          {showUr && (
            <div
              dir="rtl"
              className="space-y-4 font-urdu-body text-[17px] text-stone-800 dark:text-stone-200"
            >
              {BOOK_META.prefaceParagraphsUr.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          )}
        </div>

        {/* Epigram */}
        <blockquote className="border-y border-stone-200 dark:border-[#2D2546] py-6 my-4 text-center space-y-2">
          {showEn && (
            <p className="font-serif-book italic text-lg sm:text-xl text-stone-800 dark:text-stone-200 max-w-3xl mx-auto">
              “{BOOK_META.quoteEn}”
            </p>
          )}
          {showUr && (
            <p
              dir="rtl"
              className="font-urdu-body text-base sm:text-lg text-[#1E0A4D] dark:text-[#D9D23C] max-w-3xl mx-auto"
            >
              ’’{BOOK_META.quoteUr}‘‘
            </p>
          )}
          <footer className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 pt-1">
            — {BOOK_META.quoteAuthor}
          </footer>
        </blockquote>
      </section>

      {/* Quick Jump Preview of Key Laws */}
      <section className="border-t border-stone-200 dark:border-[#2D2546] pt-10 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1E0A4D] dark:text-[#F4EFE6]">
            Quick Jump · All 48 Laws
          </h3>
          <button
            type="button"
            onClick={onOpenIndex}
            className="text-sm font-semibold text-[#C44313] hover:underline cursor-pointer whitespace-nowrap shrink-0"
          >
            Full Detailed Index →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2.5">
          {laws.map((law) => {
            const isRead = readLaws.includes(law.number);
            const isBookmarked = bookmarkedLaws.includes(law.number);
            return (
              <button
                key={law.number}
                type="button"
                onClick={() => onStartReading(law.number)}
                className={`p-3 text-left border transition-colors cursor-pointer ${
                  isRead
                    ? 'bg-[#1E0A4D] text-[#F4EFE6] border-[#1E0A4D]'
                    : 'bg-white/70 dark:bg-[#19132B] hover:border-[#C44313] border-stone-200 dark:border-[#2E2648] text-stone-800 dark:text-stone-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
                  <span>Law {law.number}</span>
                  {isBookmarked && (
                    <span className="text-[#C7C12D]" aria-label="Bookmarked">
                      ★
                    </span>
                  )}
                </div>
                <div className="text-[11px] opacity-80 truncate mt-1">
                  {language === 'ur' ? law.titleUr.replace(/^قانون\s+[۰-۹0-9]+:\s*/, '') : law.titleEn}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
