import { describe, expect, it } from 'vitest';
import { addMistake, recordMistakeResult, listMistakes, practicePool, MASTERY_STREAK, SOURCE_LABEL } from '../../src/store/mistakes';
import { evaluateTrophies } from '../../src/store/trophies';
import { createEmptyState } from '../../src/store/storage';
import type { AppState } from '../../src/store/types';

const base = (): AppState => ({ ...createEmptyState(), profile: { name: 'Ana', level: 'B1', placementDone: true, createdAt: '2026-11-30' } });
const id = 'b1-present-perfect-01';

describe('US-07 O que eu errei', () => {
  it('US-07.AC-1 lista com resposta certa, origem e progresso, mais recentes primeiro', () => {
    let s = addMistake(base(), id, 'exercise', '2026-11-28');
    s = addMistake(s, 'a1-to-be-12', 'exercise', '2026-11-30');
    const list = listMistakes(s);
    expect(list.map((m) => m.itemId)).toEqual(['a1-to-be-12', id]);
    expect(list[1]).toMatchObject({ sourceLabel: 'Exercício', correct: 'B) have lived', prompt: expect.stringContaining('London') });
    expect(list[0]).toMatchObject({ correct: 'are' });
  });

  it('US-07.AC-1 todas as origens têm rótulo', () => {
    expect(SOURCE_LABEL).toEqual({ exercise: 'Exercício', exam: 'Prova', reading: 'Leitura', game: 'Jogo', music: 'Música' });
  });

  it('item cujo exercício não existe mais aparece marcado', () => {
    const list = listMistakes(addMistake(base(), 'sumiu', 'exercise', '2026-11-30'));
    expect(list[0]).toMatchObject({ itemId: 'sumiu', missing: true });
  });

  it('US-07.AC-3 dois acertos seguidos → sai da lista e conta como dominado', () => {
    const s = addMistake(base(), id, 'exercise', '2026-11-30');
    const once = recordMistakeResult(s, id, true);
    expect(once.mastered).toBe(false);
    expect(once.state.mistakes[0]!.consecutiveCorrect).toBe(1);
    const twice = recordMistakeResult(once.state, id, true);
    expect(MASTERY_STREAK).toBe(2);
    expect(twice.mastered).toBe(true);
    expect(twice.state.mistakes).toEqual([]);
    expect(twice.state.stats.mistakesMastered).toBe(1);
  });

  it('US-07.AC-3 errar no meio zera a sequência', () => {
    let s = addMistake(base(), id, 'exercise', '2026-11-30');
    s = recordMistakeResult(s, id, true).state;
    s = recordMistakeResult(s, id, false).state;
    expect(s.mistakes[0]!.consecutiveCorrect).toBe(0);
    expect(recordMistakeResult(s, id, true).mastered).toBe(false);
  });

  it('item fora da lista não muda nada', () => {
    const s = base();
    expect(recordMistakeResult(s, 'x', true)).toEqual({ state: s, mastered: false });
  });

  it('50 dominados → troféu Caçador de Erros', () => {
    const s = base();
    s.stats.mistakesMastered = 49;
    let r = recordMistakeResult(addMistake(s, id, 'exercise', '2026-11-30'), id, true).state;
    r = recordMistakeResult(r, id, true).state;
    expect(evaluateTrophies(r, '2026-11-30').trophies.map((t) => t.id)).toContain('error-hunter');
  });

  it('prática usa só itens de exercício que ainda existem, no máximo 20', () => {
    let s = base();
    for (let i = 1; i <= 15; i++) s = addMistake(s, `a1-to-be-${String(i).padStart(2, '0')}`, 'exercise', '2026-11-30');
    s = addMistake(s, 'sumiu', 'exercise', '2026-11-30');
    const pool = practicePool(s);
    expect(pool).toHaveLength(15);
    expect(pool.every((e) => e.topicId === 'a1-to-be')).toBe(true);
  });
});
