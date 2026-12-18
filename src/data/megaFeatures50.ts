export type MegaCategory =
  | 'Daily Life'
  | 'Speaking & Accent'
  | 'Smart Grammar'
  | 'Vocabulary Boost'
  | 'Career & Tech'
  | 'Fun Games & Mindset';

export type MegaSpecialTool =
  | 'intro-builder'
  | 'since-for-calc'
  | 'strong-upgrade'
  | 'word-multiplier'
  | 'email-composer'
  | 'number-reader'
  | 'emoji-decoder'
  | 'speed-blitz'
  | 'word-scramble'
  | 'goal-planner';

export interface MegaFeatureEntry {
  english: string;
  romanUrdu: string;
  spokenHint?: string;
  contrast?: string;
  note?: string;
}

export interface MegaFeatureQuiz {
  questionRoman: string;
  options: string[];
  correctIndex: number;
  explainRoman: string;
}

export interface MegaFeatureItem {
  id: number;
  title: string;
  romanTitle: string;
  category: MegaCategory;
  shortDesc: string;
  tipRoman: string;
  specialTool?: MegaSpecialTool;
  entries: MegaFeatureEntry[];
  quiz: MegaFeatureQuiz[];
}

export const MEGA_CATEGORIES: Array<'All' | MegaCategory> = [
  'All',
  'Daily Life',
  'Speaking & Accent',
  'Smart Grammar',
  'Vocabulary Boost',
  'Career & Tech',
  'Fun Games & Mindset',
];

import { MEGA_FEATURES_PART_1 } from './megaFeatures50Part1';
import { MEGA_FEATURES_PART_2 } from './megaFeatures50Part2';

export const ALL_50_FEATURES: MegaFeatureItem[] = [
  ...MEGA_FEATURES_PART_1,
  ...MEGA_FEATURES_PART_2,
];
