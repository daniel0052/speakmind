import type { Exercise } from '../exercise-types';
import { choice, notNull, slug, typed } from './helpers';
import { beForm, doForm, HABITS, is3s, SUBJECTS, verb, type Subject } from './vocab';

const BE_COMPLEMENTS = [
  'at home', 'tired', 'happy', 'in the kitchen', 'from Portugal', 'ready', 'late', 'busy', 'hungry', 'at work',
  'in Lisbon', 'very tall', 'at school', 'sick', 'excited', 'on vacation', 'in the car', 'online', 'nervous', 'here',
];

const beRule = (x: Subject) =>
  x.p === '1s'
    ? 'Com I o verbo to be é sempre "am".'
    : x.p === '3s'
      ? `"${x.s}" é 3ª pessoa do singular (he/she/it), então usa "is".`
      : `"${x.s}" equivale a ${x.p === '2' ? 'you' : x.p === '1p' ? 'we' : 'they'}, que pede "are".`;

export function toBe(): Exercise[] {
  const T = 'a1-to-be';
  const out: (Exercise | null)[] = [];
  SUBJECTS.forEach((x, si) => {
    BE_COMPLEMENTS.forEach((c, ci) => {
      const f = beForm(x);
      out.push(
        choice(T, `aff.${slug(x.s)}.${slug(c)}`, `Complete: "${x.s} ___ ${c}."`, f, ['am', 'is', 'are', 'be'], beRule(x)),
      );
      if ((si + ci) % 2 === 0) {
        const neg = x.p === '1s' ? ['am not'] : f === 'is' ? ["isn't", 'is not'] : ["aren't", 'are not'];
        out.push(
          typed(T, `neg.${slug(x.s)}.${slug(c)}`, `Complete na negativa: "${x.s} ___ ${c}."`, neg,
            `Negativa do to be: ${f} + not${x.p === '1s' ? ' (não existe "amn\'t")' : `, contraído como "${neg[0]}"`}. O to be não usa don't/doesn't.`),
        );
      }
      if ((si + ci) % 2 === 1) {
        const q = f[0]!.toUpperCase() + f.slice(1);
        out.push(
          typed(T, `q.${slug(x.s)}.${slug(c)}`, `Complete a pergunta: "___ ${x.m} ${c}?"`, [q],
            `Na pergunta com to be o verbo vem antes do sujeito. ${beRule(x)}`),
        );
      }
    });
  });
  return out.filter(notNull);
}

export function presentSimple(): Exercise[] {
  const T = 'a1-present-simple';
  const out: (Exercise | null)[] = [];
  HABITS.forEach(([b, obj, when], hi) => {
    const v = verb(b);
    SUBJECTS.forEach((x, si) => {
      const k = `${b}.${slug(obj)}.${slug(x.s)}`;
      const form = is3s(x) ? v.s : v.base;
      const rule = is3s(x)
        ? `Com ${x.s} (3ª pessoa do singular) o verbo recebe -s/-es: ${v.base} → ${v.s}.`
        : `Com ${x.s} o verbo fica na forma base, sem -s: ${v.base}.`;
      const mod = (hi + si) % 4;
      if (mod === 0 || mod === 2) {
        out.push(typed(T, `aff.${k}`, `Complete: "${x.s} ___ (${b}) ${obj} ${when}."`, [form], rule));
      } else if (mod === 1) {
        const aux = is3s(x) ? "doesn't" : "don't";
        out.push(
          typed(T, `neg.${k}`, `Complete na negativa: "${x.s} ___ (not / ${b}) ${obj} ${when}."`,
            [`${aux} ${b}`, `${is3s(x) ? 'does' : 'do'} not ${b}`],
            `Negativa do Present Simple: ${aux} + verbo base (${b}). O -s da 3ª pessoa fica no auxiliar, não no verbo.`),
        );
      } else {
        const d = doForm(x);
        out.push(
          choice(T, `q.${k}`, `Complete: "___ ${x.m} ${b} ${obj} ${when}?"`, d[0]!.toUpperCase() + d.slice(1),
            ['Do', 'Does', 'Is', 'Are'],
            `Pergunta no Present Simple: ${d === 'does' ? 'Does (he/she/it)' : 'Do (I/you/we/they)'} + sujeito + verbo base.`),
        );
      }
    });
    // ortografia da 3ª pessoa
    const wrong = [v.base, `${v.base}s`, `${v.base}es`, v.base.replace(/y$/, 'ies'), `${v.base}ing`];
    out.push(
      choice(T, `spell.${b}.${slug(obj)}`, `Qual é a forma correta? "She ___ ${obj} ${when}."`, v.s, wrong,
        `3ª pessoa do singular de "${b}": ${v.s}. Regras: -ch/-sh/-s/-x/-o recebem -es; consoante + y vira -ies; "have" vira "has".`),
    );
  });
  return out.filter(notNull);
}
