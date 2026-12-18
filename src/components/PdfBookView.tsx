import React, { useEffect, useRef, useState } from 'react';
import { Printer, Download, ZoomIn, ZoomOut, ArrowUp } from 'lucide-react';
import { BookCoverArt } from './BookCoverArt';
import { BOOK_META } from '../data/bookMeta';
import type { LanguageMode, PowerLaw } from '../types/powerBook';

interface PdfBookViewProps {
  laws: PowerLaw[];
  language: LanguageMode;
  onChangeLanguage: (lang: LanguageMode) => void;
  focusLawNumber?: number | null;
}

export const PdfBookView: React.FC<PdfBookViewProps> = ({
  laws,
  language,
  onChangeLanguage,
  focusLawNumber,
}) => {
  const [zoom, setZoom] = useState<number>(100);
  const [jumpTarget, setJumpTarget] = useState<string>('cover');
  const containerRef = useRef<HTMLDivElement | null>(null);

  const showEn = language === 'both' || language === 'en';
  const showUr = language === 'both' || language === 'ur';

  const scrollToSection = (id: string) => {
    setJumpTarget(id);
    const el = document.getElementById(`pdf-sec-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (focusLawNumber && focusLawNumber >= 1 && focusLawNumber <= laws.length) {
      const targetId = `law-${focusLawNumber}`;
      setJumpTarget(targetId);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(`pdf-sec-${targetId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [focusLawNumber, laws.length]);

  const handlePrintPdf = () => {
    window.print();
  };

  const handleDownloadOfflineHtml = () => {
    const htmlRows = laws
      .map(
        (law) => `
      <section class="page">
        <div class="running-head">THE 48 LAWS OF POWER · LAW ${law.roman}</div>
        <div class="law-kicker">LAW ${law.number} (${law.roman})</div>
        ${showEn ? `<h2>${law.titleEn}</h2>` : ''}
        ${showUr ? `<h2 class="urdu" dir="rtl">${law.titleUr}</h2>` : ''}
        <div class="box">
          ${showEn ? `<p><strong>Judgment:</strong> ${law.judgmentEn}</p>` : ''}
          ${showUr ? `<p class="urdu" dir="rtl"><strong>بنیادی اصول:</strong> ${law.judgmentUr}</p>` : ''}
        </div>
        ${showEn ? `<h3>Observance &amp; History: ${law.historicalCaseTitleEn}</h3><p>${law.historicalCaseEn}</p>` : ''}
        ${showUr ? `<h3 class="urdu" dir="rtl">تاریخی واقعہ: ${law.historicalCaseTitleUr}</h3><p class="urdu" dir="rtl">${law.historicalCaseUr}</p>` : ''}
        ${showEn ? `<h3>Keys to Power</h3><p>${law.keysToPowerEn}</p><ul>${law.tacticsEn.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''}
        ${showUr ? `<h3 class="urdu" dir="rtl">طاقت کی کلیدیں</h3><p class="urdu" dir="rtl">${law.keysToPowerUr}</p><ul class="urdu" dir="rtl">${law.tacticsUr.map((t) => `<li>${t}</li>`).join('')}</ul>` : ''}
        ${showEn ? `<p><strong>Reversal:</strong> ${law.reversalEn}</p>` : ''}
        ${showUr ? `<p class="urdu" dir="rtl"><strong>استثنا:</strong> ${law.reversalUr}</p>` : ''}
        <blockquote>
          ${showEn ? `<p>${law.quoteEn}</p>` : ''}
          ${showUr ? `<p class="urdu" dir="rtl">${law.quoteUr}</p>` : ''}
          <small>— ${law.quoteAuthor}</small>
        </blockquote>
        <div class="page-num">Page ${law.number + 4}</div>
      </section>`
      )
      .join('\n');

    const fullHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>The 48 Laws of Power — Complete Book</title>
<style>
  body { font-family: Georgia, serif; background: #FAF7F0; color: #1A1715; margin: 0; padding: 24px; line-height: 1.75; }
  .page { max-width: 820px; margin: 0 auto 36px auto; background: #fff; padding: 48px; border: 1px solid #e5dfd3; page-break-after: always; }
  .cover { background: #C44313; color: #C7C12D; text-align: center; padding: 72px 32px; }
  .spine { background: #1E0A4D; max-width: 300px; margin: 0 auto; padding: 40px 24px; border: 1px solid rgba(199,193,45,0.4); }
  .power-letters { font-size: 48px; letter-spacing: 6px; line-height: 1.35; font-weight: bold; margin: 24px 0; }
  h1, h2, h3 { color: #1E0A4D; }
  .urdu { font-family: "Noto Naskh Arabic", "Jameel Noori Nastaleeq", Tahoma, serif; line-height: 2; }
  .box { background: #F6F1E7; padding: 16px 20px; border: 1px solid #e2dacb; margin: 16px 0; }
  .running-head { font-size: 11px; letter-spacing: 2px; color: #78716c; border-bottom: 1px solid #e7e5e4; padding-bottom: 8px; margin-bottom: 24px; }
  .law-kicker { font-size: 12px; font-weight: bold; color: #C44313; letter-spacing: 2px; }
  .page-num { text-align: center; font-size: 12px; color: #78716c; margin-top: 28px; border-top: 1px solid #e7e5e4; padding-top: 10px; }
  blockquote { border-top: 1px solid #e7e5e4; border-bottom: 1px solid #e7e5e4; padding: 14px 0; text-align: center; font-style: italic; }
  @media print { body { background: #fff; padding: 0; } .page { border: none; margin: 0; padding: 16px; } }
</style>
</head>
<body>
  <section class="page cover">
    <div class="spine">
      <div>THE 48 LAWS OF</div>
      <div class="power-letters">P<br/>O<br/>W<br/>E<br/>R</div>
      <div>ROBERT GREENE · JOOST ELFFERS</div>
    </div>
  </section>
  ${htmlRows}
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `The-48-Laws-of-Power-${language}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const scaleFactor = zoom / 100;

  return (
    <div className="min-h-screen bg-[#2E2C36] text-stone-900">
      {/* PDF Viewer Utility Toolbar (Hidden when printing) */}
      <div className="no-print sticky top-[57px] z-30 bg-[#1F1D26] text-[#F4EFE6] border-b border-white/10 px-4 sm:px-6 py-2.5">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Left: Page Jump & Count */}
          <div className="flex items-center gap-3">
            <label htmlFor="pdf-jump" className="text-xs text-stone-300 whitespace-nowrap">
              Jump to:
            </label>
            <select
              id="pdf-jump"
              value={jumpTarget}
              onChange={(e) => scrollToSection(e.target.value)}
              className="bg-[#2D2A38] border border-white/15 text-xs text-white px-2.5 py-1.5 focus:outline-none focus:border-[#C7C12D]"
            >
              <option value="cover">Page 1 · Book Cover</option>
              <option value="title">Page 2 · Title Page</option>
              <option value="toc">Page 3 · Table of Contents</option>
              <option value="preface">Page 4 · Preface (دیباچہ)</option>
              {laws.map((law) => (
                <option key={law.number} value={`law-${law.number}`}>
                  Page {law.number + 4} · Law {law.number}: {law.titleEn.slice(0, 34)}
                </option>
              ))}
            </select>
            <span className="hidden sm:inline text-xs text-stone-400 tabular-nums">
              {laws.length + 4} Pages Total
            </span>
          </div>

          {/* Center: PDF Language Selector */}
          <div className="flex items-center gap-1 bg-[#2A2735] p-0.5 border border-white/10">
            {(
              [
                { id: 'both', label: 'EN + اردو' },
                { id: 'en', label: 'English' },
                { id: 'ur', label: 'اردو' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLanguage(opt.id)}
                className={`px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  language === opt.id
                    ? 'bg-[#C44313] text-white'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Right: Zoom & Real PDF Export */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1 border border-white/15 px-1.5 py-1">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(75, z - 10))}
                className="p-1 hover:text-[#C7C12D] cursor-pointer"
                aria-label="Zoom out PDF"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs tabular-nums w-11 text-center">{zoom}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(125, z + 10))}
                className="p-1 hover:text-[#C7C12D] cursor-pointer"
                aria-label="Zoom in PDF"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleDownloadOfflineHtml}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-white/20 hover:border-[#C7C12D] text-xs font-medium text-stone-100 cursor-pointer whitespace-nowrap shrink-0"
              title="Save complete offline book file"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Save Book File</span>
            </button>

            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#C7C12D] hover:bg-[#D7D13A] text-[#1E0A4D] text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Export / Print PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stacked A4 PDF Pages */}
      <div
        ref={containerRef}
        className="py-8 px-3 sm:px-6 flex flex-col items-center gap-8 print-only-container"
        style={{
          zoom: scaleFactor,
        }}
      >
        {/* PAGE 1: Full Book Cover */}
        <section
          id="pdf-sec-cover"
          className="pdf-page-sheet print-page-break w-full max-w-[794px] bg-[#C44313] overflow-hidden"
        >
          <div className="p-8 sm:p-14 flex items-center justify-center min-h-[1040px]">
            <div className="w-full max-w-[520px] shadow-2xl">
              <BookCoverArt showUrduSeal={showUr} className="w-full" />
            </div>
          </div>
        </section>

        {/* PAGE 2: Official Title Page */}
        <section
          id="pdf-sec-title"
          className="pdf-page-sheet print-page-break w-full max-w-[794px] min-h-[1040px] bg-[#FFFDFA] p-10 sm:p-16 flex flex-col justify-between text-center border border-stone-300"
        >
          <div className="text-xs tracking-[0.25em] uppercase text-stone-500">
            Complete Bilingual Folio · English &amp; Urdu
          </div>

          <div className="space-y-6 py-12">
            <div className="w-16 h-0.5 bg-[#C44313] mx-auto" />
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#1E0A4D] tracking-tight">
              {BOOK_META.titleEn}
            </h1>
            <h2 dir="rtl" className="font-urdu-title text-3xl sm:text-4xl font-bold text-[#C44313]">
              {BOOK_META.titleUr}
            </h2>
            <p className="font-serif-book text-base text-stone-600 max-w-md mx-auto pt-2">
              {BOOK_META.subtitleEn}
            </p>
            <p dir="rtl" className="font-urdu-body text-base text-stone-600 max-w-md mx-auto">
              {BOOK_META.subtitleUr}
            </p>
            <div className="w-16 h-0.5 bg-[#C44313] mx-auto" />
          </div>

          <div className="space-y-2 text-sm text-stone-700">
            <div className="font-display font-semibold tracking-widest uppercase text-[#1E0A4D]">
              {BOOK_META.authorsEn}
            </div>
            <div dir="rtl" className="font-urdu-body text-sm text-stone-600">
              {BOOK_META.authorsUr}
            </div>
            <div className="text-xs text-stone-400 pt-4 tabular-nums">Page 2</div>
          </div>
        </section>

        {/* PAGE 3: Table of Contents (All 48 Laws) */}
        <section
          id="pdf-sec-toc"
          className="pdf-page-sheet print-page-break w-full max-w-[794px] min-h-[1040px] bg-[#FFFDFA] p-8 sm:p-14 flex flex-col justify-between border border-stone-300"
        >
          <div className="space-y-5">
            <div className="flex items-baseline justify-between border-b border-stone-300 pb-3">
              <h2 className="font-display text-2xl font-bold text-[#1E0A4D]">
                Table of Contents · 48 Laws
              </h2>
              <span dir="rtl" className="font-urdu-title text-lg font-bold text-[#C44313]">
                فہرستِ ابواب
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 text-[11px] leading-snug">
              {laws.map((law) => (
                <button
                  key={law.number}
                  type="button"
                  onClick={() => scrollToSection(`law-${law.number}`)}
                  className="text-left py-1 border-b border-stone-100 hover:bg-stone-50 flex items-baseline justify-between gap-2 cursor-pointer"
                >
                  <span className="truncate">
                    <strong className="text-[#C44313] tabular-nums mr-1.5">
                      {String(law.number).padStart(2, '0')}.
                    </strong>
                    <span className="text-stone-800">{law.titleEn}</span>
                  </span>
                  <span className="text-stone-400 tabular-nums shrink-0">p.{law.number + 4}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="text-center text-xs text-stone-400 pt-6 border-t border-stone-200 tabular-nums">
            Page 3
          </div>
        </section>

        {/* PAGE 4: Preface */}
        <section
          id="pdf-sec-preface"
          className="pdf-page-sheet print-page-break w-full max-w-[794px] min-h-[1040px] bg-[#FFFDFA] p-10 sm:p-14 flex flex-col justify-between border border-stone-300"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-stone-500 border-b border-stone-200 pb-2">
              <span>{BOOK_META.titleEn}</span>
              <span>Preface</span>
            </div>

            <div className="space-y-2 text-center pb-4 border-b border-stone-200">
              {showEn && (
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E0A4D]">
                  {BOOK_META.prefaceTitleEn}
                </h2>
              )}
              {showUr && (
                <h3 dir="rtl" className="font-urdu-title text-xl font-bold text-[#C44313]">
                  {BOOK_META.prefaceTitleUr}
                </h3>
              )}
            </div>

            {showEn && (
              <div className="space-y-4 font-serif-book text-[14.5px] leading-[1.75] text-stone-800">
                {BOOK_META.prefaceParagraphsEn.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}

            {showUr && (
              <div dir="rtl" className="space-y-4 font-urdu-body text-[15.5px] text-stone-800 pt-2">
                {BOOK_META.prefaceParagraphsUr.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}
          </div>

          <div className="text-center text-xs text-stone-400 pt-6 border-t border-stone-200 tabular-nums">
            Page 4
          </div>
        </section>

        {/* PAGES 5 - 52: ALL 48 LAWS COMPLETE */}
        {laws.map((law) => (
          <section
            key={law.number}
            id={`pdf-sec-law-${law.number}`}
            className="pdf-page-sheet print-page-break w-full max-w-[794px] min-h-[1040px] bg-[#FFFDFA] p-8 sm:p-14 flex flex-col justify-between border border-stone-300"
          >
            <div className="space-y-6">
              {/* Running Folio Header */}
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-stone-500 border-b border-stone-200 pb-2">
                <span>THE 48 LAWS OF POWER</span>
                <span className="font-semibold text-[#C44313] tabular-nums">
                  LAW {law.number} · {law.roman}
                </span>
              </div>

              {/* Law Title */}
              <header className="space-y-2 border-b border-stone-200 pb-4">
                {showEn && (
                  <h2 className="font-display text-2xl font-bold text-[#1E0A4D] leading-snug">
                    Law {law.number}: {law.titleEn}
                  </h2>
                )}
                {showUr && (
                  <h3 dir="rtl" className="font-urdu-title text-xl font-bold text-[#C44313]">
                    {law.titleUr}
                  </h3>
                )}
              </header>

              {/* Judgment */}
              <div className="bg-[#F6F1E7] border border-stone-200 p-4 space-y-2.5 print-avoid-break">
                {showEn && (
                  <p className="font-serif-book text-[13.5px] leading-[1.68] text-stone-900">
                    <strong className="font-display uppercase tracking-wider text-xs text-[#1E0A4D] mr-1.5">
                      Judgment:
                    </strong>
                    {law.judgmentEn}
                  </p>
                )}
                {showUr && (
                  <p dir="rtl" className="font-urdu-body text-[14.5px] text-stone-900">
                    <strong className="text-[#C44313] ml-1.5">بنیادی اصول:</strong>
                    {law.judgmentUr}
                  </p>
                )}
              </div>

              {/* Historical Case */}
              <div className="space-y-2">
                {showEn && (
                  <div className="space-y-1">
                    <h4 className="font-display text-sm font-bold text-[#1E0A4D]">
                      Historical Case: {law.historicalCaseTitleEn}
                    </h4>
                    <p className="font-serif-book text-[13.5px] leading-[1.68] text-stone-800">
                      {law.historicalCaseEn}
                    </p>
                  </div>
                )}
                {showUr && (
                  <div dir="rtl" className="space-y-1 pt-1">
                    <h4 className="font-urdu-title text-sm font-bold text-[#C44313]">
                      تاریخی واقعہ: {law.historicalCaseTitleUr}
                    </h4>
                    <p className="font-urdu-body text-[14.5px] text-stone-800">
                      {law.historicalCaseUr}
                    </p>
                  </div>
                )}
              </div>

              {/* Keys to Power */}
              <div className="space-y-2 border-t border-stone-200 pt-4">
                {showEn && (
                  <div className="space-y-1.5">
                    <h4 className="font-display text-sm font-bold text-[#1E0A4D]">
                      Keys to Power
                    </h4>
                    <p className="font-serif-book text-[13.5px] leading-[1.68] text-stone-800">
                      {law.keysToPowerEn}
                    </p>
                    <ul className="space-y-1 text-[13px] font-serif-book text-stone-700 pl-4 list-disc">
                      {law.tacticsEn.map((t, idx) => (
                        <li key={idx}>{t}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {showUr && (
                  <div dir="rtl" className="space-y-1.5 pt-2">
                    <h4 className="font-urdu-title text-sm font-bold text-[#C44313]">
                      طاقت کی کلیدیں
                    </h4>
                    <p className="font-urdu-body text-[14.5px] text-stone-800">
                      {law.keysToPowerUr}
                    </p>
                    <ul className="space-y-1 text-[13.5px] font-urdu-body text-stone-700 pr-4 list-disc">
                      {law.tacticsUr.map((t, idx) => (
                        <li key={idx}>{t}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Reversal & Quote */}
              <div className="space-y-2 border-t border-stone-200 pt-3 print-avoid-break">
                {showEn && (
                  <p className="font-serif-book text-[13px] leading-[1.6] text-stone-700">
                    <strong className="text-stone-900">Reversal:</strong> {law.reversalEn}
                  </p>
                )}
                {showUr && (
                  <p dir="rtl" className="font-urdu-body text-[14px] text-stone-700">
                    <strong className="text-stone-900">استثنا:</strong> {law.reversalUr}
                  </p>
                )}
                <div className="pt-2 text-center text-xs italic font-serif-book text-stone-600">
                  {showEn && <div>{law.quoteEn}</div>}
                  {showUr && (
                    <div dir="rtl" className="font-urdu-body not-italic text-[#1E0A4D] mt-1">
                      {law.quoteUr}
                    </div>
                  )}
                  <div className="text-[11px] uppercase tracking-wider text-stone-400 mt-1">
                    — {law.quoteAuthor}
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center text-xs text-stone-400 pt-4 border-t border-stone-200 tabular-nums">
              Page {law.number + 4} of {laws.length + 4}
            </div>
          </section>
        ))}

        {/* Floating Scroll to Top inside PDF */}
        <button
          type="button"
          onClick={() => scrollToSection('cover')}
          className="no-print fixed bottom-5 right-5 z-30 inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1E0A4D] text-[#C7C12D] border border-[#C7C12D]/40 text-xs font-semibold shadow-lg hover:bg-[#2B106B] cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>Cover</span>
        </button>
      </div>
    </div>
  );
};
