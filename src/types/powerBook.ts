export type LanguageMode = 'both' | 'en' | 'ur';

export type AppView = 'cover' | 'index' | 'reader' | 'pdf' | 'github';

export interface PowerLaw {
  number: number;
  roman: string;
  titleEn: string;
  titleUr: string;
  judgmentEn: string;
  judgmentUr: string;
  historicalCaseTitleEn: string;
  historicalCaseTitleUr: string;
  historicalCaseEn: string;
  historicalCaseUr: string;
  keysToPowerEn: string;
  keysToPowerUr: string;
  tacticsEn: string[];
  tacticsUr: string[];
  reversalEn: string;
  reversalUr: string;
  quoteEn: string;
  quoteUr: string;
  quoteAuthor: string;
}

export interface BookMeta {
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  authorsEn: string;
  authorsUr: string;
  editionEn: string;
  editionUr: string;
  prefaceTitleEn: string;
  prefaceTitleUr: string;
  prefaceParagraphsEn: string[];
  prefaceParagraphsUr: string[];
  quoteEn: string;
  quoteUr: string;
  quoteAuthor: string;
}
