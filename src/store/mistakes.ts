import type { AppState, Mistake, MistakeSource } from './types';

/** BR-02: item errado vai para "O que eu errei". Se já está lá, zera a sequência de acertos (BR-09). */
export function addMistake(state: AppState, itemId: string, source: MistakeSource, today: string): AppState {
  const existing = state.mistakes.find((m) => m.itemId === itemId);
  const mistakes: Mistake[] = existing
    ? state.mistakes.map((m) => (m.itemId === itemId ? { ...m, consecutiveCorrect: 0 } : m))
    : [...state.mistakes, { itemId, source, createdAt: today, consecutiveCorrect: 0 }];
  return { ...state, mistakes };
}
