import type { Level } from '../data/levels';

export type Profile = { name: string; level: Level; placementDone: boolean; createdAt: string };
export type Stats = {
  score: number;
  correct: number;
  wrong: number;
  streakDays: number;
  lastStudyDate: string | null;
  mistakesMastered: number;
  perfectStreak: number;
};
export type TrophyUnlock = { id: string; unlockedAt: string };

export type MistakeSource = 'exercise' | 'exam' | 'reading' | 'game' | 'music';
export const MISTAKE_SOURCES: readonly MistakeSource[] = ['exercise', 'exam', 'reading', 'game', 'music'];
export type Mistake = { itemId: string; source: MistakeSource; createdAt: string; consecutiveCorrect: number };

export type AppState = {
  schemaVersion: 1;
  profile: Profile | null;
  stats: Stats;
  topicProgress: Record<string, { completed: boolean }>;
  trophies: TrophyUnlock[];
  mistakes: Mistake[];
  // Preenchidos pelas histórias seguintes (US-03, US-05, US-08); formato validado lá.
  reviewQueue: unknown[];
  examAttempts: unknown[];
  activeExam: unknown;
};
