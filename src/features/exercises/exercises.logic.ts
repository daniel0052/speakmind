import { EXERCISES, type Exercise } from '../../data/exercises';
import { TOPICS, type Topic } from '../../data/topics';
import { checkTypedAnswer, type TypedResult } from './typed-answer';
import { addMistake } from '../../store/mistakes';
import { recordAnswer } from '../../store/scoring';
import type { AppState } from '../../store/types';

export const exercisesOf = (topicId: string) => EXERCISES.filter((e) => e.topicId === topicId);

/** Q-17: uma sessão tem 20 exercícios sorteados do banco do tópico. */
export const SESSION_SIZE = 20;

/** Embaralhamento Fisher-Yates parcial; `random` injetável para testes. */
export function pickSession<T>(pool: readonly T[], size: number, random: () => number = Math.random): T[] {
  const a = [...pool];
  const n = Math.min(size, a.length);
  for (let i = 0; i < n; i++) {
    const j = i + Math.floor(random() * (a.length - i));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a.slice(0, n);
}

export const topicsWithCount = (): { topic: Topic; count: number }[] =>
  TOPICS.map((topic) => ({ topic, count: exercisesOf(topic.id).length }));

/** US-04.AC-1/AC-2/AC-3: pontos (+15/−5, mínimo 0) e, se errou, registra em "O que eu errei". */
export function answerExercise(
  state: AppState,
  exercise: Exercise,
  response: number | string,
  today: string,
): { state: AppState; correct: boolean; typed?: TypedResult } {
  const typed = exercise.kind === 'typed' ? checkTypedAnswer(String(response), exercise.answers, exercise.strict) : undefined;
  const correct = typed ? typed.correct : exercise.kind === 'choice' && response === exercise.answer;
  let next = recordAnswer(state, 'exercise', correct);
  if (!correct) next = addMistake(next, exercise.id, 'exercise', today);
  return { state: next, correct, typed };
}

/** Q-17: terminar uma sessão de exercícios do tópico o marca como concluído. */
export function completeTopic(state: AppState, topicId: string): AppState {
  return { ...state, topicProgress: { ...state.topicProgress, [topicId]: { completed: true } } };
}
