import type { Exercise } from '../exercise-types';
import { choice, notNull, slug, typed } from './helpers';
import { verb } from './vocab';

// ações de obrigação/recomendação (sujeito na 3ª pessoa deixa claro o subjuntivo: sem -s)
const DUTIES: [string, string][] = [
  ['finish', 'the report by Friday'], ['pay', 'the bill immediately'], ['send', 'the invoice today'], ['book', 'the tickets in advance'],
  ['take', 'the exam again'], ['clean', 'the kitchen before leaving'], ['call', 'the bank'], ['check', 'the results twice'],
  ['fix', 'the bug before the launch'], ['give', 'a presentation to the board'], ['make', 'a decision soon'], ['bring', 'the documents'],
  ['leave', 'the office early'], ['wear', 'a suit'], ['speak', 'to the director'], ['start', 'the project on Monday'],
  ['plan', 'the trip carefully'], ['sign', 'the contract'], ['study', 'the material'], ['review', 'the budget'],
];
const SUBJ = ['he', 'she', 'the manager', 'every employee', 'my brother', 'each student', 'Maria', 'the new intern'];
const TRIGGERS = [
  'The director insisted that', 'The doctor recommended that', 'They demanded that', 'I suggest that', 'The rules require that',
  'She proposed that', 'We requested that', 'It is essential that', 'It is vital that', 'It is crucial that',
  'It is important that', 'It is imperative that', 'It is necessary that',
];

export function subjunctive(): Exercise[] {
  const T = 'c2-subjunctive';
  const out: (Exercise | null)[] = [];
  DUTIES.forEach(([b, obj], i) => {
    const v = verb(b);
    for (let n = 0; n < 4; n++) {
      const trig = TRIGGERS[(i * 4 + n) % TRIGGERS.length]!;
      const s = SUBJ[(i * 3 + n) % SUBJ.length]!;
      out.push(typed(T, `mand.${b}.${n}.${slug(s)}`, `Complete: "${trig} ${s} ___ (${b}) ${obj}."`, [b, `should ${b}`],
        `Subjuntivo mandatório: depois de "${trig}" o verbo fica na forma base para todas as pessoas (${b}, não ${v.s}). No inglês britânico também se usa "should ${b}".`));
    }
    const s = SUBJ[i % SUBJ.length]!;
    const trig = TRIGGERS[(i + 5) % TRIGGERS.length]!;
    out.push(choice(T, `choice.${b}.${slug(s)}`, `Complete no registro formal: "${trig} ${s} ___ ${obj}."`, b,
      [v.s, v.past[0]!, `will ${b}`, `${b}ing`.replace(/eing$/, 'ing')],
      `Subjuntivo: forma base (${b}) depois de "${trig}", mesmo com sujeito na 3ª pessoa.`));
    const negS = SUBJ[(i + 2) % SUBJ.length]!;
    out.push(typed(T, `neg.${b}.${slug(negS)}`, `Complete na negativa: "${TRIGGERS[i % TRIGGERS.length]} ${negS} ___ (not / ${b}) ${obj}."`, [`not ${b}`, `should not ${b}`, `shouldn't ${b}`],
      `Negativa do subjuntivo: not + verbo base, sem do/does ("that she not ${b}", nunca "doesn't ${b}").`));
  });
  const BE_PASSIVE = ['informed immediately', 'told the truth', 'given a second chance', 'kept up to date', 'treated fairly', 'paid on time', 'invited to the meeting', 'allowed to vote'];
  BE_PASSIVE.forEach((rest, i) => {
    const s = SUBJ[i % SUBJ.length]!;
    const trig = TRIGGERS[(i + 7) % TRIGGERS.length]!;
    out.push(typed(T, `be.${slug(rest)}`, `Complete: "${trig} ${s} ___ (be) ${rest}."`, ['be', 'should be'],
      'Subjuntivo com passiva: be + particípio, para qualquer sujeito (nunca is/was).'));
  });
  const WERE = [
    ['I', 'in charge', 'things would be different'], ['she', 'here', 'she would know what to do'], ['he', 'my boss', 'I would quit'],
    ['it', 'cheaper', 'I would buy it'], ['I', 'you', 'I would accept the offer'], ['the weather', 'better', 'we would go out'],
    ['my brother', 'older', 'he would understand'], ['Maria', 'rich', 'she would travel the world'],
  ];
  WERE.forEach(([s, c, res]) => {
    out.push(typed(T, `were.${slug(s! + c!)}`, `Complete no registro formal: "If ${s} ___ (be) ${c}, ${res}."`, ['were'],
      'Subjuntivo passado em hipótese irreal: "were" para todas as pessoas no registro formal ("was" é informal).'));
  });
  const TIME = [['we', 'leave', 'left'], ['you', 'go', 'went'], ['they', 'start', 'started'], ['she', 'find', 'found'], ['I', 'buy', 'bought'], ['he', 'tell', 'told']];
  TIME.forEach(([s, b, past]) => {
    out.push(typed(T, `time.${s}.${b}`, `Complete: "It's high time ${s} ___ (${b})${b === 'tell' ? ' the truth' : b === 'find' ? ' a job' : b === 'buy' ? ' a new phone' : b === 'start' ? ' the project' : ''}."`, [past!],
      `"It's (high) time" + sujeito pede o passado irreal (${past}), mesmo falando do presente.`));
  });
  return out.filter(notNull);
}
