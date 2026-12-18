import type { BookPageData } from '../types/book';
import { DICTIONARY_PAGES_AM, buildDictionaryPage } from './dictionaryEntriesAM';
import { DICTIONARY_PAGES_NZ, EXTRA_QUIZ_PAGES } from './dictionaryEntriesNZ';
import { CORE_SPOKEN_3000_PAGES } from './coreSpoken3000All';

export const BOOK_DICTIONARY_AND_IDIOMS_PAGES: BookPageData[] = [
  ...DICTIONARY_PAGES_AM.map(buildDictionaryPage),
  ...DICTIONARY_PAGES_NZ.map(buildDictionaryPage),
  ...CORE_SPOKEN_3000_PAGES.map(buildDictionaryPage),
  ...EXTRA_QUIZ_PAGES,
];
