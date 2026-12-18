import React, { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Mic,
  PhoneCall,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import { speakEnglish } from '../../lib/speechEngine';
import { lookupWordMeaning } from '../../lib/wordDictionary';
import { analyzeWordSilentLetters } from '../../lib/silentLetters';
import type { BookPageData } from '../../types/book';
import { BOOK_PAGES } from '../../data/bookPages';
import {
  ChapterTopicVisual,
  DoctorOrganVisual,
  VegetableVisual,
} from './BookVisualArt';
import { NovelStoryView } from './NovelStoryView';
import { QuizSection } from './QuizSection';
import { RoleplayPracticeView } from './RoleplayPracticeView';
import { SentenceBuilderLab } from './SentenceBuilderLab';
import { SentenceDirectoryView } from './SentenceDirectoryView';
import { SentenceLessonCard } from './SentenceLessonCard';
import { SentencePracticeCoach } from './SentencePracticeCoach';
import {
  FunnyPostersAndAlbumView,
  PronunciationMasterView,
} from './PronunciationAndFunView';
import { SilentScannerLab } from './SilentScannerLab';
import { SilentText } from './SilentText';
import { StudyPlanView } from './StudyPlanView';

interface BookPageViewProps {
  page: BookPageData;
  highlightSilent: boolean;
  showTranslations: boolean;
  ruledPaper: boolean;
  speechRate: 0.75 | 1;
  isBookmarked: boolean;
  bookmarks: number[];
  savedWords: string[];
  practicedSentences?: string[];
  lastReadPage: number;
  studyDay?: number;
  completedStudyDays?: number[];
  onToggleBookmark: (pageNumber: number) => void;
  onInspectWord: (word: string) => void;
  onRemoveSavedWord: (word: string) => void;
  onPracticeSuccess?: (sentence: string) => void;
  onChangeStudyDay?: (day: number) => void;
  onCompleteStudyDay?: (day: number) => void;
  onJumpToPage: (pageNumber: number) => void;
  onNextPage: () => void;
  onOpenHub?: (category?: 'speak' | 'tools' | 'stories' | 'games') => void;
  onOpenFriendCall?: () => void;
}

function getSubjectTheme(partName: string): {
  bar: string;
  accentText: string;
  tintBg: string;
} {
  const lower = partName.toLowerCase();
  if (lower.includes('body')) {
    return {
      bar: 'from-[#F43F5E] via-[#EC4899] to-[#0EA5E9]',
      accentText: 'text-[#E11D48] dark:text-[#FDA4AF]',
      tintBg: 'bg-gradient-to-b from-[#FFF1F5] via-[#FFFCF5] to-[#FFFCF5] dark:from-[#1B121B] dark:via-[#151923] dark:to-[#151923]',
    };
  }
  if (lower.includes('doctor') || lower.includes('sabzi')) {
    return {
      bar: 'from-[#E11D48] via-[#FB7185] to-[#F59E0B]',
      accentText: 'text-[#BE123C] dark:text-[#FDA4AF]',
      tintBg: 'bg-gradient-to-b from-[#FFF5F6] via-[#FFFCF5] to-[#FFFCF5] dark:from-[#1A1319] dark:via-[#151923] dark:to-[#151923]',
    };
  }
  if (lower.includes('fast') || lower.includes('kaise') || lower.includes('friend') || lower.includes('dost')) {
    return {
      bar: 'from-[#059669] via-[#10B981] to-[#0EA5E9]',
      accentText: 'text-[#047857] dark:text-[#34D399]',
      tintBg: 'bg-gradient-to-b from-[#F2FBF7] via-[#FFFCF5] to-[#FFFCF5] dark:from-[#111D1B] dark:via-[#151923] dark:to-[#151923]',
    };
  }
  if (lower.includes('story') || lower.includes('novel') || lower.includes('kahani')) {
    return {
      bar: 'from-[#7C3AED] via-[#A855F7] to-[#EC4899]',
      accentText: 'text-[#6D28D9] dark:text-[#C4B5FD]',
      tintBg: 'bg-gradient-to-b from-[#F8F5FF] via-[#FFFCF5] to-[#FFFCF5] dark:from-[#171422] dark:via-[#151923] dark:to-[#151923]',
    };
  }
  if (lower.includes('dictionary') || lower.includes('lughat') || lower.includes('mission') || lower.includes('test')) {
    return {
      bar: 'from-[#D97706] via-[#F59E0B] to-[#10B981]',
      accentText: 'text-[#B45309] dark:text-[#FBBF24]',
      tintBg: 'bg-gradient-to-b from-[#FFFDF2] via-[#FFFCF5] to-[#FFFCF5] dark:from-[#1C1810] dark:via-[#151923] dark:to-[#151923]',
    };
  }
  return {
    bar: 'from-[#0284C7] via-[#0EA5E9] to-[#10B981]',
    accentText: 'text-[#0369A1] dark:text-[#38BDF8]',
    tintBg: 'bg-gradient-to-b from-[#F2F9FF] via-[#FFFCF5] to-[#FFFCF5] dark:from-[#111A26] dark:via-[#151923] dark:to-[#151923]',
  };
}

export const BookPageView: React.FC<BookPageViewProps> = ({
  page,
  highlightSilent,
  showTranslations,
  ruledPaper,
  speechRate,
  isBookmarked,
  bookmarks,
  savedWords,
  practicedSentences = [],
  lastReadPage,
  studyDay = 1,
  completedStudyDays = [],
  onToggleBookmark,
  onInspectWord,
  onRemoveSavedWord,
  onPracticeSuccess,
  onChangeStudyDay,
  onCompleteStudyDay,
  onJumpToPage,
  onNextPage,
  onOpenHub,
  onOpenFriendCall,
}) => {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});
  const [activeToneByQa, setActiveToneByQa] = useState<Record<string, number>>({});
  const [practicingLines, setPracticingLines] = useState<Record<string, boolean>>({});
  const [flashIndex, setFlashIndex] = useState(0);
  const [flashRevealed, setFlashRevealed] = useState(false);

  const toggleExpand = (id: string) => {
    setExpandedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleLinePractice = (id: string) => {
    setPracticingLines((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (page.kind === 'cover') {
    return (
      <div className="relative h-full min-h-[560px] flex flex-col justify-between rounded-xl overflow-hidden bg-[#0B253C] text-[#FFFCF5] p-6 sm:p-10 shadow-inner">
        {page.illustration && (
          <img
            src={page.illustration}
            alt="SpeakUp Natural 3D Book Cover"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#082F49]/75 via-[#064E3B]/55 to-[#0B172A]/92" />

        <div className="relative z-10 flex items-center justify-between text-xs text-[#E0F2FE]">
          <span>SpeakUp · Colorful Natural Edition</span>
          <span className="font-formula tabular-nums">{BOOK_PAGES.length} Pages · Roman Urdu</span>
        </div>

        <div className="relative z-10 my-auto py-6 grid grid-cols-1 md:grid-cols-[auto_1fr] items-center gap-6">
          {/* Colorful 3D SpeakUp Icon Medallion */}
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-3xl p-1.5 bg-gradient-to-br from-[#38BDF8] via-[#10B981] to-[#F59E0B] shadow-[0_18px_40px_rgba(0,0,0,0.45)] shrink-0">
            <div className="w-full h-full rounded-[20px] overflow-hidden bg-[#0EA5E9] border border-white/40">
              <img
                src="/src/assets/images/speakup_3d_app_icon_1797245363053.jpg"
                alt="SpeakUp 3D Icon"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-4 max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-[#FDE047]">
              3D Natural Book · AI Call Simulator · Photo Scanner · Games &amp; 365-Day Missions
            </p>
            <h1
              className="font-book text-4xl sm:text-6xl font-bold tracking-tight text-white leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              {page.chapterTitle}
            </h1>
            <p className="text-base sm:text-lg text-[#E0F2FE] font-medium leading-relaxed">
              {page.chapterRomanTitle}
            </p>
            <p className="text-sm text-[#CCFBF1] leading-relaxed">
              {page.introRoman}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onNextPage}
                className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#F97316] hover:brightness-105 text-[#0F172A] text-sm font-bold transition-all cursor-pointer shadow-md"
              >
                <span>Kitab Kholein (Open Book)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {onOpenFriendCall && (
                <button
                  type="button"
                  onClick={onOpenFriendCall}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#059669] to-[#10B981] hover:brightness-105 text-white text-sm font-bold transition-all cursor-pointer shadow-md"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>AI Friend Call (Live Voice)</span>
                </button>
              )}

              {onOpenHub && (
                <button
                  type="button"
                  onClick={() => onOpenHub('speak')}
                  className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#10B981] hover:brightness-105 text-white text-sm font-bold transition-all cursor-pointer shadow-md"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>SpeakUp Hub (All 25+ Tools)</span>
                </button>
              )}

              {lastReadPage > 2 && (
                <button
                  type="button"
                  onClick={() => onJumpToPage(lastReadPage)}
                  className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-medium transition-colors cursor-pointer tabular-nums"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Page {lastReadPage} Se Jaari Rakhein</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  const planPage =
                    BOOK_PAGES.find((p) => p.kind === 'study-plan')?.pageNumber || 2;
                  onJumpToPage(planPage);
                }}
                className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Daily Mission &amp; Test (Day {studyDay})</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const fastPage =
                    BOOK_PAGES.find((p) => p.partName.startsWith('Part 1 · English Kaise'))
                      ?.pageNumber || 9;
                  onJumpToPage(fastPage);
                }}
                className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Fast English &amp; Dost &quot;Hi&quot;</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const docPage =
                    BOOK_PAGES.find((p) => p.kind === 'doctors-guide')?.pageNumber || 1;
                  onJumpToPage(docPage);
                }}
                className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Doctors &amp; Sabzi Book</span>
              </button>
            </div>
          </div>
        </div>

        <div className="relative z-10 space-y-2 pt-4 border-t border-white/20 text-xs text-[#E0F2FE]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[#FDE047]">
            <span className="font-medium tabular-nums">
              Progress: Day {studyDay}/365 · {completedStudyDays.length} Days Complete ·{' '}
              {savedWords.length} Words Saved · {practicedSentences.length} Sentences Spoken
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>Ungli se page side par swipe karein — upar subject strip aur Hub button har waqt ready hai</span>
            <span>Tap any word for real voice audio &amp; meaning</span>
          </div>
        </div>
      </div>
    );
  }

  const subjectTheme = getSubjectTheme(page.partName);

  return (
    <div
      className={`relative flex flex-col justify-between min-h-[560px] rounded-xl overflow-hidden border border-[#CBD5E1] dark:border-[#1E293B] ${subjectTheme.tintBg} text-[#0F172A] dark:text-[#F1F5F9] p-5 sm:p-8 transition-colors ${
        ruledPaper ? 'copybook-paper' : ''
      }`}
    >
      {/* Colorful Natural Top Subject Accent Ribbon */}
      <div className={`absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r ${subjectTheme.bar}`} />

      {/* Realistic Satin Bookmark Ribbon hanging from top edge */}
      {isBookmarked && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-14 sm:right-20 z-10 w-5 h-10 bg-gradient-to-b from-[#E11D48] to-[#9F1239] shadow-md rounded-b-sm"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%)' }}
        />
      )}

      {/* Top Page Running Header */}
      <div>
        <div className="flex items-center justify-between gap-3 pb-3 mb-5 border-b border-[#E2E8F0] dark:border-[#1E293B]">
          <div className="min-w-0">
            <p className={`text-[11px] font-bold truncate ${subjectTheme.accentText}`}>
              {page.partName} · {page.partRoman}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-formula text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
              Page {page.pageNumber}
            </span>
            <button
              type="button"
              onClick={() => onToggleBookmark(page.pageNumber)}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark this page'}
              className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg hover:bg-[#E5E9F0] dark:hover:bg-[#1E293B] transition-colors cursor-pointer"
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-4 h-4 text-[#E11D48] dark:text-[#FB7185]" />
              ) : (
                <Bookmark className="w-4 h-4 text-[#64748B]" />
              )}
            </button>
          </div>
        </div>

        {/* Chapter Title */}
        <div className="space-y-2 mb-5">
          {page.chapterNumber && (
            <p className="text-xs font-semibold text-[#78716C] dark:text-[#9CA3AF]">
              Chapter {page.chapterNumber}
            </p>
          )}
          <h2
            className="font-book text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1917] dark:text-[#FFFCF5] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {page.chapterTitle}
          </h2>
          <p className={`text-sm font-semibold ${subjectTheme.accentText}`}>
            {page.chapterRomanTitle}
          </p>
          {page.introRoman && (
            <p className="text-sm text-[#44403C] dark:text-[#B8B2A8] leading-relaxed pt-1">
              {page.introRoman}
            </p>
          )}
        </div>

        {/* Whole-Book Visual Illustration Banner */}
        <ChapterTopicVisual page={page} />

        {/* Page Body By Kind */}
        {page.kind === 'toc' && (
          <div className="space-y-5">
            {page.illustration && (
              <div className="rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#282E38] aspect-[16/9] max-h-56 w-full bg-[#E5E9F0] dark:bg-[#1E242D]">
                <img
                  src={page.illustration}
                  alt="Study Desk Illustration"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="rounded-xl border border-[#E7E0D4] dark:border-[#2A303B] bg-white/80 dark:bg-[#1A1F27] p-4 space-y-2">
              <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                Silent Letter Color Legend (Pehchan Ka Nishan)
              </p>
              <p className="text-sm text-[#44403C] dark:text-[#B8B2A8] leading-relaxed">
                Poore book mein jahan bhi{' '}
                <SilentText text="know write honest listen castle island Wednesday" highlightSilent />{' '}
                aayenge, jo letter{' '}
                <span className="font-semibold text-[#DC2626] dark:text-[#FB7185] underline decoration-dotted">
                  laal rang (red)
                </span>{' '}
                mein hai usay <strong>bolna nahi hai</strong>. Kisi bhi lafz par tap karein!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(() => {
                const findStart = (pred: (p: BookPageData) => boolean, fallback: number) =>
                  BOOK_PAGES.find(pred)?.pageNumber ?? fallback;
                const findEnd = (pred: (p: BookPageData) => boolean, fallback: number) => {
                  const matches = BOOK_PAGES.filter(pred);
                  return matches.length > 0 ? matches[matches.length - 1].pageNumber : fallback;
                };

                const p0Start = findStart((p) => p.partName.startsWith('Part 0'), 3);
                const pronStart = findStart(
                  (p) => p.kind === 'pronunciation-master',
                  7
                );
                const pronEnd = findEnd(
                  (p) => p.kind === 'pronunciation-master',
                  8
                );
                const silentEnd = findEnd((p) => p.partName.startsWith('Part 1 · Bunyad'), 10);
                const speakStart = findStart(
                  (p) => p.partName.startsWith('Part 1 · English Kaise'),
                  11
                );
                const whenEnd = findEnd((p) => p.partName.startsWith('Part 1 · Kab Kya'), 13);
                const hiStart = findStart((p) => p.partName.startsWith('Part 2 · Dost Ka'), 14);
                const chatEnd = findEnd((p) => p.partName.startsWith('Part 3 · Friends Chat'), 22);
                const dailyStart = findStart((p) => p.partName.startsWith('Part 4'), 23);
                const famEnd = findEnd(
                  (p) => p.partName.includes('Friends Conversations'),
                  36
                );
                const docStart = findStart((p) => p.kind === 'doctors-guide', 37);
                const vegEnd = findEnd((p) => p.kind === 'vegetables-guide', 46);
                const bodyStart = findStart((p) => p.kind === 'body-parts-guide', 47);
                const bodyEnd = findEnd((p) => p.kind === 'body-parts-guide', 49);
                const gramStart = findStart((p) => p.partName.startsWith('Part 2 · Sawal'), 50);
                const gramEnd = findEnd(
                  (p) => p.partName.startsWith('Volume 6 · Complete Grammar'),
                  65
                );
                const workStart = findStart((p) => p.partName.startsWith('Part 6'), 66);
                const workEnd = findEnd(
                  (p) => p.partName.startsWith('Volume 6 · Professional'),
                  73
                );
                const funStart = findStart((p) => p.kind === 'funny-posters-gallery', 10);
                const funEnd = findEnd((p) => p.kind === 'funny-posters-gallery', 12);
                const storyStart = findStart((p) => p.kind === 'reading-story', 74);
                const encEnd = findEnd((p) => p.partName.startsWith('Volume 8J'), 130);
                const dictStart = findStart((p) => p.partName.startsWith('Volume 9'), 131);
                const dictEnd = findEnd((p) => p.partName.startsWith('Volume 9'), 210);
                const idiomStart = findStart((p) => p.partName.startsWith('Volume 10'), 211);
                const diaryPage = findStart((p) => p.kind === 'notebook-back', 225);
                const planPage = findStart((p) => p.kind === 'study-plan', 226);
                const realStoriesStart = findStart((p) => p.kind === 'novel-story', 227);
                const realStoriesEnd = findEnd((p) => p.kind === 'novel-story', BOOK_PAGES.length);

                return [
                  {
                    title: 'Step 1: Bilkul Zero Shuruat, Phonics & Silent Letters',
                    sub: `Pages ${p0Start}–${silentEnd} · Day 1 Rules, A–Z Sounds & Laal Silent Huroof`,
                    target: p0Start,
                  },
                  {
                    title: 'Step 1B: Vowels (اول), "The" (Da vs Di) & Full Pronunciation',
                    sub: `Pages ${pronStart}–${pronEnd} · A/E/I/O/U, A vs An, -ed, -s, Stress & Linking`,
                    target: pronStart,
                  },
                  {
                    title: 'Step 1C: Funny English Posters & Visual Picture Album',
                    sub: `Pages ${funStart}–${funEnd} · Mazahiya Ghalatiyan, Tongue Twisters & Tasweeri Lughat`,
                    target: funStart,
                  },
                  {
                    title: 'Step 2: English Kaise Bolein, Fast Speed & Kab Kya Bolein?',
                    sub: `Pages ${speakStart}–${whenEnd} · Bina Soche Bolna, Gonna/Wanna & Har Waqt Ke Jawab`,
                    target: speakStart,
                  },
                  {
                    title: 'Step 3: Dost Ka "Hi" Master Chapter & Live Chat Simulator',
                    sub: `Pages ${hiStart}–${chatEnd} · Dost "Hi" Likhe To 20+ Replies, Lambi Chat & Simulator`,
                    target: hiStart,
                  },
                  {
                    title: 'Step 4: Ghar, Daily Routine, Abbu-Ammi & Dost Guftagu',
                    sub: `Pages ${dailyStart}–${famEnd} · Subah Se Raat, Mehman, Padosi aur Ghar Ki Baatein`,
                    target: dailyStart,
                  },
                  {
                    title: 'Step 5: All Doctors (Pictures), Clinic Story & Sabzi Book',
                    sub: `Pages ${docStart}–${vegEnd} · Har Specialist Doctor, Gale-Pait Dard & 32 Sabziyan`,
                    target: docStart,
                  },
                  {
                    title: 'Step 5B: Human Body Parts (Cartoon Diagrams & Voice)',
                    sub: `Pages ${bodyStart}–${bodyEnd} · Sar, Chehra, Hath-Paon, Organs aur Clinic Terms`,
                    target: bodyStart,
                  },
                  {
                    title: 'Step 6: Sawal-Jawab, Mistakes Fixed & 12 Tenses',
                    sub: `Pages ${gramStart}–${gramEnd} · WH/Yes-No Questions, Spoken Glue, Tenses & Lab`,
                    target: gramStart,
                  },
                  {
                    title: 'Step 7: Strangers, Market, Office & Freelancing Talk',
                    sub: `Pages ${workStart}–${workEnd} · Ajnabi, Safar, Boss aur Foreign Clients Se Baat`,
                    target: workStart,
                  },
                  {
                    title: 'Step 8: Kahaniyan & 1,500+ Daily Sentences (Packed Groups)',
                    sub: `Pages ${storyStart}–${encEnd} · Long Reading Stories aur 50 Mega Sentence Directories`,
                    target: storyStart,
                  },
                  {
                    title: 'Step 9: Complete A–Z Dictionary & Verbs (Lughat)',
                    sub: `Pages ${dictStart}–${dictEnd} · A se Z Tak Har Lafz Meaning, Sound & Example`,
                    target: dictStart,
                  },
                  {
                    title: 'Step 10: Muhaware, Quizzes, Flashcard Diary & 1-Yr Plan',
                    sub: `Pages ${idiomStart}–${planPage} · Diary (${diaryPage}) aur 365-Day Roadmap (${planPage})`,
                    target: planPage,
                  },
                  {
                    title: 'Step 11 (End Chapter): Real Book Stories (English)',
                    sub: `Pages ${realStoriesStart}–${realStoriesEnd} · Rich, Poor, Business & Talking Skills`,
                    target: realStoriesStart,
                  },
                ];
              })().map((sec) => (
                <button
                  key={sec.title}
                  type="button"
                  onClick={() => onJumpToPage(sec.target)}
                  className="text-left rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/80 dark:bg-[#1A1F27] p-3.5 hover:border-[#1E40AF] transition-colors cursor-pointer flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                      {sec.title}
                    </p>
                    <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5">
                      {sec.sub}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#1E40AF] dark:text-[#60A5FA] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}

        {page.kind === 'silent-rules' && page.silentRules && (
          <div className="space-y-5">
            {page.silentRules.map((rule) => (
              <div
                key={rule.letter}
                className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/80 dark:bg-[#1A1F27] p-4 space-y-3"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#DC2626] dark:text-[#FB7185]">
                    {rule.letter} · {rule.ruleTitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#B8B2A8] leading-relaxed">
                    {rule.romanExplanation}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {rule.examples.map((ex) => (
                    <div
                      key={ex.word}
                      className="rounded-lg border border-[#EDE6DA] dark:border-[#2B323F] bg-[#FFFCF5]/80 dark:bg-[#141820] p-3 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="font-book text-lg font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                            <SilentText
                              text={ex.word}
                              highlightSilent={highlightSilent}
                              onInspectWord={onInspectWord}
                            />
                          </span>
                          <span className="font-formula text-xs text-[#1E40AF] dark:text-[#60A5FA]">
                            "{ex.spokenAs}"
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglish(`${ex.word}. ${ex.sampleSentence}`, speechRate)}
                          aria-label={`Listen to ${ex.word}`}
                          className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded-lg bg-white dark:bg-[#232934] border border-[#E5DDD0] dark:border-[#323A48] text-[#1E40AF] dark:text-[#60A5FA] cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs font-medium text-[#292524] dark:text-[#E7E5E4]">
                        Matlab: {ex.romanMeaning}
                      </p>
                      <p className="text-xs text-[#1C1917] dark:text-[#D6D3D1] pt-1 border-t border-[#EDE6DA] dark:border-[#262C36]">
                        <SilentText
                          text={ex.sampleSentence}
                          highlightSilent={highlightSilent}
                          onInspectWord={onInspectWord}
                        />
                      </p>
                      {showTranslations && (
                        <p className="text-[11px] text-[#57534E] dark:text-[#9CA3AF]">
                          {ex.sampleRoman}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {page.kind === 'grammar-lesson' && page.grammarPoints && (
          <div className="space-y-6">
            {page.grammarPoints.map((gp) => (
              <div key={gp.title} className="space-y-3">
                <div className="space-y-1.5">
                  <h3 className="font-book text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#FFFCF5]">
                    {gp.title}
                  </h3>
                  <p className="text-sm text-[#44403C] dark:text-[#B8B2A8] leading-relaxed">
                    {gp.romanExplanation}
                  </p>
                  <div className="rounded-lg bg-[#E5E9F0]/70 dark:bg-[#1E242D] px-3 py-2 font-formula text-xs text-[#1E40AF] dark:text-[#60A5FA]">
                    {gp.formula}
                  </div>
                </div>
                <div className="space-y-3">
                  {gp.examples.map((ex) => (
                    <SentenceLessonCard
                      key={ex.id}
                      lesson={ex}
                      highlightSilent={highlightSilent}
                      speechRate={speechRate}
                      showTranslation={showTranslations}
                      onInspectWord={onInspectWord}
                      onPracticeSuccess={onPracticeSuccess}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {page.kind === 'tenses-lesson' && page.tenseCards && (
          <div className="space-y-5">
            {page.tenseCards.map((tc) => (
              <div
                key={tc.name}
                className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/75 dark:bg-[#181D25] p-4 space-y-3"
              >
                <div className="space-y-1">
                  <h3 className="font-book text-lg font-semibold text-[#1C1917] dark:text-[#FFFCF5]">
                    {tc.name}
                  </h3>
                  <p className="text-xs font-medium text-[#1E40AF] dark:text-[#60A5FA]">
                    {tc.romanIdentity}
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">{tc.whenToUse}</p>
                  <div className="rounded-lg bg-[#FFFCF5] dark:bg-[#12161C] border border-[#E7E0D4] dark:border-[#2A303B] px-3 py-1.5 font-formula text-xs text-[#1C1917] dark:text-[#E7E5E4]">
                    {tc.formula}
                  </div>
                </div>

                <div className="space-y-2.5">
                  {[
                    { label: 'Positive (+)', data: tc.positive },
                    { label: 'Negative (-)', data: tc.negative },
                    { label: 'Sawal (?)', data: tc.question },
                  ].map((item) => (
                    <div key={item.data.id} className="space-y-1">
                      <span className="text-[11px] font-semibold text-[#78716C] dark:text-[#9CA3AF]">
                        {item.label}
                      </span>
                      <SentenceLessonCard
                        lesson={item.data}
                        highlightSilent={highlightSilent}
                        speechRate={speechRate}
                        showTranslation={showTranslations}
                        onInspectWord={onInspectWord}
                        onPracticeSuccess={onPracticeSuccess}
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {page.kind === 'sentence-builder' && (
          <SentenceBuilderLab
            highlightSilent={highlightSilent}
            speechRate={speechRate}
            onInspectWord={onInspectWord}
          />
        )}

        {page.kind === 'qa-pairs' && page.qaPairs && (
          <div className="space-y-5">
            {page.qaPairs.map((qa) => {
              const activeReplyIdx = activeToneByQa[qa.id] ?? 0;
              const activeReply = qa.replies[activeReplyIdx] || qa.replies[0];
              const qExpandKey = `qa-q-${qa.id}`;

              return (
                <div
                  key={qa.id}
                  className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/80 dark:bg-[#1A1F27] p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold text-[#1E40AF] dark:text-[#60A5FA]">
                        Sawal · {qa.situation}
                      </span>
                      <p className="font-book text-lg font-semibold text-[#1C1917] dark:text-[#FFFCF5]">
                        <SilentText
                          text={qa.questionEnglish}
                          highlightSilent={highlightSilent}
                          onInspectWord={onInspectWord}
                        />
                      </p>
                      {showTranslations && (
                        <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
                          {qa.questionRoman}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakEnglish(qa.questionEnglish, speechRate)}
                      aria-label="Listen to question"
                      className="min-h-[38px] min-w-[38px] shrink-0 inline-flex items-center justify-center rounded-lg bg-[#FFFCF5] dark:bg-[#232934] border border-[#E5DDD0] dark:border-[#303744] text-[#1E40AF] dark:text-[#60A5FA] cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleExpand(qExpandKey)}
                    className="text-xs font-medium text-[#78716C] dark:text-[#9CA3AF] hover:text-[#1E40AF] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Sawal kaise bana &amp; har lafz ka matlab</span>
                    {expandedItems[qExpandKey] ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>

                  {expandedItems[qExpandKey] && (
                    <div className="rounded-lg bg-[#FFFCF5] dark:bg-[#12161C] border border-[#E7E0D4] dark:border-[#2A303B] p-3 space-y-2">
                      <p className="font-formula text-xs text-[#1E40AF] dark:text-[#60A5FA]">
                        {qa.questionFormula}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {qa.questionWords.map((w) => (
                          <span
                            key={w.word}
                            className="text-xs bg-white dark:bg-[#1C222B] border border-[#E5DDD0] dark:border-[#2E3542] rounded-md px-2 py-1"
                          >
                            <strong>{w.word}</strong> = {w.meaning}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Jawab Selector Tabs */}
                  <div className="pt-2 border-t border-[#EDE6DA] dark:border-[#262C36] space-y-2.5">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-xs font-semibold text-[#1C1917] dark:text-[#E7E5E4]">
                        Aapka Jawab (Style chunein):
                      </span>
                      <div className="inline-flex rounded-lg bg-[#E5E9F0] dark:bg-[#12161C] p-0.5 gap-0.5">
                        {qa.replies.map((r, rIdx) => (
                          <button
                            key={r.tone}
                            type="button"
                            onClick={() =>
                              setActiveToneByQa((prev) => ({ ...prev, [qa.id]: rIdx }))
                            }
                            className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                              activeReplyIdx === rIdx
                                ? 'bg-white dark:bg-[#232934] text-[#1E40AF] dark:text-[#60A5FA] shadow-xs'
                                : 'text-[#57534E] dark:text-[#9CA3AF]'
                            }`}
                          >
                            {r.tone}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg bg-[#FFFCF5] dark:bg-[#13171F] border border-[#E5DDD0] dark:border-[#2A303B] p-3 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <p className="text-sm sm:text-base font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                            <SilentText
                              text={activeReply.english}
                              highlightSilent={highlightSilent}
                              onInspectWord={onInspectWord}
                            />
                          </p>
                          {showTranslations && (
                            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
                              {activeReply.romanUrdu}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => speakEnglish(activeReply.english, speechRate)}
                          aria-label="Listen to reply"
                          className="min-h-[36px] min-w-[36px] shrink-0 inline-flex items-center justify-center rounded-lg bg-[#1E40AF] text-white cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-[#57534E] dark:text-[#A8A29E] pt-1 border-t border-[#E5DDD0] dark:border-[#262C36]">
                        <strong>Kaise bana:</strong> {activeReply.howBuilt}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeReply.wordMeanings.map((wm) => (
                          <span
                            key={wm.word}
                            className="text-[11px] bg-white dark:bg-[#1D232C] border border-[#E5DDD0] dark:border-[#2E3542] rounded px-2 py-0.5 text-[#44403C] dark:text-[#D6D3D1]"
                          >
                            <strong>{wm.word}</strong>: {wm.meaning}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {page.kind === 'qa-drill' && page.quizQuestions && (
          <QuizSection
            questions={page.quizQuestions}
            highlightSilent={highlightSilent}
            speechRate={speechRate}
            onInspectWord={onInspectWord}
          />
        )}

        {page.kind === 'friend-chat' && (
          <div className="space-y-5">
            {page.illustration && (
              <div className="rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#282E38] aspect-[16/9] max-h-52 w-full">
                <img
                  src={page.illustration}
                  alt="Friends Conversation"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {page.chatSections?.map((section) => (
              <div
                key={section.title}
                className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-[#F2ECE1]/70 dark:bg-[#11151C] p-4 space-y-3"
              >
                <div className="pb-2 border-b border-[#E5DDD0] dark:border-[#262C36] flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-book text-base sm:text-lg font-semibold text-[#1C1917] dark:text-[#FFFCF5]">
                      {section.title}
                    </h3>
                    <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                      {section.romanSubtitle}
                    </p>
                  </div>
                  <MessageCircle className="w-4 h-4 text-[#1E40AF] dark:text-[#60A5FA] shrink-0" />
                </div>

                <div className="space-y-3">
                  {section.messages.map((msg) => {
                    const isMe = msg.sender === 'me';
                    const isExpanded = Boolean(expandedItems[msg.id]);

                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                      >
                        <div
                          className={`max-w-[92%] sm:max-w-[85%] rounded-2xl p-3.5 space-y-1.5 border ${
                            isMe
                              ? 'bg-[#EFF6FF] dark:bg-[#172554] border-[#BFDBFE] dark:border-[#1E3A8A] rounded-br-sm'
                              : 'bg-white dark:bg-[#1B212A] border-[#E5DDD0] dark:border-[#2C3340] rounded-bl-sm'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-3 text-[11px] text-[#57534E] dark:text-[#9CA3AF]">
                            <span className="font-semibold text-[#1E40AF] dark:text-[#60A5FA]">
                              {msg.senderName}
                            </span>
                            <span>{msg.time}</span>
                          </div>

                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm sm:text-[15px] font-medium text-[#1C1917] dark:text-[#F5F2EB] leading-relaxed">
                              <SilentText
                                text={msg.english}
                                highlightSilent={highlightSilent}
                                onInspectWord={onInspectWord}
                              />
                            </p>
                            <button
                              type="button"
                              onClick={() => speakEnglish(msg.english, speechRate)}
                              aria-label="Listen to chat message"
                              className="min-h-[32px] min-w-[32px] shrink-0 inline-flex items-center justify-center rounded-lg bg-white/80 dark:bg-[#232934] text-[#1E40AF] dark:text-[#60A5FA] cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {showTranslations && (
                            <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#C4BEB4]">
                              {msg.romanUrdu}
                            </p>
                          )}

                          <button
                            type="button"
                            onClick={() => toggleExpand(msg.id)}
                            className="text-[11px] font-semibold text-[#1E40AF] dark:text-[#60A5FA] hover:underline pt-1 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>Word Meanings &amp; Kaise Bana</span>
                            {isExpanded ? (
                              <ChevronUp className="w-3 h-3" />
                            ) : (
                              <ChevronDown className="w-3 h-3" />
                            )}
                          </button>

                          {isExpanded && (
                            <div className="pt-2 mt-1 border-t border-black/10 dark:border-white/10 space-y-2 text-xs">
                              <p className="text-[#44403C] dark:text-[#D6D3D1]">
                                <strong>Kaise bana:</strong> {msg.howBuilt}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {msg.wordMeanings.map((wm) => (
                                  <span
                                    key={wm.word}
                                    className="rounded bg-white/80 dark:bg-[#12161C] border border-black/10 dark:border-white/10 px-2 py-0.5 text-[11px]"
                                  >
                                    <strong>{wm.word}</strong> = {wm.meaning}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {page.slangList && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {page.slangList.map((slang) => (
                  <div
                    key={slang.short}
                    className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/80 dark:bg-[#1A1F27] p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-formula text-sm font-bold text-[#1E40AF] dark:text-[#60A5FA]">
                        {slang.short} · {slang.fullForm}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakEnglish(slang.example, speechRate)}
                        aria-label={`Listen to ${slang.short}`}
                        className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center rounded-lg bg-[#FFFCF5] dark:bg-[#232934] text-[#1E40AF] dark:text-[#60A5FA] cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs font-medium text-[#292524] dark:text-[#E7E5E4]">
                      Matlab: {slang.romanMeaning}
                    </p>
                    <p className="text-xs text-[#1C1917] dark:text-[#D6D3D1] pt-1 border-t border-[#EDE6DA] dark:border-[#262C36]">
                      <SilentText
                        text={slang.example}
                        highlightSilent={highlightSilent}
                        onInspectWord={onInspectWord}
                      />
                    </p>
                    {showTranslations && (
                      <p className="text-[11px] text-[#57534E] dark:text-[#9CA3AF]">
                        {slang.exampleRoman}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {page.kind === 'conversation' && page.conversationLines && (
          <div className="space-y-4">
            {page.illustration && (
              <div className="rounded-xl overflow-hidden border border-[#E5DDD0] dark:border-[#282E38] aspect-[16/9] max-h-52 w-full">
                <img
                  src={page.illustration}
                  alt={page.conversationTitle || 'Conversation scene'}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/80 dark:bg-[#1A1F27] px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                  {page.conversationTitle}
                </p>
                <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                  {page.conversationScene}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const fullDialogue = page.conversationLines!
                    .map((l) => l.english)
                    .join(' ');
                  speakEnglish(fullDialogue, speechRate);
                }}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-[#1E40AF] text-white text-xs font-medium hover:bg-[#1E3A8A] cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Poori Baat Sunein</span>
              </button>
            </div>

            <div className="space-y-3">
              {page.conversationLines.map((line, idx) => {
                const lineKey = `conv-${page.pageNumber}-${idx}`;
                const isExpanded = Boolean(expandedItems[lineKey]);
                const isPracticing = Boolean(practicingLines[lineKey]);

                return (
                  <div
                    key={lineKey}
                    className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/80 dark:bg-[#1A1F27] p-3.5 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0 flex-1">
                        <span
                          className={`text-xs font-semibold ${
                            line.role === 'A'
                              ? 'text-[#1E40AF] dark:text-[#60A5FA]'
                              : 'text-[#B45309] dark:text-[#FBBF24]'
                          }`}
                        >
                          {line.speaker}
                        </span>
                        <p className="text-[15px] sm:text-base font-medium text-[#1C1917] dark:text-[#F5F2EB] leading-relaxed">
                          <SilentText
                            text={line.english}
                            highlightSilent={highlightSilent}
                            onInspectWord={onInspectWord}
                          />
                        </p>
                        {showTranslations && (
                          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
                            {line.romanUrdu}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => speakEnglish(line.english, speechRate)}
                        aria-label={`Listen to ${line.speaker}`}
                        className="min-h-[38px] min-w-[38px] shrink-0 inline-flex items-center justify-center rounded-lg bg-[#FFFCF5] dark:bg-[#232934] border border-[#E5DDD0] dark:border-[#303744] text-[#1E40AF] dark:text-[#60A5FA] cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleExpand(lineKey)}
                        className="text-xs font-medium text-[#1E40AF] dark:text-[#60A5FA] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Word Meanings &amp; Kaise Bana</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleLinePractice(lineKey)}
                        className={`text-xs font-medium inline-flex items-center gap-1 px-2 py-0.5 rounded-md cursor-pointer ${
                          isPracticing
                            ? 'bg-[#1E40AF] text-white'
                            : 'text-[#B45309] dark:text-[#FBBF24] hover:underline'
                        }`}
                      >
                        <Mic className="w-3.5 h-3.5" />
                        <span>Khud Bolo / Likho</span>
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="pt-2 border-t border-[#EDE6DA] dark:border-[#262C36] space-y-2 text-xs">
                        <p className="text-[#44403C] dark:text-[#D6D3D1]">
                          <strong>Sentence Kaise Bana:</strong> {line.howBuilt}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {line.wordMeanings.map((wm) => (
                            <button
                              key={wm.word}
                              type="button"
                              onClick={() => speakEnglish(wm.word, speechRate)}
                              className="rounded-md bg-[#FFFCF5] dark:bg-[#13171E] border border-[#E5DDD0] dark:border-[#2E3542] px-2.5 py-1 text-left cursor-pointer hover:border-[#1E40AF]"
                            >
                              <strong>
                                <SilentText text={wm.word} highlightSilent={highlightSilent} />
                              </strong>{' '}
                              = {wm.meaning}
                              {wm.silentNote && (
                                <span className="text-[#DC2626] dark:text-[#FB7185]">
                                  {' '}
                                  ({wm.silentNote})
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {isPracticing && (
                      <SentencePracticeCoach
                        targetEnglish={line.english}
                        promptRoman={line.romanUrdu}
                        speechRate={speechRate}
                        onPracticeSuccess={onPracticeSuccess}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {page.kind === 'reading-story' && page.storyParagraphs && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/80 dark:bg-[#1A1F27] px-4 py-3">
              <div>
                <h3 className="font-book text-lg font-semibold text-[#1C1917] dark:text-[#FFFCF5]">
                  {page.storyTitle}
                </h3>
                <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">{page.storySubtitle}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  speakEnglish(
                    page.storyParagraphs!.map((p) => p.english).join(' '),
                    speechRate
                  )
                }
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-lg bg-[#1E40AF] text-white text-xs font-medium hover:bg-[#1E3A8A] cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Poori Kahani Sunein</span>
              </button>
            </div>

            {page.storyParagraphs.map((para, idx) => (
              <div
                key={para.id}
                className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/85 dark:bg-[#1A1F27] p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="text-xs font-semibold text-[#1E40AF] dark:text-[#60A5FA]">
                    Paragraph {idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakEnglish(para.english, speechRate)}
                    aria-label="Listen to paragraph"
                    className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg bg-[#FFFCF5] dark:bg-[#232934] border border-[#E5DDD0] dark:border-[#303744] text-[#1E40AF] dark:text-[#60A5FA] cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-base sm:text-lg leading-loose text-[#1C1917] dark:text-[#FFFCF5]">
                  <SilentText
                    text={para.english}
                    highlightSilent={highlightSilent}
                    onInspectWord={onInspectWord}
                  />
                </p>

                {showTranslations && (
                  <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed pt-2 border-t border-[#EDE6DA] dark:border-[#262C36]">
                    {para.romanUrdu}
                  </p>
                )}

                <div className="rounded-lg bg-[#FFFCF5] dark:bg-[#13171E] border border-[#E5DDD0] dark:border-[#2A303B] p-3 space-y-2 text-xs">
                  <p className="text-[#DC2626] dark:text-[#FB7185] font-medium">
                    Silent Letters Note: {para.grammarTip}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {para.keyWords.map((kw) => (
                      <button
                        key={kw.word}
                        type="button"
                        onClick={() => {
                          speakEnglish(kw.word, speechRate);
                          onInspectWord(kw.word);
                        }}
                        className="rounded-md bg-white dark:bg-[#1D232C] border border-[#E5DDD0] dark:border-[#2E3542] px-2 py-1 text-left cursor-pointer hover:border-[#1E40AF]"
                      >
                        <strong>
                          <SilentText text={kw.word} highlightSilent={highlightSilent} />
                        </strong>{' '}
                        = {kw.meaning}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {page.kind === 'silent-scanner' && (
          <SilentScannerLab
            highlightSilent={highlightSilent}
            speechRate={speechRate}
            onInspectWord={onInspectWord}
          />
        )}

        {page.kind === 'sentence-directory' && page.sentenceGroups && (
          <SentenceDirectoryView
            groups={page.sentenceGroups}
            highlightSilent={highlightSilent}
            showTranslations={showTranslations}
            speechRate={speechRate}
            onInspectWord={onInspectWord}
            onPracticeSuccess={onPracticeSuccess}
          />
        )}

        {page.kind === 'roleplay-practice' && page.roleplayScenarios && (
          <RoleplayPracticeView
            scenarios={page.roleplayScenarios}
            highlightSilent={highlightSilent}
            showTranslations={showTranslations}
            speechRate={speechRate}
            onInspectWord={onInspectWord}
            onPracticeSuccess={onPracticeSuccess}
          />
        )}

        {page.kind === 'vocab-bank' && page.vocabRows && (
          <div className="space-y-2.5">
            {page.vocabRows.map((row) => (
              <div
                key={row.base}
                className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/80 dark:bg-[#1A1F27] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-book text-base font-bold text-[#1C1917] dark:text-[#FFFCF5]">
                      <SilentText
                        text={`${row.base} → ${row.past} → ${row.participle}`}
                        highlightSilent={highlightSilent}
                        onInspectWord={onInspectWord}
                      />
                    </span>
                    <span className="text-xs font-medium text-[#1E40AF] dark:text-[#60A5FA]">
                      · {row.romanMeaning}
                    </span>
                    {row.spokenAs && (
                      <span className="font-formula text-[11px] text-[#DC2626] dark:text-[#FB7185]">
                        [{row.spokenAs}]
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#44403C] dark:text-[#D6D3D1]">
                    <SilentText
                      text={row.example}
                      highlightSilent={highlightSilent}
                      onInspectWord={onInspectWord}
                    />{' '}
                    {showTranslations && (
                      <span className="text-[#78716C] dark:text-[#9CA3AF]">
                        — {row.exampleRoman}
                      </span>
                    )}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => speakEnglish(`${row.base}, ${row.past}, ${row.participle}. ${row.example}`, speechRate)}
                  aria-label={`Listen to ${row.base}`}
                  className="min-h-[38px] min-w-[38px] self-start sm:self-center shrink-0 inline-flex items-center justify-center rounded-lg bg-[#FFFCF5] dark:bg-[#232934] border border-[#E5DDD0] dark:border-[#303744] text-[#1E40AF] dark:text-[#60A5FA] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {page.kind === 'dictionary-page' && page.dictionaryEntries && (
          <div className="space-y-3">
            {page.dictionaryEntries.map((entry) => (
              <div
                key={entry.word}
                className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/85 dark:bg-[#1A1F27] p-4 space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-book text-xl font-bold text-[#1C1917] dark:text-[#FFFCF5]">
                        <SilentText
                          text={entry.word}
                          highlightSilent={highlightSilent}
                          onInspectWord={onInspectWord}
                        />
                      </span>
                      <span className="text-xs font-medium text-[#78716C] dark:text-[#9CA3AF]">
                        · {entry.pos}
                      </span>
                      <span className="font-formula text-xs text-[#1E40AF] dark:text-[#60A5FA]">
                        [{entry.spokenAs}]
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#1E40AF] dark:text-[#60A5FA]">
                      {entry.romanMeaning}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      speakEnglish(`${entry.word}. ${entry.example}`, speechRate)
                    }
                    aria-label={`Listen to ${entry.word}`}
                    className="min-h-[38px] min-w-[38px] shrink-0 inline-flex items-center justify-center rounded-lg bg-[#FFFCF5] dark:bg-[#232934] border border-[#E5DDD0] dark:border-[#303744] text-[#1E40AF] dark:text-[#60A5FA] hover:border-[#1E40AF] cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="pt-2 border-t border-[#EDE6DA] dark:border-[#262C36] space-y-1">
                  <p className="text-sm text-[#1C1917] dark:text-[#F5F2EB] leading-relaxed">
                    <SilentText
                      text={entry.example}
                      highlightSilent={highlightSilent}
                      onInspectWord={onInspectWord}
                    />
                  </p>
                  {showTranslations && (
                    <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                      {entry.exampleRoman}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {page.kind === 'master-quiz' && page.quizQuestions && (
          <QuizSection
            questions={page.quizQuestions}
            highlightSilent={highlightSilent}
            speechRate={speechRate}
            onInspectWord={onInspectWord}
          />
        )}

        {page.kind === 'notebook-back' && (
          <div className="space-y-5">
            {/* Interactive Daily Word Flashcards (Yaad Karne Wala Card Mode) */}
            {(() => {
              const deckWords =
                savedWords.length > 0
                  ? savedWords
                  : ['honest', 'knowledge', 'tomorrow', 'listen', 'patience', 'grateful', 'schedule', 'confident'];
              const currentWord = deckWords[flashIndex % deckWords.length];
              const dictEntry = lookupWordMeaning(currentWord);
              const silentInfo = analyzeWordSilentLetters(currentWord);

              return (
                <div className="rounded-xl border border-[#BFDBFE] dark:border-[#1E3A8A] bg-[#EFF6FF]/65 dark:bg-[#172554] p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-book text-lg font-bold text-[#1C1917] dark:text-[#FFFCF5]">
                        Flashcard Revision (Lafz Yaad Karein)
                      </h3>
                      <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                        {savedWords.length > 0
                          ? `Aapke save kiye hue ${savedWords.length} alfaaz mein se mashq`
                          : 'Rozmarra ke 8 zaroori starter alfaaz (Apne words save karein to woh yahan aayenge)'}
                      </p>
                    </div>
                    <span className="font-formula text-xs font-semibold text-[#1E40AF] dark:text-[#60A5FA] tabular-nums">
                      {(flashIndex % deckWords.length) + 1} / {deckWords.length}
                    </span>
                  </div>

                  <div className="rounded-xl bg-white dark:bg-[#14181F] border border-[#DFD7CA] dark:border-[#282E38] p-4 text-center space-y-2.5">
                    <p className="font-book text-3xl font-bold text-[#1C1917] dark:text-[#FFFCF5]">
                      <SilentText text={currentWord} highlightSilent={highlightSilent} />
                    </p>
                    {silentInfo.hasSilent && (
                      <p className="font-formula text-xs text-[#1E40AF] dark:text-[#60A5FA]">
                        Bolne ka tariqa: &quot;{silentInfo.spokenGuide}&quot;
                      </p>
                    )}

                    {flashRevealed ? (
                      <div className="pt-2 border-t border-black/5 dark:border-white/5 space-y-1">
                        <p className="text-sm font-semibold text-[#1E40AF] dark:text-[#60A5FA]">
                          {dictEntry?.meaning || 'Saved vocabulary word'}
                        </p>
                        {dictEntry?.example && (
                          <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                            {dictEntry.example}
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-[#78716C] dark:text-[#9CA3AF]">
                        Pehle khud matlab sochein, phir neeche &quot;Matlab Dekhein&quot; dabayein!
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => speakEnglish(currentWord, speechRate)}
                        className="min-h-[38px] px-3.5 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Aawaz Sunein</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFlashRevealed((v) => !v)}
                        className="min-h-[38px] px-3.5 rounded-lg border border-[#D6CEC0] dark:border-[#303744] bg-[#FFFCF5] dark:bg-[#1A1F27] text-xs font-semibold text-[#1C1917] dark:text-[#FFFCF5] cursor-pointer"
                      >
                        {flashRevealed ? 'Matlab Chhupayein' : 'Matlab Dekhein'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setFlashIndex((i) => (i + 1) % deckWords.length);
                          setFlashRevealed(false);
                        }}
                        className="min-h-[38px] px-3.5 rounded-lg bg-[#1C1917] dark:bg-[#FFFCF5] text-[#FFFCF5] dark:text-[#1C1917] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Agla Lafz</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}

            <div className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/80 dark:bg-[#1A1F27] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-book text-lg font-semibold text-[#1C1917] dark:text-[#FFFCF5]">
                  Practiced Sentences ({practicedSentences.length})
                </h3>
                <Mic className="w-4 h-4 text-[#1E40AF] dark:text-[#60A5FA]" />
              </div>
              {practicedSentences.length === 0 ? (
                <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
                  Kisi bhi jumle ke neeche &quot;Khud Bolo / Likho&quot; daba kar bol kar ya likh kar mashq karein — aapke mukammal kiye hue jumle yahan save honge.
                </p>
              ) : (
                <div className="space-y-1.5 max-h-48 overflow-y-auto book-scroll">
                  {practicedSentences.slice(0, 20).map((sent, i) => (
                    <div
                      key={`${sent}-${i}`}
                      className="text-xs rounded-lg border border-[#EDE6DA] dark:border-[#2E3542] bg-[#FFFCF5] dark:bg-[#13171E] px-3 py-2 flex items-center justify-between gap-2"
                    >
                      <span className="text-[#1C1917] dark:text-[#F5F2EB]">{sent}</span>
                      <button
                        type="button"
                        onClick={() => speakEnglish(sent, speechRate)}
                        aria-label="Listen practiced sentence"
                        className="text-[#1E40AF] dark:text-[#60A5FA] shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/80 dark:bg-[#1A1F27] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-book text-lg font-semibold text-[#1C1917] dark:text-[#FFFCF5]">
                  Saved Words ({savedWords.length})
                </h3>
                <Sparkles className="w-4 h-4 text-[#1E40AF] dark:text-[#60A5FA]" />
              </div>

              {savedWords.length === 0 ? (
                <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
                  Abhi koi word save nahi hua. Kitab ke kisi bhi page par kisi English word par tap karein aur Bookmark icon daba kar apni diary mein save karein!
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {savedWords.map((w) => {
                    const dict = lookupWordMeaning(w);
                    const silent = analyzeWordSilentLetters(w);
                    return (
                      <div
                        key={w}
                        className="rounded-lg border border-[#E5DDD0] dark:border-[#2E3542] bg-[#FFFCF5] dark:bg-[#13171E] p-3 flex items-center justify-between gap-2"
                      >
                        <button
                          type="button"
                          onClick={() => speakEnglish(w, speechRate)}
                          className="text-left min-w-0 flex-1 cursor-pointer"
                        >
                          <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                            <SilentText text={w} highlightSilent={highlightSilent} />
                            {silent.hasSilent && (
                              <span className="font-formula text-[11px] text-[#1E40AF] dark:text-[#60A5FA] ml-2">
                                "{silent.spokenGuide}"
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                            {dict?.meaning || 'Saved vocabulary word'}
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveSavedWord(w)}
                          aria-label={`Remove ${w}`}
                          className="min-h-[34px] min-w-[34px] inline-flex items-center justify-center rounded-lg text-[#78716C] hover:text-[#DC2626] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/80 dark:bg-[#1A1F27] p-4 space-y-3">
              <h3 className="font-book text-lg font-semibold text-[#1C1917] dark:text-[#FFFCF5]">
                Bookmarked Pages ({bookmarks.length})
              </h3>
              {bookmarks.length === 0 ? (
                <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
                  Kisi bhi page ke upar Bookmark icon par tap karke usay yahan save kar sakte hain.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {bookmarks.map((pNum) => {
                    const pInfo = BOOK_PAGES.find((p) => p.pageNumber === pNum);
                    return (
                      <button
                        key={pNum}
                        type="button"
                        onClick={() => onJumpToPage(pNum)}
                        className="rounded-lg border border-[#E5DDD0] dark:border-[#2E3542] bg-[#FFFCF5] dark:bg-[#13171E] px-3 py-2 text-left text-xs hover:border-[#1E40AF] cursor-pointer"
                      >
                        <strong className="text-[#1E40AF] dark:text-[#60A5FA] tabular-nums">
                          Page {pNum}
                        </strong>
                        {pInfo && (
                          <span className="text-[#57534E] dark:text-[#A8A29E] ml-1.5">
                            · {pInfo.chapterTitle}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {page.kind === 'doctors-guide' && page.doctorSpecialists && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {page.doctorSpecialists.map((doc) => (
                <div
                  key={doc.id}
                  className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/90 dark:bg-[#1A1F27] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start gap-3.5">
                    <DoctorOrganVisual visualKey={doc.visualKey} />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-book text-lg font-bold text-[#1C1917] dark:text-[#FFFCF5] leading-snug">
                            <SilentText
                              text={doc.title}
                              highlightSilent={highlightSilent}
                              onInspectWord={onInspectWord}
                            />
                          </h3>
                          <p className="font-formula text-[11px] text-[#1E40AF] dark:text-[#60A5FA]">
                            [{doc.spokenAs}]
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            speakEnglish(`${doc.title}. ${doc.sampleSentence}`, speechRate)
                          }
                          aria-label={`Listen to ${doc.title}`}
                          className="min-h-[36px] min-w-[36px] shrink-0 inline-flex items-center justify-center rounded-lg bg-[#EFF6FF] dark:bg-[#172554] text-[#1E40AF] dark:text-[#60A5FA] cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
                        {doc.organTag}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-[#44403C] dark:text-[#C4BEB4]">
                    <p>
                      <strong className="text-[#1E40AF] dark:text-[#60A5FA]">Kaise Pehchanein:</strong>{' '}
                      {doc.clueRoman}
                    </p>
                    <p>
                      <strong className="text-[#1C1917] dark:text-[#FFFCF5]">Kya Ilaj Karte Hain:</strong>{' '}
                      {doc.treatsRoman}
                    </p>
                    <p>
                      <strong className="text-[#1C1917] dark:text-[#FFFCF5]">Kab Jayein:</strong>{' '}
                      {doc.whenToVisitRoman}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#EDE6DA] dark:border-[#262C36] space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#FFFCF5]">
                        <SilentText
                          text={doc.sampleSentence}
                          highlightSilent={highlightSilent}
                          onInspectWord={onInspectWord}
                        />
                      </p>
                      <button
                        type="button"
                        onClick={() => speakEnglish(doc.sampleSentence, speechRate)}
                        aria-label="Listen to example sentence"
                        className="text-[#1E40AF] dark:text-[#60A5FA] shrink-0 p-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {showTranslations && (
                      <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                        {doc.sampleRoman}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {page.kind === 'vegetables-guide' && page.vegetablesList && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {page.vegetablesList.map((veg) => (
                <div
                  key={veg.id}
                  className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/90 dark:bg-[#1A1F27] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start gap-3.5">
                    <VegetableVisual visualKey={veg.visualKey} />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-book text-lg font-bold text-[#1C1917] dark:text-[#FFFCF5] leading-snug">
                            <SilentText
                              text={veg.english}
                              highlightSilent={highlightSilent}
                              onInspectWord={onInspectWord}
                            />
                          </h3>
                          <p className="font-formula text-[11px] text-[#1E40AF] dark:text-[#60A5FA]">
                            [{veg.spokenAs}]
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            speakEnglish(`${veg.english}. ${veg.sampleSentence}`, speechRate)
                          }
                          aria-label={`Listen to ${veg.english}`}
                          className="min-h-[36px] min-w-[36px] shrink-0 inline-flex items-center justify-center rounded-lg bg-[#EFF6FF] dark:bg-[#172554] text-[#1E40AF] dark:text-[#60A5FA] cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#15803D] dark:text-[#4ADE80]">
                        {veg.romanUrdu}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1 text-xs text-[#44403C] dark:text-[#C4BEB4]">
                    <p>{veg.categoryRoman}</p>
                    <p className="text-[#57534E] dark:text-[#9CA3AF]">
                      <strong>Tip:</strong> {veg.buyingTipRoman}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#EDE6DA] dark:border-[#262C36] space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#FFFCF5]">
                        <SilentText
                          text={veg.sampleSentence}
                          highlightSilent={highlightSilent}
                          onInspectWord={onInspectWord}
                        />
                      </p>
                      <button
                        type="button"
                        onClick={() => speakEnglish(veg.sampleSentence, speechRate)}
                        aria-label="Listen to sentence"
                        className="text-[#1E40AF] dark:text-[#60A5FA] shrink-0 p-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {showTranslations && (
                      <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                        {veg.sampleRoman}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {page.kind === 'body-parts-guide' && page.bodyPartsList && (
          <div className="space-y-5">
            {page.illustration && (
              <div className="rounded-2xl overflow-hidden border border-[#FBCFE8] dark:border-[#4C1D42] bg-white dark:bg-[#101520] shadow-sm">
                <div className="bg-gradient-to-b from-[#FFF7FA] to-[#F8FAFC] dark:from-[#171B26] dark:to-[#11151F] p-3 flex items-center justify-center">
                  <img
                    src={page.illustration}
                    alt={page.chapterTitle}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[380px] object-contain rounded-xl"
                  />
                </div>
                <div className="px-4 py-2.5 border-t border-[#FCE7F3] dark:border-[#2A303B] flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  <span className="font-semibold text-[#E11D48] dark:text-[#FDA4AF]">
                    Educational Cartoon Anatomy Chart · {page.bodyPartsList.length} Body Parts
                  </span>
                  <span>Kisi bhi lafz par tap karein aur real voice sunein</span>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {page.bodyPartsList.map((part) => (
                <div
                  key={part.id}
                  className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/95 dark:bg-[#1A1F27] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-bold text-[#0284C7] dark:text-[#38BDF8]">
                          {part.regionTag}
                        </p>
                        <h3 className="font-book text-lg font-bold text-[#1C1917] dark:text-[#FFFCF5] leading-snug">
                          <SilentText
                            text={part.english}
                            highlightSilent={highlightSilent}
                            onInspectWord={onInspectWord}
                          />
                        </h3>
                        <p className="font-formula text-[11px] text-[#1E40AF] dark:text-[#60A5FA]">
                          [{part.spokenAs}]
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          speakEnglish(`${part.english}. ${part.sampleSentence}`, speechRate)
                        }
                        aria-label={`Listen to ${part.english}`}
                        className="min-h-[36px] min-w-[36px] shrink-0 inline-flex items-center justify-center rounded-lg bg-[#FFF1F2] dark:bg-[#3B1221] text-[#E11D48] dark:text-[#FDA4AF] cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-sm font-semibold text-[#E11D48] dark:text-[#FDA4AF]">
                      {part.romanUrdu}
                    </p>
                  </div>

                  <p className="text-xs text-[#44403C] dark:text-[#C4BEB4] leading-relaxed">
                    <strong className="text-[#1C1917] dark:text-[#FFFCF5]">Yaad Rakhne Ki Tip:</strong>{' '}
                    {part.usageTipRoman}
                  </p>

                  <div className="pt-2.5 border-t border-[#EDE6DA] dark:border-[#262C36] space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#FFFCF5]">
                        <SilentText
                          text={part.sampleSentence}
                          highlightSilent={highlightSilent}
                          onInspectWord={onInspectWord}
                        />
                      </p>
                      <button
                        type="button"
                        onClick={() => speakEnglish(part.sampleSentence, speechRate)}
                        aria-label="Listen to example sentence"
                        className="text-[#E11D48] dark:text-[#FDA4AF] shrink-0 p-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {showTranslations && (
                      <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                        {part.sampleRoman}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {page.kind === 'pronunciation-master' && page.pronunciationMaster && (
          <PronunciationMasterView
            data={page.pronunciationMaster}
            highlightSilent={highlightSilent}
            showTranslations={showTranslations}
            speechRate={speechRate}
            onInspectWord={onInspectWord}
          />
        )}

        {page.kind === 'funny-posters-gallery' && page.funnyGallery && (
          <FunnyPostersAndAlbumView
            data={page.funnyGallery}
            highlightSilent={highlightSilent}
            showTranslations={showTranslations}
            speechRate={speechRate}
            onInspectWord={onInspectWord}
          />
        )}

        {page.kind === 'study-plan' && (
          <StudyPlanView
            studyDay={studyDay}
            completedStudyDays={completedStudyDays}
            practicedCount={practicedSentences.length}
            savedWordsCount={savedWords.length}
            highlightSilent={highlightSilent}
            speechRate={speechRate}
            onChangeStudyDay={(d) => onChangeStudyDay?.(d)}
            onCompleteStudyDay={(d) => onCompleteStudyDay?.(d)}
            onJumpToPage={onJumpToPage}
            onInspectWord={onInspectWord}
          />
        )}

        {page.kind === 'novel-story' && page.novelStory && (
          <NovelStoryView
            story={page.novelStory}
            highlightSilent={highlightSilent}
            speechRate={speechRate}
            onInspectWord={onInspectWord}
            onPracticeSuccess={onPracticeSuccess}
          />
        )}
      </div>

      {/* Bottom Running Page Number Footer */}
      <div className="pt-4 mt-6 border-t border-[#E5DDD0] dark:border-[#262C36] flex items-center justify-between text-[11px] text-[#78716C] dark:text-[#9CA3AF]">
        <span>SpeakUp · Colorful Natural English &amp; Roman Urdu Book</span>
        <span className="font-formula tabular-nums">
          {page.pageNumber} / {BOOK_PAGES.length}
        </span>
      </div>
    </div>
  );
};
