import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, Volume2, XCircle } from 'lucide-react';
import { speakEnglish } from '../../lib/speechEngine';
import type { BookPageData } from '../../types/book';
import { SilentText } from './SilentText';

interface PronunciationViewProps {
  data: NonNullable<BookPageData['pronunciationMaster']>;
  highlightSilent: boolean;
  showTranslations: boolean;
  speechRate: 0.75 | 1;
  onInspectWord: (word: string) => void;
}

export const PronunciationMasterView: React.FC<PronunciationViewProps> = ({
  data,
  highlightSilent,
  showTranslations,
  speechRate,
  onInspectWord,
}) => {
  const [activeTabId, setActiveTabId] = useState(data.sections[0]?.id || '');
  const [quizPicked, setQuizPicked] = useState<Record<string, number>>({});
  const [heroError, setHeroError] = useState(false);

  const activeSection =
    data.sections.find((s) => s.id === activeTabId) || data.sections[0];

  return (
    <div className="space-y-5">
      {data.heroImage && !heroError && (
        <div className="rounded-xl overflow-hidden border border-[#CBD5E1] dark:border-[#2A303B] bg-white dark:bg-[#101520]">
          <div className="bg-[#FFFDF7] dark:bg-[#141925] p-2.5 sm:p-3">
            <img
              src={data.heroImage}
              alt="English Vowels and THE Pronunciation Chart"
              referrerPolicy="no-referrer"
              onError={() => setHeroError(true)}
              className="w-full max-h-[360px] object-contain rounded-lg mx-auto"
            />
          </div>
          {data.heroCaptionRoman && (
            <p className="px-4 py-2.5 text-xs text-[#334155] dark:text-[#CBD5E1] bg-[#EFF6FF] dark:bg-[#172554]/50 border-t border-[#DBEAFE] dark:border-[#1E3A8A] leading-relaxed">
              {data.heroCaptionRoman}
            </p>
          )}
        </div>
      )}

      {(data.vowelSummaryRoman || data.theRuleSummaryRoman) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {data.vowelSummaryRoman && (
            <div className="rounded-xl border border-[#BFDBFE] dark:border-[#1E3A8A] bg-[#F0F9FF]/80 dark:bg-[#0F172A] p-4 space-y-1.5">
              <p className="text-xs font-bold text-[#0369A1] dark:text-[#38BDF8]">
                1. Vowels (A, E, I, O, U) vs Consonants Kya Hain?
              </p>
              <p className="text-xs sm:text-sm text-[#1E293B] dark:text-[#E2E8F0] leading-relaxed">
                {data.vowelSummaryRoman}
              </p>
            </div>
          )}

          {data.theRuleSummaryRoman && (
            <div className="rounded-xl border border-[#A7F3D0] dark:border-[#065F46] bg-[#ECFDF5]/80 dark:bg-[#0B1F1B] p-4 space-y-1.5">
              <p className="text-xs font-bold text-[#047857] dark:text-[#34D399]">
                2. &quot;The&quot; = &quot;Da&quot; Kab Aur &quot;Di&quot; Kab Padhein?
              </p>
              <p className="text-xs sm:text-sm text-[#1E293B] dark:text-[#E2E8F0] leading-relaxed">
                {data.theRuleSummaryRoman}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Interactive Rule Filter Tabs */}
      {data.sections.length > 1 && (
        <div className="flex items-center gap-1.5 p-1 bg-[#F1F5F9] dark:bg-[#1A202C] rounded-xl overflow-x-auto no-scrollbar">
          {data.sections.map((sec) => {
            const active = sec.id === activeSection?.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setActiveTabId(sec.id)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-white dark:bg-[#0F172A] text-[#0284C7] dark:text-[#38BDF8] shadow-xs'
                    : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                {sec.tabLabel}
              </button>
            );
          })}
        </div>
      )}

      {activeSection && (
        <div className="space-y-3.5">
          <div className="rounded-xl border border-[#E2E8F0] dark:border-[#2A303B] bg-white/95 dark:bg-[#1A1F27] p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-[#FFFCF5]">
                {activeSection.title}
              </h3>
              <span className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                Level: {activeSection.levelTag}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#CBD5E1] leading-relaxed">
              {activeSection.romanExplanation}
            </p>
            <div className="rounded-lg bg-[#F8FAFC] dark:bg-[#12161E] border border-[#E2E8F0] dark:border-[#262C36] px-3 py-2 font-formula text-xs text-[#0F172A] dark:text-[#E2E8F0]">
              {activeSection.formulaRule}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeSection.cards.map((card) => (
              <div
                key={card.word}
                className="rounded-xl border border-[#E2E8F0] dark:border-[#2A303B] bg-white dark:bg-[#1A1F27] p-4 flex flex-col justify-between gap-2.5"
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-bold text-[#059669] dark:text-[#34D399]">
                        {card.ruleBadge}
                      </p>
                      <h4 className="font-book text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                        <SilentText
                          text={card.word}
                          highlightSilent={highlightSilent}
                          onInspectWord={onInspectWord}
                        />
                      </h4>
                      <p className="font-formula text-xs text-[#0284C7] dark:text-[#38BDF8]">
                        [{card.spokenAs}]
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        speakEnglish(`${card.word}. ${card.sampleSentence}`, speechRate)
                      }
                      aria-label={`Listen to ${card.word}`}
                      className="min-h-[36px] min-w-[36px] shrink-0 rounded-lg bg-[#EFF6FF] dark:bg-[#172554] text-[#0284C7] dark:text-[#38BDF8] inline-flex items-center justify-center cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                    {card.romanMeaning}
                  </p>
                  <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    {card.whyRoman}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#262C36] space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-medium text-[#0F172A] dark:text-[#FFFCF5]">
                      <SilentText
                        text={card.sampleSentence}
                        highlightSilent={highlightSilent}
                        onInspectWord={onInspectWord}
                      />
                    </p>
                    <button
                      type="button"
                      onClick={() => speakEnglish(card.sampleSentence, speechRate)}
                      aria-label="Listen example sentence"
                      className="text-[#0284C7] dark:text-[#38BDF8] p-1 shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {showTranslations && (
                    <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                      {card.sampleRoman}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Instant Test */}
      {data.quickQuiz && data.quickQuiz.length > 0 && (
        <div className="rounded-xl border border-[#FDE68A] dark:border-[#78350F] bg-[#FFFBEB]/80 dark:bg-[#1E1910] p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#B45309] dark:text-[#FBBF24]">
            <HelpCircle className="w-4 h-4" />
            <span>Fori Check Karein — Sahi Jawab Chunein:</span>
          </div>
          <div className="space-y-3">
            {data.quickQuiz.map((q) => {
              const picked = quizPicked[q.id];
              const isAnswered = typeof picked === 'number';
              const isCorrect = picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-lg bg-white dark:bg-[#151923] border border-[#E2E8F0] dark:border-[#2A303B] p-3 space-y-2"
                >
                  <p className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white">
                    {q.questionRoman}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {q.options.map((opt, idx) => {
                      const active = picked === idx;
                      const right = idx === q.correctIndex;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setQuizPicked((p) => ({ ...p, [q.id]: idx }))}
                          className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold border cursor-pointer ${
                            active
                              ? right
                                ? 'bg-[#059669] text-white border-[#059669]'
                                : 'bg-[#DC2626] text-white border-[#DC2626]'
                              : 'bg-[#F8FAFC] dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <p
                      className={`text-xs font-medium inline-flex items-start gap-1.5 ${
                        isCorrect
                          ? 'text-[#047857] dark:text-[#34D399]'
                          : 'text-[#B91C1C] dark:text-[#FCA5A5]'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                      )}
                      <span>{q.explainRoman}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

interface FunnyGalleryViewProps {
  data: NonNullable<BookPageData['funnyGallery']>;
  highlightSilent: boolean;
  showTranslations: boolean;
  speechRate: 0.75 | 1;
  onInspectWord: (word: string) => void;
}

export const FunnyPostersAndAlbumView: React.FC<FunnyGalleryViewProps> = ({
  data,
  highlightSilent,
  showTranslations,
  speechRate,
  onInspectWord,
}) => {
  const [albumCat, setAlbumCat] = useState<string>('All');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const albumCategories = data.visualAlbumItems
    ? ['All', ...Array.from(new Set(data.visualAlbumItems.map((i) => i.category)))]
    : [];

  const filteredAlbum = (data.visualAlbumItems || []).filter(
    (item) => albumCat === 'All' || item.category === albumCat
  );

  return (
    <div className="space-y-5">
      {/* Illustrated Posters */}
      <div className="space-y-4">
        {data.posters.map((poster) => (
          <div
            key={poster.title}
            className="rounded-xl overflow-hidden border border-[#CBD5E1] dark:border-[#2A303B] bg-white dark:bg-[#151923]"
          >
            {!brokenImages[poster.image] && (
              <div className="bg-[#FFFDF7] dark:bg-[#101520] p-2.5 sm:p-3">
                <img
                  src={poster.image}
                  alt={poster.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenImages((prev) => ({ ...prev, [poster.image]: true }))
                  }
                  className="w-full max-h-[380px] object-contain rounded-lg mx-auto"
                />
              </div>
            )}
            <div className="px-4 py-3 border-t border-[#E2E8F0] dark:border-[#262C36] space-y-1">
              <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                {poster.title}
              </p>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {poster.captionRoman}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Funny Comedy Comparison Cards */}
      {data.funnyCards && data.funnyCards.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {data.funnyCards.map((fc) => (
            <div
              key={fc.id}
              className="rounded-xl border border-[#E2E8F0] dark:border-[#2A303B] bg-white dark:bg-[#1A1F27] p-4 space-y-2.5"
            >
              <p className="text-xs font-bold text-[#D97706] dark:text-[#FBBF24]">
                {fc.tag}
              </p>
              <div className="rounded-lg bg-[#FEF2F2] dark:bg-[#3B121D] p-2.5 space-y-0.5">
                <p className="text-xs font-bold text-[#B91C1C] dark:text-[#FCA5A5] line-through">
                  {fc.wrongLiteral}
                </p>
                <p className="text-[11px] text-[#7F1D1D] dark:text-[#FECACA]">
                  {fc.funnyImageNote}
                </p>
              </div>
              <div className="rounded-lg bg-[#ECFDF5] dark:bg-[#0B2920] p-2.5 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-book text-sm sm:text-base font-bold text-[#065F46] dark:text-[#6EE7B7]">
                      <SilentText
                        text={fc.realEnglish}
                        highlightSilent={highlightSilent}
                        onInspectWord={onInspectWord}
                      />
                    </p>
                    <p className="font-formula text-[11px] text-[#047857] dark:text-[#A7F3D0]">
                      [{fc.spokenAs}]
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(fc.realEnglish, speechRate)}
                    aria-label="Listen real English"
                    className="min-h-[34px] min-w-[34px] rounded-lg bg-white dark:bg-[#151923] text-[#059669] inline-flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                {showTranslations && (
                  <p className="text-xs text-[#064E3B] dark:text-[#D1FAE5]">
                    {fc.romanMeaning}
                  </p>
                )}
              </div>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                {fc.whyTipRoman}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Funny Tongue Twisters */}
      {data.tongueTwisters && data.tongueTwisters.length > 0 && (
        <div className="rounded-xl border border-[#DDD6FE] dark:border-[#4C1D95] bg-[#F5F3FF]/70 dark:bg-[#1A162B] p-4 space-y-3">
          <h3 className="font-book text-base font-bold text-[#6D28D9] dark:text-[#C4B5FD]">
            Tongue Twister Speed Challenge (Bina Atke Tez Bolein!)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {data.tongueTwisters.map((tt) => (
              <div
                key={tt.id}
                className="rounded-lg bg-white dark:bg-[#151923] border border-[#DDD6FE] dark:border-[#3B2667] p-3 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#7C3AED] dark:text-[#C4B5FD]">
                    {tt.level}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakEnglish(tt.english, speechRate)}
                    aria-label="Listen tongue twister"
                    className="text-[#7C3AED] dark:text-[#C4B5FD] cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white">
                  {tt.english}
                </p>
                <p className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                  {tt.romanMeaning} · {tt.tipRoman}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Visual Picture Album Cards */}
      {data.visualAlbumItems && data.visualAlbumItems.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 p-1 bg-[#F1F5F9] dark:bg-[#1A202C] rounded-xl overflow-x-auto no-scrollbar">
            {albumCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setAlbumCat(cat)}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                  albumCat === cat
                    ? 'bg-white dark:bg-[#0F172A] text-[#0284C7] dark:text-[#38BDF8] shadow-xs'
                    : 'text-[#475569] dark:text-[#94A3B8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredAlbum.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#E2E8F0] dark:border-[#2A303B] bg-white dark:bg-[#1A1F27] p-3.5 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
                      {item.category}
                    </span>
                    <h4 className="font-book text-base font-bold text-[#0F172A] dark:text-white">
                      <SilentText
                        text={item.english}
                        highlightSilent={highlightSilent}
                        onInspectWord={onInspectWord}
                      />
                    </h4>
                    <p className="font-formula text-[11px] text-[#059669] dark:text-[#34D399]">
                      [{item.spokenAs}]
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      speakEnglish(`${item.english}. ${item.sampleSentence}`, speechRate)
                    }
                    aria-label={`Listen to ${item.english}`}
                    className="min-h-[34px] min-w-[34px] rounded-lg bg-[#EFF6FF] dark:bg-[#172554] text-[#0284C7] dark:text-[#38BDF8] inline-flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
                  {item.romanUrdu}
                </p>
                <p className="text-xs text-[#475569] dark:text-[#CBD5E1] pt-1 border-t border-[#E2E8F0] dark:border-[#262C36]">
                  {item.sampleSentence}
                </p>
                {showTranslations && (
                  <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                    {item.sampleRoman}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
