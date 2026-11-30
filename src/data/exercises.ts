// Fonte: docs/content.md › Exercícios (C-EX-2), lido no build (ADR 0007), + exercícios gerados (ADR 0008).
import contentMd from '../../docs/content.md?raw';

export type { ChoiceExercise, Exercise, TypedExercise } from './exercise-types';
import type { Exercise } from './exercise-types';
import { DRILLS } from './drills';

const START = '<!-- EXERCISES:START -->';
const END = '<!-- EXERCISES:END -->';
const LETTERS = ['A', 'B', 'C', 'D'];

/** Lê as linhas de exercício entre os marcadores (formatos acima). */
export function parseExercises(md: string): Exercise[] {
  const start = md.indexOf(START);
  const end = md.indexOf(END);
  if (start < 0 || end < start) throw new Error('docs/content.md: marcadores EXERCISES:START/END não encontrados');
  return md
    .slice(start + START.length, end)
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.startsWith('- '))
    .map((line): Exercise => {
      const parts = line.slice(2).split(' | ').map((p) => p.trim());
      const bad = () => new Error(`docs/content.md: exercício mal formatado: ${line.slice(0, 80)}`);
      if (parts.length === 5 && parts[3]?.startsWith('=')) {
        const [id, topicId, prompt, ans, explanation] = parts;
        const strict = ans!.startsWith('=!');
        const answers = ans!.slice(strict ? 2 : 1).split(' / ').map((a) => a.trim()).filter(Boolean);
        if (!id || !topicId || !prompt || !explanation || answers.length === 0) throw bad();
        return { kind: 'typed', id, topicId, prompt, answers, explanation, ...(strict ? { strict } : {}) };
      }
      const [id, topicId, prompt, opts, letter, explanation] = parts;
      const options = (opts ?? '').split(' / ').map((o) => o.trim());
      const answer = LETTERS.indexOf(letter ?? '');
      if (parts.length !== 6 || options.length !== 4 || answer < 0 || !id || !topicId || !prompt || !explanation) {
        throw bad();
      }
      return { kind: 'choice', id, topicId, prompt, options, answer, explanation };
    });
}

/** Escritos à mão (content.md) primeiro, depois os gerados. */
export const EXERCISES: readonly Exercise[] = [...parseExercises(contentMd), ...DRILLS];
