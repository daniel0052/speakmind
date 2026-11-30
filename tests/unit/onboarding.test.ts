import { describe, expect, it } from 'vitest';
import { validateName, startFromZero, finishPlacement } from '../../src/features/onboarding/onboarding.logic';
import { createEmptyState } from '../../src/store/storage';
import { levelFromPlacement, type PlacementQuestion } from '../../src/features/placement/placement.logic';

describe('US-01 primeiro acesso', () => {
  it('US-01.AC-1 nome: 1–30 caracteres, sem espaços nas pontas', () => {
    expect(validateName('  Ana ')).toEqual({ ok: true, value: 'Ana' });
    expect(validateName('   ').ok).toBe(false);
    expect(validateName('x'.repeat(31)).ok).toBe(false);
    expect(validateName('x'.repeat(30)).ok).toBe(true);
  });

  it('US-01.AC-1 nome com a primeira letra de cada palavra em maiúscula', () => {
    expect(validateName('ana')).toEqual({ ok: true, value: 'Ana' });
    expect(validateName('  ana   maria ')).toEqual({ ok: true, value: 'Ana Maria' });
    expect(validateName('élio')).toEqual({ ok: true, value: 'Élio' });
    expect(validateName('ANA')).toEqual({ ok: true, value: 'ANA' }); // não altera o resto
    expect(validateName('mcDonald')).toEqual({ ok: true, value: 'McDonald' });
  });

  it('US-01.AC-1 começar do zero → nível A1, sem nivelamento e sem troféu', () => {
    const s = startFromZero(createEmptyState(), 'Ana', '2026-11-30');
    expect(s.profile).toEqual({ name: 'Ana', level: 'A1', placementDone: false, createdAt: '2026-11-30' });
    expect(s.trophies).toEqual([]);
  });

  it('US-01.AC-4 terminar o nivelamento define o nível e dá "Primeiros Passos"', () => {
    const s = finishPlacement(createEmptyState(), 'Ana', 'B1', '2026-11-30');
    expect(s.profile?.level).toBe('B1');
    expect(s.profile?.placementDone).toBe(true);
    expect(s.trophies).toEqual([{ id: 'first-steps', unlockedAt: '2026-11-30' }]);
  });

  it('US-01.AC-4 não duplica o troféu', () => {
    const once = finishPlacement(createEmptyState(), 'Ana', 'A2', '2026-11-30');
    const twice = finishPlacement(once, 'Ana', 'A2', '2026-12-01');
    expect(twice.trophies).toHaveLength(1);
  });
});

describe('US-01.AC-4 nível pelo nivelamento (Q-16)', () => {
  const q = (id: string, level: PlacementQuestion['level']): PlacementQuestion => ({
    id,
    level,
    prompt: '?',
    options: ['a', 'b'],
    answer: 0,
  });
  const questions = [q('1', 'A1'), q('2', 'A1'), q('3', 'A2'), q('4', 'A2'), q('5', 'B1'), q('6', 'B1')];

  it('tudo errado → A1', () => {
    expect(levelFromPlacement(questions, { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1 })).toBe('A1');
  });
  it('acerta A1 e A2, erra B1 → A2', () => {
    expect(levelFromPlacement(questions, { 1: 0, 2: 0, 3: 0, 4: 0, 5: 1, 6: 1 })).toBe('A2');
  });
  it('não pula nível: erra A2 mas acerta B1 → A1', () => {
    expect(levelFromPlacement(questions, { 1: 0, 2: 0, 3: 1, 4: 1, 5: 0, 6: 0 })).toBe('A1');
  });
  it('acerta tudo → maior nível coberto (B1)', () => {
    expect(levelFromPlacement(questions, { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 })).toBe('B1');
  });
});
