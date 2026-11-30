import type { Exercise } from '../exercise-types';
import { choice, notNull, slug, typed } from './helpers';
import { doForm, haveForm, is3s, PHRASES, SUBJECTS, verb } from './vocab';


export function inversion(): Exercise[] {
  const T = 'c1-inversion';
  const out: (Exercise | null)[] = [];
  PHRASES.forEach(([b, obj], i) => {
    const v = verb(b);
    const x = SUBJECTS[(i * 7) % SUBJECTS.length]!;
    const y = SUBJECTS[(i * 7 + 3) % SUBJECTS.length]!;
    const k = `${b}.${slug(obj)}`;
    const pp = v.pp[0]!;
    out.push(typed(T, `never.${k}`, `Complete com o auxiliar: "Never ___ ${x.m} ${pp} ${obj}."`, [haveForm(x)],
      `"Never" no início exige inversão: Never + ${haveForm(x)} + sujeito + particípio. "${x.s}" pede "${haveForm(x)}".`));
    out.push(typed(T, `rarely.${k}`, `Complete com o auxiliar: "Rarely ___ ${y.m} ${b} ${obj}."`, [doForm(y)],
      `"Rarely" no início exige inversão. No presente simples entra o auxiliar ${doForm(y)} + sujeito + verbo base (${b}).`));
    const adv = [
      ['hardly', `Hardly ___ ${x.m} ${pp} ${obj} when the phone rang.`, ['had'], 'Hardly... when: Hardly + had + sujeito + particípio + when + Past Simple.'],
      ['nosooner', `No sooner ___ ${y.m} ${pp} ${obj} than the lights went out.`, ['had'], 'No sooner... than: No sooner + had + sujeito + particípio + than.'],
      ['onlyafter', `Only after the meeting ___ ${x.m} ${b} ${obj}.`, ['did'], '"Only after..." no início: inversão na oração principal com did + sujeito + verbo base.'],
      ['atnotime', `At no time ___ ${y.m} ${b} ${obj}.`, ['did'], '"At no time" (em nenhum momento) exige inversão: did + sujeito + verbo base (passado).'],
      ['seldom', `Seldom ___ ${x.m} ${b} ${obj}.`, [doForm(x)], `"Seldom" no presente: ${doForm(x)} + sujeito + verbo base.`],
      ['notuntil', `Not until last year ___ ${y.m} ${b} ${obj}.`, ['did'], '"Not until..." no início: a inversão acontece na oração principal (did + sujeito + verbo base).'],
    ] as const;
    adv.filter((_, ai) => (ai + i) % 3 === 0).forEach(([key, prompt, answers, rule]) => {
      out.push(typed(T, `${key}.${k}`, `Complete com o auxiliar: "${prompt}"`, [...answers], rule));
    });
    const d = doForm(y);
    out.push(choice(T, `choice.${k}`, `Reescreva com ênfase, começando por "Rarely": "${y.s} rarely ${is3s(y) ? v.s : b} ${obj}."`, `Rarely ${d} ${y.m} ${b} ${obj}.`,
      [`Rarely ${y.m} ${is3s(y) ? v.s : b} ${obj}.`, `Rarely ${d} ${y.m} ${is3s(y) ? v.s : v.past[0]} ${obj}.`, `Rarely ${y.m} ${d} ${b} ${obj}.`],
      `Advérbio negativo/restritivo no início = inversão: Rarely + auxiliar (${d}) + sujeito + verbo base.`));
  });
  return out.filter(notNull);
}

// Condição passada → resultado presente: sujeito | particípio + resto (com "had") | base do resultado | resto do resultado
const PAST_TO_PRESENT = `
I|taken the job in London|live|in England now
she|studied medicine|be|a doctor now
we|bought that house|have|a garden now
he|saved more money|be|rich now
you|listened to me|be|in trouble now
they|left earlier|be|here now
I|learned English as a child|speak|it fluently now
she|accepted the offer|work|for Google now
we|taken the map|be|lost now
he|gone to bed earlier|feel|tired now
I|brought my umbrella|be|wet now
you|charged your phone|have|battery now
they|booked the tickets|be|on the plane now
she|married him|live|in Paris now
I|eaten breakfast|be|hungry now
he|followed the doctor's advice|be|healthier now
we|planted trees last year|have|shade now
she|kept the receipt|have|her money back now
they|fixed the roof|be|dry now
I|chosen a different career|be|happier now
`;
// Condição presente/permanente → resultado passado: sujeito | were + adjetivo | particípio do resultado + resto
const PRESENT_TO_PAST = `
I|were taller|been|selected for the team last year
she|weren't so shy|gone|to the party last night
he|were more responsible|lost|his job
you|spoke French|understood|the film yesterday
we|weren't so busy|visited|you last weekend
they|were richer|bought|that house last year
I|didn't hate flying|traveled|to Japan last summer
she|were more careful|had|the accident
he|knew how to cook|made|dinner last night
you|were a better driver|passed|the test
she|spoke Japanese|got|the job in Tokyo
he|weren't so stubborn|listened|to our advice
I|weren't afraid of heights|climbed|the tower yesterday
they|lived closer|visited|us more often last year
we|had a car|driven|to the beach last weekend
`;
// resultados negativos: estes pedem "wouldn't" em vez de "would"
const NEG_RESULT = new Set(['you|listened to me', 'we|taken the map', 'he|gone to bed earlier', 'I|brought my umbrella', 'I|eaten breakfast', 'he|were more responsible', 'she|were more careful']);

export function mixedConditionals(): Exercise[] {
  const T = 'c1-mixed-conditionals';
  const out: (Exercise | null)[] = [];
  PAST_TO_PRESENT.trim().split('\n').forEach((l, i) => {
    const [s, cond, rb, rest] = l.split('|') as [string, string, string, string];
    const neg = NEG_RESULT.has(`${s}|${cond}`);
    const w = neg ? "wouldn't" : 'would';
    const answers = neg ? [`wouldn't ${rb}`, `would not ${rb}`] : [`would ${rb}`, `'d ${rb}`];
    const k = `${i}.${slug(s + cond)}`;
    const rbPP = rb === 'be' ? 'been' : verb(rb).pp[0]!;
    out.push(typed(T, `pp.res.${k}`, `Complete: "If ${s} had ${cond}, ${s} ___ (${neg ? 'not / ' : ''}${rb}) ${rest}."`, answers,
      `Condição no passado (had + particípio) com resultado no presente ("now"): ${w} + verbo base.`));

    const [ppWord, ...condRest] = cond.split(' ');
    const base = VERB_BY_PP[ppWord!] ?? ppWord!;
    out.push(typed(T, `pp.if.${k}`, `Complete: "If ${s} ___ (${base}) ${condRest.join(' ')}, ${s} ${w} ${rb} ${rest}."`,
      [`had ${ppWord}`, `'d ${ppWord}`],
      `A condição é no passado (algo que não aconteceu): If + Past Perfect (had ${ppWord}). O resultado é no presente.`));
    out.push(choice(T, `pp.choice.${k}`, `Escolha a forma correta: "If ${s} had ${cond}, ${s} ___ ${rest}."`, `${w} ${rb}`,
      [`${w} have ${rbPP}`, `will ${neg ? 'not ' : ''}${rb}`, `had ${rbPP}`, `${w} ${rb === 'be' ? 'being' : `${rb}s`}`],
      `Resultado no presente ("now") de uma condição passada: ${w} + verbo base (condicional misto).`));
  });
  PRESENT_TO_PAST.trim().split('\n').forEach((l, i) => {
    const [s, cond, pp, rest] = l.split('|') as [string, string, string, string];
    const neg = NEG_RESULT.has(`${s}|${cond}`);
    const w = neg ? "wouldn't" : 'would';
    const k = `${i}.${slug(s + cond)}`;
    const pps = pp === 'traveled' ? ['traveled', 'travelled'] : pp === 'got' ? ['got', 'gotten'] : [pp];
    const answers = pps.flatMap((p) => (neg ? [`wouldn't have ${p}`, `would not have ${p}`] : [`would have ${p}`, `'d have ${p}`]));
    const b = VERB_BY_PP[pp] ?? pp;
    out.push(typed(T, `pr.res.${k}`, `Complete: "If ${s} ${cond}, ${s} ___ (${neg ? 'not / ' : ''}${b}) ${rest}."`, answers,
      `Condição presente/permanente (irreal) com resultado no passado: ${w} have + particípio (${pp}).`));
    out.push(choice(T, `pr.choice.${k}`, `Escolha a forma correta: "If ${s} ${cond}, ${s} ___ ${rest}."`, `${w} have ${pp}`,
      [`${w} ${b}`, `will have ${pp}`, `had ${pp}`, `${w} has ${pp}`],
      `A condição é uma característica do presente; o resultado é no passado: ${w} have + particípio.`));
  });
  return out.filter(notNull);
}

const VERB_BY_PP: Record<string, string> = {
  taken: 'take', studied: 'study', bought: 'buy', saved: 'save', listened: 'listen', left: 'leave', learned: 'learn',
  accepted: 'accept', gone: 'go', brought: 'bring', charged: 'charge', booked: 'book', married: 'marry', eaten: 'eat',
  been: 'be', lost: 'lose', followed: 'follow', planted: 'plant', kept: 'keep', fixed: 'fix', chosen: 'choose', got: 'get', driven: 'drive', climbed: 'climb', understood: 'understand', visited: 'visit', traveled: 'travel', had: 'have', made: 'make', passed: 'pass',
};
