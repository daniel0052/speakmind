import { describe, expect, it } from 'vitest';
import { applyPoints } from '../../src/store/scoring';
import { POINTS } from '../../src/data/points';

describe('pontuação (BR-02, C-PROF-3, Q-13)', () => {
  it('soma pontos de acerto', () => {
    expect(applyPoints(0, POINTS.exercise.correct)).toBe(15);
  });
  it('nunca fica abaixo de 0', () => {
    expect(applyPoints(3, POINTS.exercise.wrong)).toBe(0);
  });
  it('tabela segue content.md', () => {
    expect(POINTS.card).toEqual({ correct: 5, wrong: 0 });
    expect(POINTS.exam).toEqual({ correct: 200, wrong: 0 });
  });
});
