import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { SentenceLesson } from '../../types/book';
import { SentenceLessonCard } from './SentenceLessonCard';

interface SentenceGroup {
  category: string;
  romanCategory: string;
  items: SentenceLesson[];
}

interface SentenceDirectoryViewProps {
  groups: SentenceGroup[];
  highlightSilent: boolean;
  showTranslations: boolean;
  speechRate: 0.75 | 1;
  onInspectWord: (word: string) => void;
  onPracticeSuccess?: (sentence: string) => void;
}

export const SentenceDirectoryView: React.FC<SentenceDirectoryViewProps> = ({
  groups,
  highlightSilent,
  showTranslations,
  speechRate,
  onInspectWord,
  onPracticeSuccess,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return groups
      .filter((g) => selectedCategory === 'all' || g.category === selectedCategory)
      .map((g) => ({
        ...g,
        items: g.items.filter((item) => {
          if (!q) return true;
          return (
            item.english.toLowerCase().includes(q) ||
            item.romanUrdu.toLowerCase().includes(q) ||
            item.howBuilt.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((g) => g.items.length > 0);
  }, [groups, query, selectedCategory]);

  return (
    <div className="space-y-4">
      <div className="space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any sentence (sorry, food, battery, proud, help, late...)"
            className="w-full h-10 pl-9 pr-3 rounded-xl border border-[#D6CEC0] dark:border-[#303744] bg-white dark:bg-[#191E26] text-sm focus:outline-none focus:border-[#1E40AF]"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#1E40AF] text-white'
                : 'bg-white/80 dark:bg-[#1D232C] text-[#44403C] dark:text-[#D6D3D1] border border-[#E5DDD0] dark:border-[#2E3542]'
            }`}
          >
            All Sentences
          </button>
          {groups.map((g) => (
            <button
              key={g.category}
              type="button"
              onClick={() => setSelectedCategory(g.category)}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === g.category
                  ? 'bg-[#1E40AF] text-white'
                  : 'bg-white/80 dark:bg-[#1D232C] text-[#44403C] dark:text-[#D6D3D1] border border-[#E5DDD0] dark:border-[#2E3542]'
              }`}
            >
              {g.category}
            </button>
          ))}
        </div>
      </div>

      {filteredGroups.length === 0 ? (
        <div className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/75 dark:bg-[#1A1F27] p-6 text-center text-sm text-[#57534E] dark:text-[#A8A29E]">
          Koi jumla nahi mila — koi aur lafz search karein ya "All Sentences" chunein.
        </div>
      ) : (
        <div className="space-y-5">
          {filteredGroups.map((g) => (
            <div key={g.category} className="space-y-2.5">
              <div className="flex items-baseline justify-between gap-2 border-b border-[#E5DDD0] dark:border-[#262C36] pb-1.5">
                <h3 className="font-book text-base sm:text-lg font-semibold text-[#1C1917] dark:text-[#FFFCF5]">
                  {g.category}
                </h3>
                <span className="text-xs text-[#1E40AF] dark:text-[#60A5FA]">
                  {g.romanCategory}
                </span>
              </div>
              <div className="space-y-2.5">
                {g.items.map((item) => (
                  <SentenceLessonCard
                    key={item.id}
                    lesson={item}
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
    </div>
  );
};
