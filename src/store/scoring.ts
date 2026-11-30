// BR-02 / Q-13: a pontuação nunca fica abaixo de 0.
import { POINTS } from '../data/points';
import type { AppState } from './types';

export type Activity = keyof typeof POINTS;

export const applyPoints = (score: number, delta: number): number => Math.max(0, score + delta);

/** Registra uma resposta: pontos (C-PROF-3), contadores de acerto/erro e sequência sem erro. */
export function recordAnswer(state: AppState, activity: Activity, correct: boolean): AppState {
  const p = POINTS[activity];
  const s = state.stats;
  return {
    ...state,
    stats: {
      ...s,
      score: applyPoints(s.score, correct ? p.correct : p.wrong),
      correct: s.correct + (correct ? 1 : 0),
      wrong: s.wrong + (correct ? 0 : 1),
      perfectStreak: correct ? s.perfectStreak + 1 : 0,
    },
  };
}
