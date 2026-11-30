import type { Exercise } from '../exercise-types';
import { choice, notNull, slug, typed } from './helpers';
import { HABITS, PAST_MARKERS, SUBJECTS, verb } from './vocab';

export function pastSimple(): Exercise[] {
  const T = 'a2-past-simple';
  const out: (Exercise | null)[] = [];
  HABITS.forEach(([b, obj], hi) => {
    const v = verb(b);
    SUBJECTS.forEach((x, si) => {
      const when = PAST_MARKERS[(hi + si) % PAST_MARKERS.length]!;
      const k = `${b}.${slug(obj)}.${slug(x.s)}`;
      const mod = (hi + si) % 3;
      const irregular = !v.past[0]!.endsWith('ed');
      const rule = irregular
        ? `"${b}" é irregular: o passado é "${v.past[0]}".`
        : `"${b}" é regular: passado com -ed (${v.past[0]}).`;
      if (mod === 0) {
        out.push(typed(T, `aff.${k}`, `Complete no passado: "${x.s} ___ (${b}) ${obj} ${when}."`, v.past,
          `"${when}" indica passado terminado: Past Simple. ${rule} A forma é a mesma para todas as pessoas.`));
      } else if (mod === 1) {
        out.push(typed(T, `neg.${k}`, `Complete na negativa: "${x.s} ___ (not / ${b}) ${obj} ${when}."`,
          [`didn't ${b}`, `did not ${b}`],
          `Negativa do passado: didn't + verbo base (${b}). O passado fica só no auxiliar: "didn't ${v.past[0]}" está errado.`));
      } else {
        out.push(choice(T, `q.${k}`, `Complete: "___ ${x.m} ${b} ${obj} ${when}?"`, 'Did', ['Do', 'Does', 'Was', 'Were'],
          `Pergunta no Past Simple com verbo principal: Did + sujeito + verbo base (${b}).`));
      }
    });
    if (!v.past[0]!.endsWith('ed') || b === 'study' || b === 'carry' || b === 'try') {
      out.push(choice(T, `form.${b}.${slug(obj)}`, `Qual é o passado de "${b}"? "Yesterday she ___ ${obj}."`, v.past[0]!,
        [v.base, `${v.base}ed`, v.pp[0]!, `${v.base}s`, v.base.replace(/y$/, 'yed')],
        `Passado de "${b}": ${v.past[0]}${v.pp[0] !== v.past[0] ? ` (o particípio "${v.pp[0]}" é usado com have/has)` : ''}.`));
    }
  });
  return out.filter(notNull);
}

// adjetivo | comparativo | superlativo | substantivo | lugar
const ADJ = `
big|bigger|biggest|house|street
small|smaller|smallest|room|apartment
cheap|cheaper|cheapest|phone|store
expensive|more expensive|most expensive|car|city
fast|faster|fastest|train|country
slow|slower|slowest|bus|city
old|older|oldest|building|town
young|younger|youngest|player|league
tall|taller|tallest|tree|park
long|longer|longest|river|country
easy|easier|easiest|exercise|book
difficult|more difficult|most difficult|test|course
hot|hotter|hottest|day|summer
cold|colder|coldest|month|winter
good|better|best|restaurant|city
bad|worse|worst|movie|festival
beautiful|more beautiful|most beautiful|beach|country
interesting|more interesting|most interesting|book|library
boring|more boring|most boring|class|school
happy|happier|happiest|child|family
busy|busier|busiest|street|city
heavy|heavier|heaviest|box|room
strong|stronger|strongest|coffee|city
clean|cleaner|cleanest|kitchen|building
dirty|dirtier|dirtiest|car|parking lot
quiet|quieter|quietest|neighborhood|city
noisy|noisier|noisiest|bar|street
early|earlier|earliest|train|morning
safe|safer|safest|city|country
dangerous|more dangerous|most dangerous|road|region
healthy|healthier|healthiest|meal|menu
popular|more popular|most popular|song|country
famous|more famous|most famous|actor|movie
modern|more modern|most modern|museum|city
comfortable|more comfortable|most comfortable|chair|house
friendly|friendlier|friendliest|dog|neighborhood
funny|funnier|funniest|joke|show
nice|nicer|nicest|hotel|town
large|larger|largest|apartment|building
thin|thinner|thinnest|book|library
wet|wetter|wettest|region|world
far|farther|farthest|planet|solar system
`;

export function comparatives(): Exercise[] {
  const T = 'a2-comparatives';
  const out: (Exercise | null)[] = [];
  ADJ.trim().split('\n').forEach((l) => {
    const [a, c, s, n, place] = l.split('|') as [string, string, string, string, string];
    const long = c.startsWith('more');
    const irregular = ['good', 'bad', 'far'].includes(a);
    const rule = irregular
      ? `"${a}" é irregular: ${a} → ${c} → the ${s}.`
      : long
        ? `Adjetivo longo usa more/most: ${c}, the ${s}.`
        : a.endsWith('y')
          ? `Adjetivo terminado em -y troca y por i: ${c}, the ${s}.`
          : c.length === a.length + 3
            ? `Consoante-vogal-consoante dobra a última letra: ${c}, the ${s}.`
            : `Adjetivo curto recebe -er/-est: ${c}, the ${s}.`;
    const cAlt = a === 'far' ? [c, 'further'] : [c];
    const sAlt = a === 'far' ? [s, 'furthest'] : [s];
    out.push(typed(T, `comp.${a}`, `Complete com o comparativo: "This ${n} is ___ (${a}) than that one."`, cAlt, rule));
    out.push(typed(T, `sup.${a}`, `Complete com o superlativo: "It's the ___ (${a}) ${n} in the ${place}."`, sAlt, rule));
    out.push(choice(T, `cchoice.${a}`, `Complete: "My ${n} is ___ (${a}) than yours."`, c,
      long ? [`${a}er`, s, a, `more ${a}er`] : [`more ${a}`, s, `more ${c}`, a, `${a}er`], rule));
    out.push(choice(T, `schoice.${a}`, `Complete: "This is the ___ (${a}) ${n} in the ${place}."`, s,
      long ? [`${a}est`, c, a, `most ${a}er`] : [`most ${a}`, c, a, `${a}est`, `most ${s}`], rule));
    out.push(typed(T, `eq.${a}`, `Complete a igualdade: "Your ${n} is as ___ (${a}) as mine."`, [a],
      `Igualdade: as + adjetivo na forma normal + as. Nada de -er ou more: as ${a} as.`));
  });
  return out.filter(notNull);
}
