import type { TrophyId } from '../data/trophies';
import type { AppState } from './types';

/** Desbloqueia um troféu uma única vez (C-PROF-2). */
export function unlockTrophy(state: AppState, id: TrophyId, today: string): AppState {
  if (state.trophies.some((t) => t.id === id)) return state;
  return { ...state, trophies: [...state.trophies, { id, unlockedAt: today }] };
}
