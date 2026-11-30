import { EXERCISES, type Exercise } from '../data/exercises';
import type { AppState, Mistake, MistakeSource } from './types';

/** BR-09 / Q-08: acertos seguidos para um item sair de "O que eu errei". */
export const MASTERY_STREAK = 2;

export const SOURCE_LABEL: Record<MistakeSource, string> = {
  exercise: 'Exercício',
  exam: 'Prova',
  reading: 'Leitura',
  game: 'Jogo',
  music: 'Música',
};

/** BR-02: item errado vai para "O que eu errei". Se já está lá, zera a sequência de acertos (BR-09). */
export function addMistake(state: AppState, itemId: string, source: MistakeSource, today: string): AppState {
  const existing = state.mistakes.find((m) => m.itemId === itemId);
  const mistakes: Mistake[] = existing
    ? state.mistakes.map((m) => (m.itemId === itemId ? { ...m, consecutiveCorrect: 0 } : m))
    : [...state.mistakes, { itemId, source, createdAt: today, consecutiveCorrect: 0 }];
  return { ...state, mistakes };
}

/**
 * US-07.AC-3: resultado de um item de "O que eu errei" na prática/revisão.
 * Acerto soma na sequência; ao chegar em MASTERY_STREAK o item sai e conta como dominado. Erro zera.
 */
export function recordMistakeResult(state: AppState, itemId: string, correct: boolean): { state: AppState; mastered: boolean } {
  const m = state.mistakes.find((x) => x.itemId === itemId);
  if (!m) return { state, mastered: false };
  if (!correct) {
    return { state: { ...state, mistakes: state.mistakes.map((x) => (x === m ? { ...x, consecutiveCorrect: 0 } : x)) }, mastered: false };
  }
  const streak = m.consecutiveCorrect + 1;
  if (streak >= MASTERY_STREAK) {
    return {
      state: {
        ...state,
        mistakes: state.mistakes.filter((x) => x !== m),
        stats: { ...state.stats, mistakesMastered: state.stats.mistakesMastered + 1 },
      },
      mastered: true,
    };
  }
  return { state: { ...state, mistakes: state.mistakes.map((x) => (x === m ? { ...x, consecutiveCorrect: streak } : x)) }, mastered: false };
}

const LETTERS = 'ABCD';
const correctText = (e: Exercise) =>
  e.kind === 'choice' ? `${LETTERS[e.answer]}) ${e.options[e.answer]}` : e.answers[0]!;

export type MistakeView = Mistake & { sourceLabel: string } & (
    | { missing: false; prompt: string; correct: string; explanation: string; topicId: string }
    | { missing: true }
  );

/** US-07.AC-1: itens com enunciado, resposta certa e origem; mais recentes primeiro. */
export function listMistakes(state: AppState): MistakeView[] {
  return [...state.mistakes]
    .map((m, i) => ({ m, i }))
    .sort((a, b) => b.m.createdAt.localeCompare(a.m.createdAt) || b.i - a.i)
    .map(({ m }) => {
      const e = m.source === 'exercise' ? EXERCISES.find((x) => x.id === m.itemId) : undefined;
      const sourceLabel = SOURCE_LABEL[m.source];
      return e
        ? { ...m, sourceLabel, missing: false as const, prompt: e.prompt, correct: correctText(e), explanation: e.explanation, topicId: e.topicId }
        : { ...m, sourceLabel, missing: true as const };
    });
}

/** Exercícios de "O que eu errei" que ainda existem (prova, leitura etc. entram com as suas histórias). */
export function practicePool(state: AppState): Exercise[] {
  return state.mistakes
    .filter((m) => m.source === 'exercise')
    .map((m) => EXERCISES.find((e) => e.id === m.itemId))
    .filter((e): e is Exercise => e !== undefined);
}

export const removeMistake = (state: AppState, itemId: string): AppState => ({
  ...state,
  mistakes: state.mistakes.filter((m) => m.itemId !== itemId),
});
