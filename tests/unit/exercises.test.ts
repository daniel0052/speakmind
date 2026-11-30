import { describe, expect, it } from 'vitest';
import { answerExercise, completeTopic, exercisesOf, pickSession, SESSION_SIZE, topicsWithCount } from '../../src/features/exercises/exercises.logic';
import { addMistake } from '../../src/store/mistakes';
import { createEmptyState } from '../../src/store/storage';
import { isAppState } from '../../src/store/validate';
import { EXERCISES, parseExercises, type ChoiceExercise } from '../../src/data/exercises';
import { TOPICS } from '../../src/data/topics';
import type { AppState } from '../../src/store/types';

const today = '2026-11-30';
const base = (): AppState => ({
  ...createEmptyState(),
  profile: { name: 'Ana', level: 'B1', placementDone: true, createdAt: today },
});
const ex = EXERCISES.find((e) => e.id === 'b1-present-perfect-01') as ChoiceExercise;

describe('conteúdo de exercícios (C-EX-2, ADR 0007)', () => {
  it('ids são únicos', () => {
    expect(new Set(EXERCISES.map((e) => e.id)).size).toBe(EXERCISES.length);
  });
  it('linha mal formatada quebra a leitura', () => {
    const md = '<!-- EXERCISES:START -->\n- x | a1-to-be | p | a / b | A | e\n<!-- EXERCISES:END -->';
    expect(() => parseExercises(md)).toThrow(/mal formatado/);
  });
  it('lê uma linha válida', () => {
    const md = '<!-- EXERCISES:START -->\n- x | a1-to-be | p | a / b / c / d | C | e\n<!-- EXERCISES:END -->';
    expect(parseExercises(md)).toEqual([{ kind: 'choice', id: 'x', topicId: 'a1-to-be', prompt: 'p', options: ['a', 'b', 'c', 'd'], answer: 2, explanation: 'e' }]);
  });
  it('exemplos do content.md estão nos dados', () => {
    expect(ex.prompt).toContain('in London for three years');
    expect(ex.options[ex.answer]).toBe('have lived');
    expect((EXERCISES.find((e) => e.id === 'c1-inversion-01') as ChoiceExercise).options[1]).toBe('Rarely does she make a mistake...');
  });
  it('todo exercício aponta para um tópico existente e tem resposta válida', () => {
    for (const e of EXERCISES) {
      expect(TOPICS.some((t) => t.id === e.topicId)).toBe(true);
      expect(exercisesOf(e.topicId)).toContain(e);
      if (e.kind === 'choice') {
        expect(e.answer).toBeGreaterThanOrEqual(0);
        expect(e.answer).toBeLessThan(e.options.length);
      } else {
        expect(e.answers.length).toBeGreaterThan(0);
      }
    }
  });
  it('lista de tópicos informa quantos exercícios cada um tem', () => {
    for (const { count } of topicsWithCount()) expect(count).toBeGreaterThanOrEqual(10);
  });
});

describe('US-04 responder exercício', () => {
  it('US-04.AC-1 certo → +15 pts, conta acerto, não vai para Erros', () => {
    const r = answerExercise(base(), ex, ex.answer, today);
    expect(r.correct).toBe(true);
    expect(r.state.stats).toMatchObject({ score: 15, correct: 1, wrong: 0 });
    expect(r.state.mistakes).toEqual([]);
  });

  it('US-04.AC-2 errado → −5 pts (mínimo 0) e vai para Erros', () => {
    const s = base();
    s.stats.score = 20;
    const r = answerExercise(s, ex, 0, today);
    expect(r.correct).toBe(false);
    expect(r.state.stats).toMatchObject({ score: 15, wrong: 1 });
    expect(r.state.mistakes).toEqual([{ itemId: ex.id, source: 'exercise', createdAt: today, consecutiveCorrect: 0 }]);
  });

  it('US-04.AC-2 errar de novo não duplica e zera a sequência de acertos do item', () => {
    let s = base();
    s = addMistake(s, ex.id, 'exercise', today);
    s.mistakes[0]!.consecutiveCorrect = 1;
    s = answerExercise(s, ex, 0, '2026-12-01').state;
    expect(s.mistakes).toEqual([{ itemId: ex.id, source: 'exercise', createdAt: today, consecutiveCorrect: 0 }]);
  });

  it('estado com erros continua válido (pode ser salvo e importado)', () => {
    expect(isAppState(answerExercise(base(), ex, 0, today).state)).toBe(true);
  });
});

describe('US-04.AC-3 exercício digitado', () => {
  const typed = { kind: 'typed', id: 't1', topicId: 'a1-to-be', prompt: 'p', answers: ["isn't", 'is not'], explanation: 'e' } as const;
  it('aceita forma equivalente com maiúscula e conta +15', () => {
    const r = answerExercise(base(), { ...typed, answers: [...typed.answers] }, 'IS NOT', today);
    expect(r.correct).toBe(true);
    expect(r.typed).toEqual({ correct: true, exact: false, expected: 'is not' });
    expect(r.state.stats.score).toBe(15);
  });
  it('resposta errada vai para Erros', () => {
    const r = answerExercise(base(), { ...typed, answers: [...typed.answers] }, 'not is', today);
    expect(r.correct).toBe(false);
    expect(r.state.mistakes[0]?.itemId).toBe('t1');
  });
});

describe('Q-17 concluir tópico', () => {
  it('terminar a sessão marca o tópico como concluído', () => {
    const s = completeTopic(base(), 'b1-present-perfect');
    expect(s.topicProgress['b1-present-perfect']).toEqual({ completed: true });
  });
});

describe('sessão sorteada', () => {
  const seq = (seed: number) => () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  it('sorteia 20 exercícios diferentes do tópico', () => {
    const s = pickSession(exercisesOf('a1-to-be'), SESSION_SIZE, seq(42));
    expect(SESSION_SIZE).toBe(20);
    expect(s).toHaveLength(20);
    expect(new Set(s.map((e) => e.id)).size).toBe(20);
    expect(s.every((e) => e.topicId === 'a1-to-be')).toBe(true);
  });
  it('sessões diferentes trazem exercícios diferentes', () => {
    const a = pickSession(exercisesOf('a1-to-be'), 20, seq(1)).map((e) => e.id);
    const b = pickSession(exercisesOf('a1-to-be'), 20, seq(2)).map((e) => e.id);
    expect(a).not.toEqual(b);
  });
  it('pool menor que 20 → usa todos', () => {
    expect(pickSession(exercisesOf('a1-to-be').slice(0, 5), 20, seq(3))).toHaveLength(5);
  });
});
