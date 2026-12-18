import type { BookPageData, SentenceLesson } from '../types/book';
import {
  ENCYCLOPEDIA_TOPICS_A,
  type CompactTopicPage,
} from './encyclopediaSentencesA';
import { ENCYCLOPEDIA_TOPICS_B } from './encyclopediaSentencesB';

function buildGroupLessons(topic: CompactTopicPage, topicIdx: number): SentenceLesson[] {
  return topic.items.map((row, i) => {
    const [english, romanUrdu, formula, howBuilt, keywords] = row;
    const wordMeanings = keywords
      .split('|')
      .filter(Boolean)
      .map((pair) => {
        const [word, meaning] = pair.split('=');
        return { word: (word || '').trim(), meaning: (meaning || '').trim() };
      });

    return {
      id: `enc-${topicIdx}-${i}`,
      english,
      romanUrdu,
      formula,
      howBuilt,
      wordMeanings,
    };
  });
}

// Consolidate 250 micro-topics into 50 rich, multi-lesson Encyclopedia pages
// (5 themed topics = 30 structured sentences per page, zero lost content!)
const ALL_TOPICS: CompactTopicPage[] = [
  ...ENCYCLOPEDIA_TOPICS_A,
  ...ENCYCLOPEDIA_TOPICS_B,
];

const TOPICS_PER_PAGE = 5;

export const BOOK_ENCYCLOPEDIA_PAGES: BookPageData[] = (() => {
  const pages: BookPageData[] = [];
  for (let start = 0; start < ALL_TOPICS.length; start += TOPICS_PER_PAGE) {
    const chunk = ALL_TOPICS.slice(start, start + TOPICS_PER_PAGE);
    const first = chunk[0];
    const last = chunk[chunk.length - 1];
    const startNum = start + 1;
    const endNum = start + chunk.length;

    const cleanTitle = (t: string) => t.replace(/^\d+\.\s*/, '');

    pages.push({
      pageNumber: 0,
      partName: first.volume,
      partRoman: first.volumeRoman,
      chapterTitle: `Topics ${startNum}–${endNum}: ${cleanTitle(first.title)} → ${cleanTitle(last.title)}`,
      chapterRomanTitle: chunk.map((c) => c.romanTitle).slice(0, 3).join(' · '),
      kind: 'sentence-directory',
      introRoman: `Is ek safhe mein ${chunk.length} mukammal rozmarra topics (${chunk.reduce((acc, c) => acc + c.items.length, 0)} jumle) shamil hain. Upar filter ya search se kisi bhi topic par jayein!`,
      sentenceGroups: chunk.map((topic, offset) => ({
        category: topic.title,
        romanCategory: topic.romanTitle,
        items: buildGroupLessons(topic, start + offset),
      })),
    });
  }
  return pages;
})();
