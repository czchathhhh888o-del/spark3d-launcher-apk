import { BOOK_BODY_PARTS_PAGES } from './bookBodyParts';
import { BOOK_COMMUNICATION_PAGES } from './bookCommunicationChapters';
import { BOOK_DAILY_AND_SENTENCES_PAGES } from './bookDailyAndSentences';
import { BOOK_DICTIONARY_AND_IDIOMS_PAGES } from './bookDictionaryAZ';
import { BOOK_DOCTORS_AND_VEGETABLES_PAGES } from './bookDoctorsAndVegetables';
import { BOOK_FAMILY_AND_FRIENDS_PAGES } from './bookFamilyAndFriends';
import { BOOK_GRAMMAR_AND_STORIES_PAGES } from './bookGrammarAndStories';
import { BOOK_PART_1_PAGES } from './bookPart1';
import { BOOK_PART_2_PAGES } from './bookPart2';
import { BOOK_PART_3_PAGES } from './bookPart3';
import {
  BOOK_CHAPTER_ONE_START_PAGE,
  BOOK_MISTAKES_AND_GLUE_PAGES,
  BOOK_PHONICS_PAGES,
  BOOK_STUDY_PLAN_END_PAGE,
} from './bookPhonicsAndMistakes';
import { BOOK_PRONUNCIATION_AND_FUN_PAGES } from './bookPronunciationAndFun';
import { BOOK_REAL_STORIES_A } from './bookRealStoriesA';
import { BOOK_REAL_STORIES_B } from './bookRealStoriesB';
import { BOOK_ENCYCLOPEDIA_PAGES } from './bookSentenceEncyclopedia';
import { BOOK_SPEAKING_AND_FRIEND_HI_PAGES } from './bookSpeakingAndFriendHi';
import type { BookPageData } from '../types/book';

const RAW_ORDERED_PAGES: BookPageData[] = [
  // LEVEL 1 (Sabse Pehle): Cover, Fehrist, Chapter 1 Shuruat, Zero Phonics, Vowels/The/Pronunciation & Funny Posters
  ...BOOK_PART_1_PAGES.slice(0, 2),
  BOOK_CHAPTER_ONE_START_PAGE,
  ...BOOK_PHONICS_PAGES,
  ...BOOK_PRONUNCIATION_AND_FUN_PAGES,
  ...BOOK_PART_1_PAGES.slice(2, 5),

  // LEVEL 2 (Bolna Shuru Karein): English Kaise Bolein, Fast English (Gonna/Wanna) & Kab Kya Bolna Hai?
  ...BOOK_SPEAKING_AND_FRIEND_HI_PAGES.slice(0, 3),

  // LEVEL 3 (Dost Ka "Hi" Long Master Chapter & WhatsApp Friend Chat)
  ...BOOK_SPEAKING_AND_FRIEND_HI_PAGES.slice(3),
  ...BOOK_PART_2_PAGES.filter((p) => p.kind === 'friend-chat'),

  // LEVEL 4 (Rozana Ghar, Daily Routine, Padosi, Family & Sabzi/Doctors)
  ...BOOK_DAILY_AND_SENTENCES_PAGES,
  ...BOOK_FAMILY_AND_FRIENDS_PAGES.filter(
    (p) => p.kind === 'conversation' && p.partName.startsWith('Volume 5')
  ),
  ...BOOK_GRAMMAR_AND_STORIES_PAGES.filter((p) =>
    p.partName.startsWith('Volume 5')
  ),
  ...BOOK_FAMILY_AND_FRIENDS_PAGES.filter(
    (p) => p.kind === 'conversation' && !p.partName.startsWith('Volume 5')
  ),
  ...BOOK_DOCTORS_AND_VEGETABLES_PAGES,
  ...BOOK_BODY_PARTS_PAGES,

  // LEVEL 5 (Sawal-Jawab, Aam Galtiyan, 6 Power Formulas, Core Grammar & 12 Tenses — Step by Step!)
  ...BOOK_PART_2_PAGES.filter((p) => p.kind !== 'friend-chat'),
  ...BOOK_MISTAKES_AND_GLUE_PAGES,
  ...BOOK_PART_1_PAGES.slice(5),
  ...BOOK_GRAMMAR_AND_STORIES_PAGES.filter((p) => p.kind === 'grammar-lesson'),

  // LEVEL 6 (Bahar Ki Duniya: Strangers, Travel, Market, Office & Freelancing)
  ...BOOK_COMMUNICATION_PAGES,
  ...BOOK_GRAMMAR_AND_STORIES_PAGES.filter(
    (p) => p.kind === 'conversation' && !p.partName.startsWith('Volume 5')
  ),
  ...BOOK_PART_3_PAGES.filter(
    (p) => p.kind === 'conversation' || p.kind === 'grammar-lesson'
  ),

  // LEVEL 7 (Reading Practice Stories, Silent Scanner & 250-Topic Everyday Encyclopedia)
  ...BOOK_PART_3_PAGES.filter(
    (p) => p.kind === 'reading-story' || p.kind === 'silent-scanner'
  ),
  ...BOOK_FAMILY_AND_FRIENDS_PAGES.filter((p) => p.kind === 'reading-story'),
  ...BOOK_GRAMMAR_AND_STORIES_PAGES.filter((p) => p.kind === 'reading-story'),
  ...BOOK_ENCYCLOPEDIA_PAGES,

  // LEVEL 8 (Complete A-Z Dictionary, Irregular Verbs, Phrasal Verbs & Idioms)
  ...BOOK_PART_3_PAGES.filter((p) => p.kind === 'vocab-bank'),
  ...BOOK_DICTIONARY_AND_IDIOMS_PAGES.filter((p) => p.kind !== 'master-quiz'),

  // LEVEL 9 (Tests, Personal Flashcard Diary & 365-Day Master Roadmap)
  ...BOOK_PART_3_PAGES.filter((p) => p.kind === 'master-quiz'),
  ...BOOK_DICTIONARY_AND_IDIOMS_PAGES.filter((p) => p.kind === 'master-quiz'),
  ...BOOK_PART_3_PAGES.filter((p) => p.kind === 'notebook-back'),
  BOOK_STUDY_PLAN_END_PAGE,

  // LEVEL 10 (Separate Final Chapter): Pure-English Real Book Stories (Rich, Poor, Business & Professional Skills)
  ...BOOK_REAL_STORIES_A,
  ...BOOK_REAL_STORIES_B,
];

export const BOOK_PAGES: BookPageData[] = RAW_ORDERED_PAGES.map(
  (page, index) => ({
    ...page,
    pageNumber: index + 1,
  })
);

export const TOTAL_BOOK_PAGES = BOOK_PAGES.length;
