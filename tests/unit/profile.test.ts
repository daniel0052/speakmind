import { describe, expect, it } from 'vitest';
import { renameProfile, parseBackup, exportBackup, backupFileName, MAX_BACKUP_BYTES } from '../../src/features/profile/profile.logic';
import { evaluateTrophies } from '../../src/store/trophies';
import { recordAnswer } from '../../src/store/scoring';
import { createEmptyState } from '../../src/store/storage';
import { TOPICS } from '../../src/data/topics';
import type { AppState } from '../../src/store/types';

const withProfile = (over: Partial<AppState> = {}): AppState => ({
  ...createEmptyState(),
  profile: { name: 'Ana', level: 'A1', placementDone: false, createdAt: '2026-11-30' },
  ...over,
});
const ids = (s: AppState) => s.trophies.map((t) => t.id);

describe('US-02 mudar nome', () => {
  it('US-02.AC-2 nome válido é salvo capitalizado', () => {
    const r = renameProfile(withProfile(), '  bruno costa ');
    expect(r.ok && r.state.profile?.name).toBe('Bruno Costa');
  });
  it('US-02.AC-3 nome vazio → erro e nome anterior mantido', () => {
    const s = withProfile();
    const r = renameProfile(s, '   ');
    expect(r.ok).toBe(false);
    expect(s.profile?.name).toBe('Ana');
  });
});

describe('US-02.AC-6 pontuação e contadores', () => {
  it('erro com 3 pts e −5 → 0', () => {
    const s = withProfile();
    s.stats.score = 3;
    const next = recordAnswer(s, 'exercise', false);
    expect(next.stats.score).toBe(0);
    expect(next.stats.wrong).toBe(1);
    expect(next.stats.perfectStreak).toBe(0);
  });
  it('acerto soma pontos, conta acerto e sequência', () => {
    const next = recordAnswer(recordAnswer(withProfile(), 'exercise', true), 'exercise', true);
    expect(next.stats).toMatchObject({ score: 30, correct: 2, perfectStreak: 2 });
  });
  it('não altera o estado original', () => {
    const s = withProfile();
    recordAnswer(s, 'exercise', true);
    expect(s.stats.score).toBe(0);
  });
});

describe('US-02.AC-5 troféus (C-PROF-2)', () => {
  const today = '2026-11-30';
  it('nada cumprido → nenhum troféu', () => {
    expect(ids(evaluateTrophies(withProfile(), today))).toEqual([]);
  });
  it('Primeiros Passos: nivelamento ou primeira lição', () => {
    const s = withProfile({ topicProgress: { 'a1-to-be': { completed: true } } });
    expect(ids(evaluateTrophies(s, today))).toContain('first-steps');
  });
  it('Precisão Cirúrgica: 20 acertos seguidos', () => {
    const s = withProfile();
    s.stats.perfectStreak = 20;
    expect(ids(evaluateTrophies(s, today))).toContain('surgical-precision');
    s.stats.perfectStreak = 19;
    expect(ids(evaluateTrophies(s, today))).not.toContain('surgical-precision');
  });
  it('Arquiteto Gramatical: 100% dos tópicos de um nível', () => {
    const done = Object.fromEntries(TOPICS.filter((t) => t.level === 'A2').map((t) => [t.id, { completed: true }]));
    expect(ids(evaluateTrophies(withProfile({ topicProgress: done }), today))).toContain('grammar-architect');
  });
  it('Caçador de Erros: 50 erros dominados', () => {
    const s = withProfile();
    s.stats.mistakesMastered = 50;
    expect(ids(evaluateTrophies(s, today))).toContain('error-hunter');
  });
  it('Poliglota Técnico: nível C1 ou acima', () => {
    const s = withProfile();
    s.profile!.level = 'C1';
    expect(ids(evaluateTrophies(s, today))).toContain('technical-polyglot');
  });
  it('não duplica nem remove troféus já ganhos', () => {
    const s = withProfile({ trophies: [{ id: 'error-hunter', unlockedAt: '2026-01-01' }] });
    s.profile!.level = 'C2';
    const next = evaluateTrophies(evaluateTrophies(s, today), today);
    expect(next.trophies).toEqual([
      { id: 'error-hunter', unlockedAt: '2026-01-01' },
      { id: 'technical-polyglot', unlockedAt: today },
    ]);
  });
});

describe('US-02.AC-7/AC-8 exportar e importar', () => {
  it('AC-7 exportar e importar devolvem o mesmo estado', () => {
    const s = withProfile();
    s.stats.score = 120;
    const r = parseBackup(exportBackup(s));
    expect(r).toEqual({ ok: true, state: s });
  });
  it('AC-7 nome do arquivo com a data', () => {
    expect(backupFileName('2026-11-30')).toBe('speakmind-progresso-2026-11-30.json');
  });
  it('AC-8 JSON inválido → erro', () => {
    expect(parseBackup('{oops').ok).toBe(false);
  });
  it('AC-8 formato inválido (pontuação negativa) → erro', () => {
    const s = withProfile();
    s.stats.score = -10;
    expect(parseBackup(JSON.stringify(s)).ok).toBe(false);
  });
  it('AC-8 arquivo sem perfil → erro', () => {
    expect(parseBackup(JSON.stringify(createEmptyState())).ok).toBe(false);
  });
  it('AC-8 arquivo grande demais → erro', () => {
    expect(parseBackup('x'.repeat(MAX_BACKUP_BYTES + 1)).ok).toBe(false);
  });
});
