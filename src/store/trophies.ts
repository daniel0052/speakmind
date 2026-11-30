import { LEVELS } from '../data/levels';
import { TOPICS } from '../data/topics';
import type { TrophyId } from '../data/trophies';
import type { AppState } from './types';

/** Desbloqueia um troféu uma única vez (C-PROF-2). */
export function unlockTrophy(state: AppState, id: TrophyId, today: string): AppState {
  if (state.trophies.some((t) => t.id === id)) return state;
  return { ...state, trophies: [...state.trophies, { id, unlockedAt: today }] };
}

const levelDone = (state: AppState, level: string) => {
  const ts = TOPICS.filter((t) => t.level === level);
  return ts.length > 0 && ts.every((t) => state.topicProgress[t.id]?.completed);
};

/**
 * Condições de C-PROF-2 que dependem só do estado.
 * "Mente Blindada" (revisão, US-08) e "Mestre da Sintaxe" (prova, US-05) são concedidos pelas próprias histórias.
 */
const RULES: Partial<Record<TrophyId, (s: AppState) => boolean>> = {
  'first-steps': (s) => !!s.profile?.placementDone || Object.values(s.topicProgress).some((p) => p.completed),
  'surgical-precision': (s) => s.stats.perfectStreak >= 20,
  'grammar-architect': (s) => LEVELS.some((l) => levelDone(s, l)),
  'error-hunter': (s) => s.stats.mistakesMastered >= 50,
  'technical-polyglot': (s) => !!s.profile && LEVELS.indexOf(s.profile.level) >= LEVELS.indexOf('C1'),
};

/** US-02.AC-5: concede todo troféu cuja condição foi cumprida. Nunca remove. */
export function evaluateTrophies(state: AppState, today: string): AppState {
  let next = state;
  for (const [id, rule] of Object.entries(RULES) as [TrophyId, (s: AppState) => boolean][]) {
    if (rule(next)) next = unlockTrophy(next, id, today);
  }
  return next;
}
