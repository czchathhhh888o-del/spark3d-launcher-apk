export type BookPageKind =
  | 'cover'
  | 'toc'
  | 'silent-rules'
  | 'grammar-lesson'
  | 'tenses-lesson'
  | 'sentence-builder'
  | 'qa-rules'
  | 'qa-pairs'
  | 'qa-drill'
  | 'friend-chat'
  | 'conversation'
  | 'reading-story'
  | 'silent-scanner'
  | 'sentence-directory'
  | 'roleplay-practice'
  | 'dictionary-page'
  | 'vocab-bank'
  | 'master-quiz'
  | 'notebook-back'
  | 'study-plan'
  | 'novel-story'
  | 'doctors-guide'
  | 'vegetables-guide'
  | 'body-parts-guide'
  | 'pronunciation-master'
  | 'funny-posters-gallery';

export interface PronunciationSoundCard {
  word: string;
  spokenAs: string;
  ruleBadge: string;
  romanMeaning: string;
  whyRoman: string;
  sampleSentence: string;
  sampleRoman: string;
}

export interface PronunciationRuleSection {
  id: string;
  tabLabel: string;
  levelTag: 'Basic' | 'Intermediate' | 'Advanced';
  title: string;
  romanExplanation: string;
  formulaRule: string;
  cards: PronunciationSoundCard[];
}

export interface PronunciationQuizItem {
  id: string;
  questionRoman: string;
  options: string[];
  correctIndex: number;
  explainRoman: string;
}

export interface FunnyPosterCard {
  id: string;
  tag: string;
  wrongLiteral: string;
  funnyImageNote: string;
  realEnglish: string;
  spokenAs: string;
  romanMeaning: string;
  whyTipRoman: string;
}

export interface VisualAlbumItem {
  id: string;
  category: string;
  english: string;
  spokenAs: string;
  romanUrdu: string;
  sampleSentence: string;
  sampleRoman: string;
}

export interface BodyPartItem {
  id: string;
  english: string;
  spokenAs: string;
  romanUrdu: string;
  regionTag: string;
  usageTipRoman: string;
  sampleSentence: string;
  sampleRoman: string;
}

export interface DoctorSpecialistItem {
  id: string;
  title: string;
  spokenAs: string;
  organTag: string;
  clueRoman: string;
  treatsRoman: string;
  whenToVisitRoman: string;
  sampleSentence: string;
  sampleRoman: string;
  visualKey: string;
}

export interface VegetableItem {
  id: string;
  english: string;
  spokenAs: string;
  romanUrdu: string;
  categoryRoman: string;
  buyingTipRoman: string;
  sampleSentence: string;
  sampleRoman: string;
  visualKey: string;
}

export interface WordMeaningItem {
  word: string;
  meaning: string;
  pronunciation?: string;
  silentNote?: string;
}

export interface SentenceLesson {
  id: string;
  english: string;
  romanUrdu: string;
  formula: string;
  howBuilt: string;
  wordMeanings: WordMeaningItem[];
  speaker?: string;
  contextNote?: string;
}

export interface SilentRuleItem {
  letter: string;
  ruleTitle: string;
  romanExplanation: string;
  examples: Array<{
    word: string;
    spokenAs: string;
    romanMeaning: string;
    sampleSentence: string;
    sampleRoman: string;
  }>;
}

export interface GrammarPoint {
  title: string;
  romanExplanation: string;
  formula: string;
  examples: SentenceLesson[];
}

export interface TenseCardItem {
  name: string;
  romanIdentity: string;
  formula: string;
  whenToUse: string;
  positive: SentenceLesson;
  negative: SentenceLesson;
  question: SentenceLesson;
}

export interface QAPairItem {
  id: string;
  situation: string;
  questionEnglish: string;
  questionRoman: string;
  questionFormula: string;
  questionWords: WordMeaningItem[];
  replies: Array<{
    tone: 'Simple' | 'Polite' | 'Friends';
    english: string;
    romanUrdu: string;
    howBuilt: string;
    wordMeanings: WordMeaningItem[];
  }>;
}

export interface ChatThreadMessage {
  id: string;
  sender: 'me' | 'friend';
  senderName: string;
  time: string;
  english: string;
  romanUrdu: string;
  howBuilt: string;
  wordMeanings: WordMeaningItem[];
  slangTip?: string;
}

export interface ChatThreadSection {
  title: string;
  romanSubtitle: string;
  messages: ChatThreadMessage[];
}

export interface ConversationLine {
  speaker: string;
  role: 'A' | 'B';
  english: string;
  romanUrdu: string;
  howBuilt: string;
  wordMeanings: WordMeaningItem[];
}

export interface ReadingParagraph {
  id: string;
  english: string;
  romanUrdu: string;
  grammarTip: string;
  keyWords: WordMeaningItem[];
}

export interface VocabVerbRow {
  base: string;
  past: string;
  participle: string;
  romanMeaning: string;
  spokenAs?: string;
  example: string;
  exampleRoman: string;
}

export interface QuizQuestionItem {
  id: string;
  category: string;
  promptEnglish: string;
  promptRoman: string;
  options: string[];
  correctIndex: number;
  explanationRoman: string;
}

export interface BookPageData {
  pageNumber: number;
  partName: string;
  partRoman: string;
  chapterNumber?: number;
  chapterTitle: string;
  chapterRomanTitle: string;
  kind: BookPageKind;
  introRoman?: string;
  illustration?: string;
  visualTheme?: string;
  silentRules?: SilentRuleItem[];
  grammarPoints?: GrammarPoint[];
  tenseCards?: TenseCardItem[];
  qaPairs?: QAPairItem[];
  chatSections?: ChatThreadSection[];
  slangList?: Array<{
    short: string;
    fullForm: string;
    romanMeaning: string;
    example: string;
    exampleRoman: string;
  }>;
  conversationTitle?: string;
  conversationScene?: string;
  conversationLines?: ConversationLine[];
  storyTitle?: string;
  storySubtitle?: string;
  storyParagraphs?: ReadingParagraph[];
  sentenceGroups?: Array<{
    category: string;
    romanCategory: string;
    items: SentenceLesson[];
  }>;
  roleplayScenarios?: RoleplayScenario[];
  dictionaryEntries?: DictionaryWordEntry[];
  vocabRows?: VocabVerbRow[];
  isRealExam?: boolean;
  quizQuestions?: QuizQuestionItem[];
  novelStory?: NovelStoryData;
  doctorSpecialists?: DoctorSpecialistItem[];
  vegetablesList?: VegetableItem[];
  bodyPartsList?: BodyPartItem[];
  pronunciationMaster?: {
    heroImage?: string;
    heroCaptionRoman?: string;
    vowelSummaryRoman?: string;
    theRuleSummaryRoman?: string;
    sections: PronunciationRuleSection[];
    quickQuiz?: PronunciationQuizItem[];
  };
  funnyGallery?: {
    posters: Array<{
      image: string;
      title: string;
      captionRoman: string;
    }>;
    funnyCards?: FunnyPosterCard[];
    visualAlbumItems?: VisualAlbumItem[];
    tongueTwisters?: Array<{
      id: string;
      level: string;
      english: string;
      romanMeaning: string;
      tipRoman: string;
    }>;
  };
}

export interface NovelLine {
  english: string;
  romanUrdu: string;
  note?: string;
}

export interface NovelStoryData {
  category:
    | 'Rich & Poor Mindset'
    | 'Business & Money'
    | 'Communication & Talking Skills'
    | 'Leadership & Career';
  readingMinutes: number;
  paragraphs: NovelLine[][];
  moralRoman: string;
}

export interface DictionaryWordEntry {
  word: string;
  pos: string;
  spokenAs: string;
  romanMeaning: string;
  example: string;
  exampleRoman: string;
}

export interface RoleplayScenario {
  id: string;
  title: string;
  partnerName: string;
  situationRoman: string;
  steps: Array<{
    partnerLine: string;
    partnerRoman: string;
    options: Array<{
      tone: string;
      english: string;
      romanUrdu: string;
      tipRoman: string;
    }>;
  }>;
}
