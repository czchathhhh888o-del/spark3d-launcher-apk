import { DICTIONARY_PAGES_AM, type CompactDictPage } from './dictionaryEntriesAM';
import { DICTIONARY_PAGES_NZ } from './dictionaryEntriesNZ';
import { CORE_SPOKEN_3000_PART1 } from './coreSpoken3000Part1';
import { CORE_SPOKEN_3000_PART2 } from './coreSpoken3000Part2';
import { CORE_SPOKEN_3000_PART3 } from './coreSpoken3000Part3';
import { CORE_SPOKEN_3000_PART4 } from './coreSpoken3000Part4';

function deduplicateCore3000Pages(): CompactDictPage[] {
  const seen = new Set<string>();
  for (const page of [...DICTIONARY_PAGES_AM, ...DICTIONARY_PAGES_NZ]) {
    for (const entry of page.entries) {
      seen.add(entry[0].toLowerCase().trim());
    }
  }

  const rawCorePages = [
    ...CORE_SPOKEN_3000_PART1,
    ...CORE_SPOKEN_3000_PART2,
    ...CORE_SPOKEN_3000_PART3,
    ...CORE_SPOKEN_3000_PART4,
  ];

  const dedupedPages: CompactDictPage[] = [];
  for (const page of rawCorePages) {
    const filteredEntries = page.entries.filter((entry) => {
      const key = entry[0].toLowerCase().trim();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    if (filteredEntries.length > 0) {
      dedupedPages.push({
        ...page,
        entries: filteredEntries,
      });
    }
  }
  return dedupedPages;
}

export const CORE_SPOKEN_3000_PAGES: CompactDictPage[] = deduplicateCore3000Pages();

export const ALL_DICTIONARY_COMPACT_PAGES: CompactDictPage[] = [
  ...DICTIONARY_PAGES_AM,
  ...DICTIONARY_PAGES_NZ,
  ...CORE_SPOKEN_3000_PAGES,
];
