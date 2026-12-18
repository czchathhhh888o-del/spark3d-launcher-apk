export type LanguageMode = 'both' | 'en' | 'ur';

export type AppView = 'cover' | 'books' | 'reader' | 'pdf' | 'github';

export type BookCategory =
  | 'Mindset & Psychology'
  | 'Habits & Productivity'
  | 'Wealth & Strategy'
  | 'Communication & Influence'
  | 'Philosophy & Wisdom';

export type BookSymbol =
  | 'sun'
  | 'compass'
  | 'brain'
  | 'coin'
  | 'flame'
  | 'hourglass'
  | 'crown'
  | 'leaf'
  | 'chess'
  | 'owl'
  | 'mountain'
  | 'wave'
  | 'spark'
  | 'key'
  | 'book'
  | 'shield'
  | 'lotus'
  | 'prism';

export interface BookChapter {
  titleEn: string;
  titleUr: string;
  bodyEn: string;
  bodyUr: string;
}

export interface BookEntry {
  id: number;
  fromPhoto?: boolean;
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  authorEn: string;
  authorUr: string;
  category: BookCategory;
  categoryUr: string;
  coverBg: string;
  coverAccent: string;
  coverText: string;
  symbol: BookSymbol;
  overviewEn: string;
  overviewUr: string;
  chapters: BookChapter[];
  quoteEn: string;
  quoteUr: string;
  actionsEn: string[];
  actionsUr: string[];
  endSealEn: string;
  endSealUr: string;
}

export interface CompendiumMeta {
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  editorEn: string;
  editorUr: string;
  prefaceTitleEn: string;
  prefaceTitleUr: string;
  prefaceParagraphsEn: string[];
  prefaceParagraphsUr: string[];
  quoteEn: string;
  quoteUr: string;
  quoteAuthor: string;
}
