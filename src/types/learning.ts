import type { NaturalVoiceId } from '../lib/speechEngine';

export type StudioTab =
  | 'dashboard'
  | 'lessons'
  | 'speak'
  | 'grammar'
  | 'vocab'
  | 'tools50'
  | 'exam';

export type LearnerLevel = 'beginner' | 'daily' | 'fluent';

export interface LearnerProgress {
  level: LearnerLevel;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  studyDay: number;
  completedStudyDays: number[];
  completedLessonPages: number[];
  bookmarkedPages: number[];
  savedWords: string[];
  masteredWords: string[];
  practicedSentences: string[];
  quizHighScore: number;
  quizzesCompleted: number;
  speechRate: 0.75 | 1;
  voiceId: NaturalVoiceId;
  highlightSilent: boolean;
  showRoman: boolean;
  isDark: boolean;
}
