import { migrate } from './migrations';
import type { AppState } from './types';
import { isAppState } from './validate';

export const STORAGE_KEY = 'speakmind:v1';
type KV = Pick<Storage, 'getItem' | 'setItem'>;
export type LoadResult = { status: 'empty' } | { status: 'ok'; state: AppState } | { status: 'corrupt' };

export function createEmptyState(): AppState {
  return {
    schemaVersion: 2,
    profile: null,
    stats: { score: 0, correct: 0, wrong: 0, streakDays: 0, lastStudyDate: null, mistakesMastered: 0, perfectStreak: 0 },
    topicProgress: {},
    trophies: [],
    reviewQueue: [],
    mistakes: [],
    reported: [],
    examAttempts: [],
    activeExam: null,
  };
}

export function loadState(kv: KV): LoadResult {
  let raw: string | null;
  try {
    raw = kv.getItem(STORAGE_KEY);
  } catch {
    return { status: 'empty' }; // armazenamento bloqueado (modo privado etc.)
  }
  if (raw === null) return { status: 'empty' };
  const state = parseStateJson(raw);
  return state ? { status: 'ok', state } : { status: 'corrupt' };
}

/** JSON não confiável (localStorage ou arquivo importado) → estado válido na versão atual, ou null. */
export function parseStateJson(raw: string): AppState | null {
  try {
    const migrated = migrate(JSON.parse(raw));
    return isAppState(migrated) ? migrated : null;
  } catch {
    return null;
  }
}

export function saveState(kv: KV, state: AppState): boolean {
  try {
    kv.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
