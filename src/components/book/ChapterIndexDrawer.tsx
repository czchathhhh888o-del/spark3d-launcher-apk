import React, { useMemo, useState } from 'react';
import { Bookmark, CornerDownLeft, Search, X } from 'lucide-react';
import { BOOK_PAGES } from '../../data/bookPages';
import type { BookPageData } from '../../types/book';

interface ChapterIndexDrawerProps {
  isOpen: boolean;
  currentPage: number;
  bookmarks: number[];
  onSelectPage: (pageNumber: number) => void;
  onClose: () => void;
}

type VolumeFilterId =
  | 'all'
  | 'basics'
  | 'fast-hi'
  | 'family'
  | 'doctors-veg'
  | 'grammar'
  | 'work'
  | 'stories'
  | 'encyclopedia'
  | 'dictionary'
  | 'idioms'
  | 'real-stories';

const VOLUME_FILTERS: { id: VolumeFilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'basics', label: 'Vowels, The & Phonics' },
  { id: 'fast-hi', label: 'Fast & Dost "Hi"' },
  { id: 'family', label: 'Daily & Family' },
  { id: 'doctors-veg', label: 'Doctors, Sabzi & Body' },
  { id: 'grammar', label: 'Q&A & Tenses' },
  { id: 'work', label: 'Strangers & Work' },
  { id: 'stories', label: 'Stories' },
  { id: 'encyclopedia', label: '250 Sentences' },
  { id: 'dictionary', label: 'A–Z Dictionary' },
  { id: 'idioms', label: 'Quiz, Diary & Plan' },
  { id: 'real-stories', label: 'Real Stories (End)' },
];

function matchesVolumeFilter(page: BookPageData, filter: VolumeFilterId): boolean {
  if (filter === 'all') return true;
  const pn = page.partName;
  switch (filter) {
    case 'basics':
      return (
        page.kind === 'cover' ||
        page.kind === 'toc' ||
        page.kind === 'pronunciation-master' ||
        page.kind === 'funny-posters-gallery' ||
        pn.startsWith('Part 0') ||
        pn.startsWith('Part 1 · Bunyad')
      );
    case 'fast-hi':
      return (
        pn.startsWith('Part 1 · English Kaise') ||
        pn.startsWith('Part 1 · Kab Kya') ||
        pn.startsWith('Part 2 · Dost Ka') ||
        pn.startsWith('Part 3 · Friends Chat') ||
        page.kind === 'friend-chat'
      );
    case 'family':
      return (
        pn.startsWith('Part 4') ||
        pn.startsWith('Part 5') ||
        pn.includes('Family Conversations') ||
        pn.includes('Friends Conversations')
      );
    case 'doctors-veg':
      return (
        pn.startsWith('Volume 5B') ||
        pn.startsWith('Volume 5C') ||
        pn.startsWith('Volume 5D') ||
        page.kind === 'doctors-guide' ||
        page.kind === 'vegetables-guide' ||
        page.kind === 'body-parts-guide'
      );
    case 'grammar':
      return (
        pn.startsWith('Part 1 · Grammar') ||
        pn.startsWith('Part 1 · Tenses') ||
        pn.startsWith('Part 1 · Sentence') ||
        pn.startsWith('Part 2 · Sawal') ||
        pn.startsWith('Part 2 · Interactive') ||
        pn.startsWith('Volume 6 · Complete Grammar')
      );
    case 'work':
      return (
        pn.startsWith('Part 6') ||
        pn.startsWith('Part 7') ||
        pn.startsWith('Volume 6 · Professional')
      );
    case 'stories':
      return (
        pn.startsWith('Part 8') ||
        pn.startsWith('Volume 7') ||
        pn.startsWith('Volume 8 · Long') ||
        page.kind === 'reading-story' ||
        page.kind === 'silent-scanner'
      );
    case 'encyclopedia':
      return /^Volume 8[A-J]\b/.test(pn);
    case 'dictionary':
      return pn.startsWith('Volume 9') || page.kind === 'vocab-bank';
    case 'idioms':
      return (
        pn.startsWith('Volume 10') ||
        pn.startsWith('Volume 11') ||
        (pn.startsWith('Volume 12') && page.kind === 'study-plan') ||
        page.kind === 'master-quiz' ||
        page.kind === 'notebook-back' ||
        page.kind === 'study-plan'
      );
    case 'real-stories':
      return page.kind === 'novel-story';
    default:
      return true;
  }
}

export const ChapterIndexDrawer: React.FC<ChapterIndexDrawerProps> = ({
  isOpen,
  currentPage,
  bookmarks,
  onSelectPage,
  onClose,
}) => {
  const [query, setQuery] = useState('');
  const [volumeFilter, setVolumeFilter] = useState<VolumeFilterId>('all');
  const [jumpInput, setJumpInput] = useState('');

  const filteredPages = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BOOK_PAGES.filter((p) => {
      if (!matchesVolumeFilter(p, volumeFilter)) return false;
      if (!q) return true;

      const headerBlob = [
        `page ${p.pageNumber}`,
        `p.${p.pageNumber}`,
        p.partName,
        p.partRoman,
        p.chapterTitle,
        p.chapterRomanTitle,
        p.introRoman || '',
        p.conversationTitle || '',
        p.storyTitle || '',
      ]
        .join(' ')
        .toLowerCase();

      if (headerBlob.includes(q)) return true;

      if (p.doctorSpecialists) {
        const hit = p.doctorSpecialists.some(
          (d) =>
            d.title.toLowerCase().includes(q) ||
            d.organTag.toLowerCase().includes(q) ||
            d.treatsRoman.toLowerCase().includes(q)
        );
        if (hit) return true;
      }

      if (p.vegetablesList) {
        const hit = p.vegetablesList.some(
          (v) =>
            v.english.toLowerCase().includes(q) ||
            v.romanUrdu.toLowerCase().includes(q)
        );
        if (hit) return true;
      }

      if (p.bodyPartsList) {
        const hit = p.bodyPartsList.some(
          (b) =>
            b.english.toLowerCase().includes(q) ||
            b.romanUrdu.toLowerCase().includes(q) ||
            b.regionTag.toLowerCase().includes(q) ||
            b.usageTipRoman.toLowerCase().includes(q)
        );
        if (hit) return true;
      }

      if (p.dictionaryEntries) {
        const hit = p.dictionaryEntries.some(
          (d) =>
            d.word.toLowerCase().includes(q) ||
            d.romanMeaning.toLowerCase().includes(q) ||
            d.example.toLowerCase().includes(q)
        );
        if (hit) return true;
      }

      if (p.sentenceGroups) {
        const hit = p.sentenceGroups.some(
          (g) =>
            g.category.toLowerCase().includes(q) ||
            g.romanCategory.toLowerCase().includes(q) ||
            g.items.some(
              (s) =>
                s.english.toLowerCase().includes(q) ||
                s.romanUrdu.toLowerCase().includes(q)
            )
        );
        if (hit) return true;
      }

      if (p.novelStory) {
        const hit =
          p.novelStory.category.toLowerCase().includes(q) ||
          p.novelStory.moralRoman.toLowerCase().includes(q) ||
          p.novelStory.paragraphs.some((para) =>
            para.some(
              (line) =>
                line.english.toLowerCase().includes(q) ||
                line.romanUrdu.toLowerCase().includes(q)
            )
          );
        if (hit) return true;
      }

      return false;
    });
  }, [query, volumeFilter]);

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(jumpInput);
    if (!Number.isFinite(num) || num < 1) return;
    const clamped = Math.max(1, Math.min(BOOK_PAGES.length, Math.round(num)));
    onSelectPage(clamped);
    setJumpInput('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        onClick={onClose}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FFFCF5] dark:bg-[#14181F] text-[#1C1917] dark:text-[#F5F2EB] border-r border-[#DFD7CA] dark:border-[#282E38] h-full flex flex-col shadow-2xl">
        <div className="px-5 py-4 border-b border-[#E5DDD0] dark:border-[#262C36] flex items-center justify-between gap-3">
          <div>
            <h2 className="font-book text-xl font-bold">Fehrist &amp; Search</h2>
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
              Tamam {BOOK_PAGES.length} pages mein se kisi par bhi jayein
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close index"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg hover:bg-[#E5E9F0] dark:hover:bg-[#232934] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 border-b border-[#E5DDD0] dark:border-[#262C36] space-y-3">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Lafz, topic, Abbu, Wednesday..."
                className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#D6CEC0] dark:border-[#303744] bg-white dark:bg-[#1A1F27] text-sm focus:outline-none focus:border-[#1E40AF]"
              />
            </div>

            <form onSubmit={handleJumpSubmit} className="flex items-center gap-1 shrink-0">
              <input
                type="number"
                min={1}
                max={BOOK_PAGES.length}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                placeholder="P.#"
                aria-label="Go to page number"
                className="w-16 h-10 px-2 rounded-lg border border-[#D6CEC0] dark:border-[#303744] bg-white dark:bg-[#1A1F27] text-sm font-formula tabular-nums focus:outline-none focus:border-[#1E40AF]"
              />
              <button
                type="submit"
                aria-label="Jump to page"
                className="h-10 px-2.5 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <CornerDownLeft className="w-3.5 h-3.5" />
                <span>Go</span>
              </button>
            </form>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {VOLUME_FILTERS.map((vf) => (
              <button
                key={vf.id}
                type="button"
                onClick={() => setVolumeFilter(vf.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  volumeFilter === vf.id
                    ? 'bg-[#1E40AF] border-[#1E40AF] text-white'
                    : 'bg-white dark:bg-[#1A1F27] border-[#D6CEC0] dark:border-[#303744] text-[#57534E] dark:text-[#A8A29E] hover:border-[#1E40AF]'
                }`}
              >
                {vf.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto book-scroll p-3 space-y-1.5">
          {filteredPages.length === 0 ? (
            <p className="text-sm text-[#57534E] dark:text-[#A8A29E] text-center py-8">
              Koi page nahi mila. Koi aur lafz ya volume filter try karein!
            </p>
          ) : (
            filteredPages.map((p) => {
              const active = p.pageNumber === currentPage;
              const bookmarked = bookmarks.includes(p.pageNumber);
              return (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => {
                    onSelectPage(p.pageNumber);
                    onClose();
                  }}
                  className={`w-full text-left rounded-xl px-3.5 py-2.5 flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1E40AF] text-white'
                      : 'hover:bg-[#E5E9F0]/80 dark:hover:bg-[#1E242D]'
                  }`}
                >
                  <div className="min-w-0">
                    <p
                      className={`text-[11px] font-medium truncate ${
                        active ? 'text-[#CCFBF1]' : 'text-[#1E40AF] dark:text-[#60A5FA]'
                      }`}
                    >
                      {p.partName}
                    </p>
                    <p className="text-sm font-semibold truncate">{p.chapterTitle}</p>
                    <p
                      className={`text-xs truncate ${
                        active ? 'text-white/80' : 'text-[#57534E] dark:text-[#A8A29E]'
                      }`}
                    >
                      {p.chapterRomanTitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
                    {bookmarked && (
                      <Bookmark
                        className={`w-3.5 h-3.5 ${
                          active ? 'text-white fill-white' : 'text-[#DC2626] fill-[#DC2626]'
                        }`}
                      />
                    )}
                    <span className="font-formula text-xs tabular-nums opacity-85">
                      P.{p.pageNumber}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>
    </div>
  );
};

