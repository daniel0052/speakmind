import type { ChoiceExercise, TypedExercise } from '../exercise-types';

/** Hash estável (djb2) para variar a posição da resposta sem aleatoriedade (ids e ordem fixos). */
export function hash(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h;
}

export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export function typed(
  topicId: string,
  key: string,
  prompt: string,
  answers: string[],
  explanation: string,
  strict = false,
): TypedExercise {
  const uniq = [...new Set(answers)];
  return { kind: 'typed', id: `${topicId}.g.${key}`, topicId, prompt, answers: uniq, explanation, ...(strict ? { strict } : {}) };
}

/** Múltipla escolha com 4 opções únicas; a correta é posicionada de forma estável pelo hash do id. */
export function choice(
  topicId: string,
  key: string,
  prompt: string,
  correct: string,
  distractors: string[],
  explanation: string,
  fallback: string[] = [],
): ChoiceExercise | null {
  const wrong = [...new Set([...distractors, ...fallback])].filter((d) => d && d !== correct).slice(0, 3);
  if (wrong.length < 3) return null;
  const id = `${topicId}.g.${key}`;
  const pos = hash(id) % 4;
  const options = [...wrong];
  options.splice(pos, 0, correct);
  return { kind: 'choice', id, topicId, prompt, options, answer: pos, explanation };
}

export const notNull = <T>(x: T | null): x is T => x !== null;
