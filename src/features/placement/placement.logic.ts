import { LEVELS, type Level } from '../../data/levels';

export type PlacementQuestion = {
  id: string;
  level: Level;
  prompt: string;
  options: string[];
  answer: number; // índice da opção correta
};

/** Q-16: acerto mínimo por nível para "passar" por ele no nivelamento (mesma nota mínima da prova A1/A2). */
export const PLACEMENT_PASS = 0.75;

/**
 * US-01.AC-4: o nível é o mais alto até onde o aluno passa em todos os níveis anteriores (sem pular).
 * Níveis sem questão no teste encerram a subida. Mínimo A1.
 */
export function levelFromPlacement(questions: readonly PlacementQuestion[], answers: Record<string, number>): Level {
  let result: Level = 'A1';
  for (const level of LEVELS) {
    const qs = questions.filter((q) => q.level === level);
    if (qs.length === 0) break;
    const hits = qs.filter((q) => answers[q.id] === q.answer).length;
    if (hits / qs.length < PLACEMENT_PASS) break;
    result = level;
  }
  return result;
}
