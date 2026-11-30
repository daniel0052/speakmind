import type { Exercise } from '../exercise-types';
import { choice, notNull, slug, typed } from './helpers';
import { PHRASES, verb } from './vocab';

// sujeito | plural? | verbo | complemento opcional
const PASSIVE = `
The report|0|write|
The house|0|paint|
The letters|1|send|
The car|0|repair|
The windows|1|clean|
The decision|0|make|
The results|1|announce|
The emails|1|check|
The bridge|0|build|
The documents|1|sign|
The meeting|0|cancel|
The tickets|1|sell|
The rules|1|change|
The package|0|deliver|
The patients|1|treat|
The menu|0|update|
The song|0|record|
The data|0|analyze|
The contract|0|review|
The exams|1|mark|
The trees|1|cut|down
The invoices|1|print|
The book|0|translate|into Portuguese
The budget|0|approve|
The students|1|inform|
`;

type Tense = { key: string; label: string; aux: (pl: boolean) => string[]; marker: string; rule: string };
const TENSES: Tense[] = [
  { key: 'pastsimple', label: 'Past Simple', aux: (pl) => [pl ? 'were' : 'was'], marker: 'yesterday', rule: 'was/were + particípio' },
  { key: 'prescont', label: 'Present Continuous', aux: (pl) => [pl ? 'are being' : 'is being'], marker: 'right now', rule: 'am/is/are + being + particípio' },
  { key: 'pastcont', label: 'Past Continuous', aux: (pl) => [pl ? 'were being' : 'was being'], marker: 'when we arrived', rule: 'was/were + being + particípio' },
  { key: 'presperf', label: 'Present Perfect', aux: (pl) => [pl ? 'have been' : 'has been'], marker: 'already', rule: 'has/have + been + particípio' },
  { key: 'pastperf', label: 'Past Perfect', aux: () => ['had been'], marker: 'before we arrived', rule: 'had + been + particípio' },
  { key: 'future', label: 'futuro', aux: () => ['will be'], marker: 'next week', rule: 'will + be + particípio' },
  { key: 'futperf', label: 'Future Perfect', aux: () => ['will have been'], marker: 'by the end of the month', rule: 'will have been + particípio' },
];

export function passive(): Exercise[] {
  const T = 'b2-passive';
  const out: (Exercise | null)[] = [];
  PASSIVE.trim().split('\n').forEach((l) => {
    const [subj, plS, b, extra] = l.split('|') as [string, string, string, string];
    const pl = plS === '1';
    const v = verb(b);
    const ex = extra ? ` ${extra}` : '';
    TENSES.forEach((t) => {
      const answers = t.aux(pl).flatMap((a) => v.pp.map((pp) => `${a} ${pp}`));
      out.push(typed(T, `${t.key}.${slug(subj)}`, `Voz passiva (${t.label}): "${subj} ___ (${b})${ex} ${t.marker}."`, answers,
        `${t.label} passivo: ${t.rule}. "${subj}" é ${pl ? 'plural' : 'singular'}: ${answers[0]}.`));
    });
    out.push(typed(T, `modal.${slug(subj)}`, `Voz passiva com modal: "${subj} must ___ (${b})${ex} before Friday."`, v.pp.map((pp) => `be ${pp}`),
      `Passiva com modal: modal + be + particípio (must be ${v.pp[0]}).`));
    const pp = v.pp[0]!;
    out.push(choice(T, `choice.${slug(subj)}`, `Complete: "${subj} ___${ex} right now."`, `${pl ? 'are' : 'is'} being ${pp}`,
      [`${pl ? 'are' : 'is'} ${b}ing`.replace(/eing$/, 'ing'), `${pl ? 'are' : 'is'} been ${pp}`, `${pl ? 'is' : 'are'} being ${pp}`, `being ${pp}`],
      `Present Continuous passivo: ${pl ? 'are' : 'is'} + being + particípio. A coisa não faz a ação: sofre a ação.`));
  });
  return out.filter(notNull);
}

type Speaker = { verb: string; pron: string; direct: string; be: string; beBack: string };
const SPEAKERS: Speaker[] = [
  { verb: 'she said', pron: 'she', direct: 'I', be: 'am', beBack: 'was' },
  { verb: 'he said', pron: 'he', direct: 'I', be: 'am', beBack: 'was' },
  { verb: 'they said', pron: 'they', direct: 'We', be: 'are', beBack: 'were' },
];

export function reportedSpeech(): Exercise[] {
  const T = 'b2-reported-speech';
  const out: (Exercise | null)[] = [];
  PHRASES.forEach(([b, obj], i) => {
    const v = verb(b);
    const sp = SPEAKERS[i % 3]!;
    const Who = sp.verb[0]!.toUpperCase() + sp.verb.slice(1);
    const intro = (direct: string) => `"${direct}," ${sp.verb}. → ${Who} ${sp.pron} ___ ${obj}.`;
    const d = sp.direct;
    const rules: [string, string, string[], string][] = [
      ['will', `${d} will ${b} ${obj}`, [`would ${b}`], 'will → would'],
      ['can', `${d} can ${b} ${obj}`, [`could ${b}`], 'can → could'],
      ['presperf', `${d} ${d === 'I' ? 'have' : 'have'} ${v.pp[0]} ${obj}`, v.pp.map((p) => `had ${p}`), 'Present Perfect → Past Perfect (have + particípio → had + particípio)'],
      ['pastsimple', `${d} ${v.past[0]} ${obj}`, v.pp.map((p) => `had ${p}`), 'Past Simple → Past Perfect (had + particípio)'],
      ['goingto', `${d} ${sp.be} going to ${b} ${obj}`, [`${sp.beBack} going to ${b}`], `${sp.be} going to → ${sp.beBack} going to`],
      ['must', `${d} must ${b} ${obj}`, [`had to ${b}`, `must ${b}`], 'must → had to (ou must, que pode ficar igual)'],
    ];
    // 3 regras por frase, alternando, para variar sem repetir demais
    rules.filter((_, ri) => (ri + i) % 2 === 0).forEach(([key, direct, answers, rule]) => {
      out.push(typed(T, `${key}.${b}.${slug(obj)}`, `Discurso indireto: ${intro(direct)}`.replace(`${sp.pron} ___ ${obj}.`, `${sp.pron} ___ ${obj}.`), answers,
        `Backshift no discurso indireto: ${rule}. O pronome também muda: ${d} → ${sp.pron}. (Na fala, se a informação ainda vale, nativos às vezes mantêm o tempo original; aqui treinamos o recuo, que é a forma padrão.)`));
    });
    if (i % 2 === 0) {
      out.push(choice(T, `q.${b}.${slug(obj)}`, `"Did you ${b} ${obj}?" ${sp.verb.replace('said', 'asked')}. → ${Who.replace('said', 'asked')} me if I ___ ${obj}.`,
        `had ${v.pp[0]}`, [`did ${b}`, `have ${v.pp[0]}`, `${b}`, `did ${v.past[0]}`],
        'Pergunta indireta: if + ordem afirmativa, sem do/did. Past Simple recua para Past Perfect (had + particípio).'));
    }
  });
  return out.filter(notNull);
}
