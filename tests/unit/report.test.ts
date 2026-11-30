import { describe, expect, it } from 'vitest';
import { buildReportPrompt, buildReportsPrompt, exerciseSource, reportExercise, unreportExercise, activePool } from '../../src/features/exercises/report';
import { EXERCISES, type ChoiceExercise, type TypedExercise } from '../../src/data/exercises';
import { createEmptyState, parseStateJson } from '../../src/store/storage';
import { migrate } from '../../src/store/migrations';
import type { AppState } from '../../src/store/types';

const today = '2026-11-30';
const base = (): AppState => ({ ...createEmptyState(), profile: { name: 'Ana', level: 'B1', placementDone: true, createdAt: today } });
const choice = EXERCISES.find((e) => e.id === 'b1-present-perfect-01') as ChoiceExercise;
const typed = EXERCISES.find((e) => e.id === 'a1-contractions.g.contract.i-am') as TypedExercise;

describe('reportar problema', () => {
  it('origem: escrito à mão → content.md; gerado → arquivo do gerador', () => {
    expect(exerciseSource(choice)).toBe('docs/content.md (bloco EXERCISES, linha que começa com "- b1-present-perfect-01 |")');
    expect(exerciseSource(typed)).toBe('src/data/drills/contractions.ts (gerador do tópico a1-contractions)');
  });

  it('prompt de múltipla escolha traz tudo que é preciso para corrigir', () => {
    const p = buildReportPrompt(choice, { answer: 'A) lived', verdict: 'errado' });
    expect(p).toContain('b1-present-perfect-01');
    expect(p).toContain('Present Perfect vs. Past Simple (B1)');
    expect(p).toContain('docs/content.md');
    expect(p).toContain(choice.prompt);
    expect(p).toContain('A) lived');
    expect(p).toContain('D) had lived');
    expect(p).toContain('Resposta que o app considera certa: B) have lived');
    expect(p).toContain('Minha resposta: A) lived (o app disse: errado)');
    expect(p).toContain(choice.explanation);
    expect(p).toMatch(/corrija na origem/);
  });

  it('prompt de digitado informa as respostas aceitas e o apóstrofo obrigatório', () => {
    const p = buildReportPrompt(typed);
    expect(p).toContain("Respostas aceitas: I'm");
    expect(p).toContain('apóstrofo obrigatório');
    expect(p).not.toContain('Minha resposta');
  });

  it('reportar guarda o item uma vez; remover tira da lista', () => {
    let s = reportExercise(base(), typed.id, today, 'Im');
    s = reportExercise(s, typed.id, today, 'Im');
    expect(s.reported).toEqual([{ exerciseId: typed.id, reportedAt: today, userAnswer: 'Im' }]);
    expect(unreportExercise(s, typed.id).reported).toEqual([]);
  });

  it('exercício reportado sai do sorteio', () => {
    const s = reportExercise(base(), typed.id, today);
    const pool = EXERCISES.filter((e) => e.topicId === 'a1-contractions');
    expect(activePool(pool, s).some((e) => e.id === typed.id)).toBe(false);
    expect(activePool(pool, s)).toHaveLength(pool.length - 1);
  });

  it('"copiar todos" junta os reportados num prompt só', () => {
    const s = reportExercise(reportExercise(base(), choice.id, today), typed.id, today, 'Im');
    const p = buildReportsPrompt(s.reported);
    expect(p).toContain('2 exercícios');
    expect(p).toContain(choice.id);
    expect(p).toContain(typed.id);
    expect(p).toContain('Minha resposta: Im');
  });

  it('reportado que não existe mais aparece como removido', () => {
    expect(buildReportsPrompt([{ exerciseId: 'nao-existe', reportedAt: today }])).toContain('nao-existe (não existe mais no app)');
  });
});

describe('migração v1 → v2 (campo reported)', () => {
  it('estado v1 salvo antes vira v2 com reported vazio', () => {
    const v1 = { ...createEmptyState(), schemaVersion: 1 } as Record<string, unknown>;
    delete v1.reported;
    const m = migrate(v1) as AppState;
    expect(m.schemaVersion).toBe(2);
    expect(m.reported).toEqual([]);
    expect(parseStateJson(JSON.stringify(v1))).not.toBeNull();
  });
});
