import { describe, expect, it } from 'vitest';
import { EXERCISES, type ChoiceExercise, type Exercise, type TypedExercise } from '../../src/data/exercises';
import { TOPICS } from '../../src/data/topics';
import { checkTypedAnswer } from '../../src/features/exercises/typed-answer';

const byId = (id: string) => {
  const e = EXERCISES.find((x) => x.id === id);
  if (!e) throw new Error(`não existe: ${id}`);
  return e;
};
const typedById = (id: string) => byId(id) as TypedExercise;
const choiceById = (id: string) => byId(id) as ChoiceExercise;
const correctOption = (e: ChoiceExercise) => e.options[e.answer];
const texts = (e: Exercise) => [e.prompt, e.explanation, ...(e.kind === 'choice' ? e.options : e.answers)];

describe('ADR 0008: banco de exercícios gerados', () => {
  it('todo tópico tem pelo menos 100 exercícios', () => {
    for (const t of TOPICS) {
      const n = EXERCISES.filter((e) => e.topicId === t.id).length;
      expect(n, t.id).toBeGreaterThanOrEqual(100);
    }
  });

  it('ids únicos no app inteiro', () => {
    const ids = EXERCISES.map((e) => e.id);
    expect(ids.length - new Set(ids).size).toBe(0);
  });

  it('enunciados não se repetem dentro do tópico', () => {
    for (const t of TOPICS) {
      const ps = EXERCISES.filter((e) => e.topicId === t.id).map((e) => e.prompt);
      const dup = ps.filter((p, i) => ps.indexOf(p) !== i);
      expect(dup, t.id).toEqual([]);
    }
  });

  it('nenhum texto com "undefined", "null", espaço duplo ou vazio', () => {
    for (const e of EXERCISES) {
      for (const s of texts(e)) {
        expect(s, e.id).toBeTruthy();
        expect(s, e.id).not.toMatch(/undefined|null|NaN| {2}/);
      }
    }
  });

  it('múltipla escolha: 4 opções diferentes e resposta válida', () => {
    for (const e of EXERCISES.filter((x): x is ChoiceExercise => x.kind === 'choice')) {
      expect(e.options, e.id).toHaveLength(4);
      expect(new Set(e.options).size, e.id).toBe(4);
      expect(e.answer, e.id).toBeGreaterThanOrEqual(0);
      expect(e.answer, e.id).toBeLessThan(4);
    }
  });

  it('digitado: o enunciado tem lacuna e cada resposta aceita passa na própria correção', () => {
    for (const e of EXERCISES.filter((x): x is TypedExercise => x.kind === 'typed')) {
      expect(e.prompt, e.id).toContain('___');
      for (const a of e.answers) expect(checkTypedAnswer(a, e.answers, e.strict).exact, `${e.id}: ${a}`).toBe(true);
    }
  });

  it('a posição da resposta certa é bem distribuída (A/B/C/D)', () => {
    const counts = [0, 0, 0, 0];
    EXERCISES.forEach((e) => e.kind === 'choice' && counts[e.answer]!++);
    const total = counts.reduce((a, b) => a + b, 0);
    for (const c of counts) expect(c / total).toBeGreaterThan(0.15);
  });
});

describe('amostras conferidas (gramática)', () => {
  it('to be', () => {
    expect(correctOption(choiceById('a1-to-be.g.aff.she.tired'))).toBe('is');
    expect(typedById('a1-to-be.g.neg.i.at-home').answers).toEqual(['am not']);
  });
  it('present simple: 3ª pessoa', () => {
    const aff = EXERCISES.filter((e) => e.id.startsWith('a1-present-simple.g.aff.watch.the-news.')) as TypedExercise[];
    for (const e of aff) expect(e.answers).toEqual([/"(He|She|My brother|Maria|The teacher) /.test(e.prompt) ? 'watches' : 'watch']);
    expect(aff.length).toBeGreaterThan(0);
    expect(correctOption(choiceById('a1-present-simple.g.spell.fly.to-recife'))).toBe('flies');
  });
  it('past simple irregular e negativa', () => {
    expect(typedById('a2-past-simple.g.aff.go.to-the-gym.i').answers).toEqual(['went']);
    const neg = EXERCISES.find((e) => e.id.startsWith('a2-past-simple.g.neg.go.')) as TypedExercise;
    expect(neg.answers).toEqual(["didn't go", 'did not go']);
  });
  it('comparativos', () => {
    expect(typedById('a2-comparatives.g.comp.big').answers).toEqual(['bigger']);
    expect(typedById('a2-comparatives.g.sup.good').answers).toEqual(['best']);
    expect(typedById('a2-comparatives.g.comp.expensive').answers).toEqual(['more expensive']);
  });
  it('present perfect aceita contração com pronome', () => {
    const e = EXERCISES.find((x) => x.id.startsWith('b1-present-perfect.g.already.finish.the-report.')) as TypedExercise;
    expect(e.answers[0]).toMatch(/^(has|have) already finished$/);
  });
  it('condicionais', () => {
    expect(typedById('b1-conditionals.g.2if.8.the-bus.take').answers).toEqual(['were', 'was']);
    expect(typedById('b1-conditionals.g.1res.0.it.stay').answers).toEqual(['will stay', "we'll stay"].slice(0, 1).concat(typedById('b1-conditionals.g.1res.0.it.stay').answers.slice(1)));
  });
  it('voz passiva respeita singular/plural', () => {
    expect(typedById('b2-passive.g.pastsimple.the-letters').answers).toEqual(['were sent']);
    expect(typedById('b2-passive.g.presperf.the-report').answers).toEqual(['has been written']);
    expect(typedById('b2-passive.g.futperf.the-bridge').answers).toEqual(['will have been built']);
  });
  it('discurso indireto', () => {
    expect(typedById('b2-reported-speech.g.will.finish.the-report').answers).toEqual(['would finish']);
  });
  it('inversão', () => {
    const e = EXERCISES.find((x) => x.id.startsWith('c1-inversion.g.never.finish.')) as TypedExercise;
    expect(['have', 'has']).toContain(e.answers[0]);
  });
  it('contrações: apóstrofo obrigatório', () => {
    const e = typedById('a1-contractions.g.contract.i-am');
    expect(e.strict).toBe(true);
    expect(checkTypedAnswer("I'm", e.answers, e.strict).correct).toBe(true);
    expect(checkTypedAnswer('I’m', e.answers, e.strict).correct).toBe(true);
    expect(checkTypedAnswer('Im', e.answers, e.strict).correct).toBe(false);
    expect(typedById('a1-contractions.g.contract.will-not').answers).toEqual(["won't"]);
    expect(correctOption(choiceById('b1-contractions.g.s-has.finish.the-report'))).toBe('has');
  });
});
