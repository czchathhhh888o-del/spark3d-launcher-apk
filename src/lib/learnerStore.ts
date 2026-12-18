import type { LearnerProgress } from '../types/learning';

const STORAGE_KEY = 'bolenglish_studio_progress_v1';

const STARTER_WORDS = [
  'Hello',
  'Please',
  'Thank you',
  'Understand',
  'Morning',
  'Tomorrow',
  'Because',
  'Friend',
];

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayIsoDate(): string {
  const dt = new Date();
  dt.setDate(dt.getDate() - 1);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDefaultProgress(): LearnerProgress {
  return {
    level: 'beginner',
    xp: 0,
    streakDays: 1,
    lastActiveDate: getTodayIsoDate(),
    studyDay: 1,
    completedStudyDays: [],
    completedLessonPages: [],
    bookmarkedPages: [],
    savedWords: STARTER_WORDS,
    masteredWords: [],
    practicedSentences: [],
    quizHighScore: 0,
    quizzesCompleted: 0,
    speechRate: 1,
    voiceId: 'Charon',
    highlightSilent: true,
    showRoman: true,
    isDark: false,
  };
}

export function loadLearnerProgress(): LearnerProgress {
  const defaults = getDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<LearnerProgress>;
    const merged: LearnerProgress = {
      ...defaults,
      ...parsed,
      completedStudyDays: Array.isArray(parsed.completedStudyDays)
        ? parsed.completedStudyDays
        : defaults.completedStudyDays,
      completedLessonPages: Array.isArray(parsed.completedLessonPages)
        ? parsed.completedLessonPages
        : defaults.completedLessonPages,
      bookmarkedPages: Array.isArray(parsed.bookmarkedPages)
        ? parsed.bookmarkedPages
        : defaults.bookmarkedPages,
      savedWords:
        Array.isArray(parsed.savedWords) && parsed.savedWords.length > 0
          ? parsed.savedWords
          : defaults.savedWords,
      masteredWords: Array.isArray(parsed.masteredWords)
        ? parsed.masteredWords
        : defaults.masteredWords,
      practicedSentences: Array.isArray(parsed.practicedSentences)
        ? parsed.practicedSentences
        : defaults.practicedSentences,
    };

    const today = getTodayIsoDate();
    const yesterday = getYesterdayIsoDate();
    if (merged.lastActiveDate !== today) {
      if (merged.lastActiveDate === yesterday) {
        merged.streakDays = Math.max(1, merged.streakDays + 1);
      } else {
        merged.streakDays = 1;
      }
      merged.lastActiveDate = today;
    }

    return merged;
  } catch {
    return defaults;
  }
}

export function saveLearnerProgress(progress: LearnerProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota failures
  }
}
