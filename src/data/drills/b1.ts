import type { Exercise } from '../exercise-types';
import { choice, notNull, slug, typed } from './helpers';
import { haveForm, PAST_MARKERS, PHRASES, pronContraction, SUBJECTS, verb, type Subject } from './vocab';

/** "has finished" + "'s finished" (pronomes) + variações de particípio. */
function perfect(x: Subject, pps: string[], adverb = ''): string[] {
  const h = haveForm(x);
  const adv = adverb ? `${adverb} ` : '';
  const out = pps.map((pp) => `${h} ${adv}${pp}`);
  const c = pronContraction(x, h);
  if (c) pps.forEach((pp) => out.push(`${c} ${adv}${pp}`.trim()));
  return out;
}

export function presentPerfect(): Exercise[] {
  const T = 'b1-present-perfect';
  const out: (Exercise | null)[] = [];
  PHRASES.forEach(([b, obj], pi) => {
    const v = verb(b);
    const k = (x: Subject) => `${b}.${slug(obj)}.${slug(x.s)}`;
    const pick = (n: number) => SUBJECTS[(pi * 5 + n) % SUBJECTS.length]!;

    const a = pick(0);
    out.push(typed(T, `already.${k(a)}`, `Complete com o Present Perfect: "${a.s} ___ (already / ${b}) ${obj}."`,
      perfect(a, v.pp, 'already'),
      `Ação concluída num tempo não definido, com efeito no presente: ${haveForm(a)} + already + particípio (${v.pp[0]}).`));

    const j = pick(1);
    out.push(typed(T, `just.${k(j)}`, `Complete com o Present Perfect: "${j.s} ___ (just / ${b}) ${obj}."`,
      perfect(j, v.pp, 'just'), `Ação muito recente com "just": ${haveForm(j)} + just + particípio (${v.pp[0]}).`));

    const n = pick(2);
    out.push(typed(T, `never.${k(n)}`, `Complete com o Present Perfect: "${n.s} ___ (never / ${b}) ${obj}."`,
      perfect(n, v.pp, 'never'), `Experiência de vida (nunca): ${haveForm(n)} + never + particípio (${v.pp[0]}).`));

    const p = pick(3);
    const when = PAST_MARKERS[pi % PAST_MARKERS.length]!;
    out.push(typed(T, `past.${k(p)}`, `Complete com o tempo correto: "${p.s} ___ (${b}) ${obj} ${when}."`, v.past,
      `"${when}" é um tempo passado definido: Past Simple (${v.past[0]}). O Present Perfect não combina com marcadores de tempo terminado.`));

    out.push(typed(T, `ever.${b}.${slug(obj)}`, `Complete com o particípio: "Have you ever ___ (${b}) ${obj}?"`, v.pp,
      `Perguntas sobre experiência com "ever" usam Present Perfect: have + particípio (${v.pp[0]}).`));

    const y = pick(4);
    const h = haveForm(y);
    out.push(typed(T, `yet.${k(y)}`, `Complete na negativa: "${y.s} ___ (not / ${b}) ${obj} yet."`,
      v.pp.flatMap((pp) => [`${h}n't ${pp}`, `${h} not ${pp}`]),
      `"Yet" em negativas = ainda não (até agora): ${h}n't + particípio (${v.pp[0]}).`));

    const c = pick(6);
    const when2 = PAST_MARKERS[(pi + 3) % PAST_MARKERS.length]!;
    out.push(choice(T, `choice.${k(c)}`, `Complete: "${c.s} ___ ${obj} ${when2}."`, v.past[0]!,
      [`${haveForm(c)} ${v.pp[0]}`, `${haveForm(c)} ${v.past[0]}`, v.base, `${haveForm(c)} ${v.base}`, v.s],
      `"${when2}" é tempo definido e terminado: Past Simple (${v.past[0]}).`));
  });
  return out.filter(notNull);
}

// sujeito do if | presente (concordado) | passado (2º condicional) | resto | sujeito do resultado | verbo base | resto
const SCENARIOS = `
it|rains|rained|tomorrow|we|stay|at home
you|study|studied|hard|you|pass|the exam
she|calls|called|me|I|help|her
we|leave|left|now|we|arrive|on time
I|have|had|time|I|visit|my grandmother
they|invite|invited|us|we|go|to the party
he|practices|practiced|every day|he|improve|quickly
you|eat|ate|too much|you|feel|sick
the bus|is|were,was|late|we|take|a taxi
I|find|found|your keys|I|send|them to you
she|saves|saved|enough money|she|buy|a new car
we|win|won|the game|we|celebrate|all night
they|offer|offered|me the job|I|accept|it
it|is|were,was|sunny|we|go|to the beach
you|ask|asked|him|he|tell|you the truth
I|get|got|a raise|I|move|to a bigger apartment
he|misses|missed|the train|he|be|late for work
you|press|pressed|this button|the machine|stop|immediately
she|learns|learned|Spanish|she|get|a better job
the store|opens|opened|on Sunday|I|do|my shopping there
I|see|saw|Paulo|I|give|him your message
they|fix|fixed|the road|the traffic|improve|a lot
he|apologizes|apologized|to her|she|forgive|him
it|snows|snowed|tonight|the schools|close|tomorrow
we|book|booked|the hotel today|we|get|a discount
you|water|watered|the plants|they|grow|faster
`;

export function conditionals(): Exercise[] {
  const T = 'b1-conditionals';
  const out: (Exercise | null)[] = [];
  SCENARIOS.trim().split('\n').forEach((l, i) => {
    const [is, pres, past, irest, rs, rb, rrest] = l.split('|') as string[] as [string, string, string, string, string, string, string];
    const pasts = past.split(',');
    const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1);
    const rsC = rs === 'I' ? 'I' : rs;
    const k = `${i}.${slug(is)}.${slug(rb)}`;
    const willC = pronContraction({ s: rs, m: rs, p: '3s', pron: ['I', 'you', 'he', 'she', 'it', 'we', 'they'].includes(rs) }, 'will');
    const wouldC = pronContraction({ s: rs, m: rs, p: '3s', pron: ['I', 'you', 'he', 'she', 'it', 'we', 'they'].includes(rs) }, 'would');

    out.push(typed(T, `1if.${k}`, `Complete (1º condicional): "If ${is} ___ (${baseOf(pres)}) ${irest}, ${rsC} will ${rb} ${rrest}."`,
      [pres], `1º condicional (situação real/provável): If + presente simples (${pres}), will + verbo base. Nunca "will" na oração com if.`));
    out.push(typed(T, `1res.${k}`, `Complete (1º condicional): "If ${is} ${pres} ${irest}, ${rsC} ___ (${rb}) ${rrest}."`,
      [`will ${rb}`, ...(willC ? [`${willC} ${rb}`] : [])], `1º condicional: a oração principal usa will + verbo base (${rb}).`));
    out.push(typed(T, `2if.${k}`, `Complete (2º condicional): "If ${is} ___ (${baseOf(pres)}) ${irest}, ${rsC} would ${rb} ${rrest}."`, pasts,
      `2º condicional (hipótese irreal/improvável): If + passado simples (${pasts[0]}), would + verbo base.${pres === 'is' ? ' Com "be" a forma padrão é "were" para todas as pessoas.' : ''}`));
    out.push(typed(T, `2res.${k}`, `Complete (2º condicional): "If ${is} ${pasts[0]} ${irest}, ${rsC} ___ (${rb}) ${rrest}."`,
      [`would ${rb}`, ...(wouldC ? [`${wouldC} ${rb}`] : [])], `2º condicional: a oração principal usa would + verbo base (${rb}).`));
    out.push(choice(T, `choice.${k}`, `Escolha a forma correta: "${cap(`if ${is} ${pres} ${irest}`)}, ${rsC} ___ ${rrest}."`, `will ${rb}`,
      [`would ${rb}`, `will to ${rb}`, `would have ${rb}`, rb],
      `Presente na oração com if = 1º condicional: will + verbo base.`));
  });
  return out.filter(notNull);
}

const BASE_OF: Record<string, string> = { is: 'be', rains: 'rain', calls: 'call', practices: 'practice', saves: 'save', misses: 'miss', learns: 'learn', opens: 'open', apologizes: 'apologize', snows: 'snow' };
const baseOf = (pres: string) => BASE_OF[pres] ?? pres;
