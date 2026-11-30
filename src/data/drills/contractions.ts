import type { Exercise } from '../exercise-types';
import { choice, notNull, slug, typed } from './helpers';
import { PHRASES, verb } from './vocab';

// forma completa | contração | continuação da frase
const BASIC = `
I am|I'm|tired today
you are|you're|very kind
he is|he's|at work
she is|she's|my sister
it is|it's|cold outside
we are|we're|ready to go
they are|they're|from Chile
is not|isn't|
are not|aren't|
do not|don't|
does not|doesn't|
did not|didn't|
cannot|can't|
will not|won't|
I will|I'll|call you later
you will|you'll|love this place
she will|she'll|be here soon
we will|we'll|see
they will|they'll|arrive tomorrow
I have|I've|finished
you have|you've|grown
we have|we've|met before
they have|they've|left
have not|haven't|
has not|hasn't|
was not|wasn't|
were not|weren't|
would not|wouldn't|
should not|shouldn't|
could not|couldn't|
must not|mustn't|
let us|let's|go
I would|I'd|love to
there is|there's|a problem
that is|that's|right
what is|what's|your name
who is|who's|at the door
where is|where's|the station
here is|here's|your coffee
I had|I'd|already left
`;

// frases para as negativas: auxiliar completo | frase com ___ (o aluno contrai o "not")
const NEG_SENTENCES: Record<string, string> = {
  'is not': 'She ___ at home right now.',
  'are not': 'They ___ ready yet.',
  'do not': 'I ___ like spicy food.',
  'does not': 'He ___ eat meat.',
  'did not': 'We ___ see the email.',
  cannot: 'I ___ swim very well.',
  'will not': 'She ___ come to the party.',
  'have not': 'They ___ finished the project.',
  'has not': 'He ___ called me back.',
  'was not': 'It ___ my fault.',
  'were not': 'You ___ at the meeting.',
  'would not': 'I ___ do that if I were you.',
  'should not': 'You ___ drive so fast.',
  'could not': 'We ___ find the hotel.',
  'must not': 'You ___ smoke in here.',
};

export function contractionsBasic(): Exercise[] {
  const T = 'a1-contractions';
  const out: (Exercise | null)[] = [];
  const pairs = BASIC.trim().split('\n').map((l) => l.split('|') as [string, string, string]);
  pairs.forEach(([full, short, rest]) => {
    const cap = (s: string) => (s === 'I' || s.startsWith('I ') || s.startsWith("I'") ? s : s[0]!.toUpperCase() + s.slice(1));
    const neg = NEG_SENTENCES[full];
    if (neg) {
      const with_ = neg.replace('___', full);
      out.push(typed(T, `contract.${slug(full)}`, `Reescreva com contração: "${with_}" → "${neg}"`, [short],
        `${full} → ${short}. O apóstrofo marca a letra que saiu${full === 'will not' ? ' (won\'t é irregular: não existe "willn\'t")' : full === 'cannot' ? ' ("cannot" vira "can\'t")' : ' (o "o" de "not")'}.`, true));
      out.push(typed(T, `expand.${slug(full)}`, `Escreva sem contração: "${neg.replace('___', short)}" → "${neg}"`,
        full === 'cannot' ? ['cannot', 'can not'] : [full], `${short} = ${full}.`));
    } else {
      const S = cap(short), F = cap(full);
      out.push(typed(T, `contract.${slug(full)}`, `Reescreva com contração: "${F} ${rest}." → "___ ${rest}."`, [S],
        `${full} → ${short}. O apóstrofo substitui as letras que saíram.`, true));
      out.push(typed(T, `expand.${slug(full)}`, `Escreva sem contração: "${S} ${rest}." → "___ ${rest}."`, [F],
        `${short} = ${full}.${short === "I'd" ? ' Atenção: "I\'d" também pode ser "I had"; o contexto decide.' : ''}`));
    }
    if (short !== "I'd") {
      const others = pairs.map(([f]) => f).filter((f) => f !== full);
      const start = (full.length * 7) % others.length;
      out.push(choice(T, `meaning.${slug(full)}`, `O que significa "${short}"?`, full, [...others.slice(start), ...others.slice(0, start)],
        `${short} é a contração de ${full}.`));
    }
  });

  // homófonos clássicos: contração x possessivo
  const HOMO: [string, string, string[], string][] = [
    ["___ raining again.", "It's", ['Its', 'Its\'', 'It is\''], '"It\'s" = it is. "Its" (sem apóstrofo) é possessivo: its color.'],
    ['The dog wagged ___ tail.', 'its', ["it's", "its'", 'it is'], 'Possessivo de it: "its", sem apóstrofo. "It\'s" é sempre it is / it has.'],
    ["___ going to love this movie.", "You're", ['Your', 'Youre', 'You\'r'], '"You\'re" = you are. "Your" é possessivo (seu/sua).'],
    ['Is this ___ jacket?', 'your', ["you're", 'youre', "your's"], 'Possessivo: "your". "You\'re" é you are.'],
    ["___ coming to dinner tonight.", "They're", ['Their', 'There', 'Theyre'], '"They\'re" = they are. "Their" é possessivo; "there" é lugar.'],
    ['I love ___ new house.', 'their', ["they're", 'there', "their's"], 'Possessivo de they: "their".'],
    ['___ is a café near here.', 'There', ["They're", 'Their', "There's"], '"There is" = existe/há. A frase já tem "is", então não é contração.'],
    ['___ phone is ringing?', 'Whose', ["Who's", 'Who is', 'Whos'], '"Whose" = de quem (possessivo). "Who\'s" = who is / who has.'],
    ['___ coming with me?', "Who's", ['Whose', 'Whos', "Who'se"], '"Who\'s" = who is. "Whose" pergunta de quem é algo.'],
    ["Let's go! ___ late.", "We're", ['Were', 'Where', 'Wer\'e'], '"We\'re" = we are. "Were" é o passado de are; "where" é onde.'],
  ];
  HOMO.forEach(([prompt, correct, wrong, rule], i) => {
    out.push(choice(T, `homo.${i}`, `Complete: "${prompt}"`, correct, wrong, rule));
  });
  return out.filter(notNull);
}

const PRONOUNS: [string, string][] = [['He', 'he'], ['She', 'she']];
const ADJ = ['tired', 'ready', 'at home', 'very busy', 'late again', 'in the meeting', 'happy with the result', 'online now'];

export function contractionsAdvanced(): Exercise[] {
  const T = 'b1-contractions';
  const out: (Exercise | null)[] = [];
  PHRASES.forEach(([b, obj], i) => {
    const v = verb(b);
    const [P] = PRONOUNS[i % 2]!;
    const pp = v.pp[0]!;
    // 's = has (seguido de particípio)
    out.push(choice(T, `s-has.${b}.${slug(obj)}`, `Em "${P}'s ${pp} ${obj}", o "'s" significa:`, 'has', ['is', 'was', 'does'],
      `"'s" + particípio (${pp}) = has (Present Perfect). "'s" + adjetivo/-ing/lugar = is.`));
    // 'd = had (particípio) / would (verbo base)
    if (i % 2 === 0) {
      out.push(choice(T, `d-had.${b}.${slug(obj)}`, `Em "${P}'d already ${pp} ${obj} when I arrived", o "'d" significa:`, 'had', ['would', 'did', 'could'],
        `"'d" + particípio = had (Past Perfect). "'d" + verbo base = would.`));
    } else {
      out.push(choice(T, `d-would.${b}.${slug(obj)}`, `Em "${P}'d ${b} ${obj} if ${P.toLowerCase()} had the chance", o "'d" significa:`, 'would', ['had', 'did', 'should'],
        `"'d" + verbo base (${b}) = would. "'d" + particípio = had.`));
    }
    // expandir
    out.push(typed(T, `expand-has.${b}.${slug(obj)}`, `Escreva sem contração: "${P}'s ${pp} ${obj}." → "___ ${pp} ${obj}."`, [`${P} has`],
      `Antes de particípio, "'s" = has: ${P} has ${pp}.`));
  });
  ADJ.forEach((a, i) => {
    const [P] = PRONOUNS[i % 2]!;
    out.push(choice(T, `s-is.${slug(a)}`, `Em "${P}'s ${a}", o "'s" significa:`, 'is', ['has', 'was', 'does'],
      `"'s" seguido de adjetivo, lugar ou -ing = is.`));
    out.push(typed(T, `expand-is.${slug(a)}`, `Escreva sem contração: "${P}'s ${a}." → "___ ${a}."`, [`${P} is`], `"'s" antes de adjetivo/lugar = is.`));
  });

  // modais perfeitos e negativas menos comuns
  const MODALS: [string, string, string][] = [
    ["should've", 'should have', 'You ___ told me earlier.'],
    ["could've", 'could have', 'We ___ won the game.'],
    ["would've", 'would have', 'I ___ called you, but my phone died.'],
    ["might've", 'might have', 'She ___ missed the bus.'],
    ["must've", 'must have', 'They ___ forgotten about the meeting.'],
    ["shouldn't have", 'should not have', 'You ___ said that.'],
    ["couldn't have", 'could not have', 'He ___ done it alone.'],
    ["wouldn't have", 'would not have', 'I ___ known without your help.'],
    ["needn't", 'need not', 'You ___ worry about it.'],
    ["mightn't", 'might not', 'It ___ be true.'],
    ["shan't", 'shall not', 'We ___ be late.'],
    ["ain't", 'am not / is not / are not', 'Informal: "That ___ right."'],
  ];
  MODALS.forEach(([short, full, sentence]) => {
    const fulls = full.split(' / ');
    if (short !== "ain't") {
      out.push(typed(T, `contract.${slug(short)}`, `Reescreva com contração: "${sentence.replace('___', fulls[0]!)}" → "${sentence}"`, [short],
        `${full} → ${short}.${short.endsWith("'ve") ? ' Erro comum de nativos: escrever "of" ("should of"). O certo é "\'ve" = have.' : ''}`, true));
    }
    out.push(typed(T, `expand.${slug(short)}`, `Escreva sem contração: "${sentence.replace('___', short)}" → "${sentence}"`,
      short === "ain't" ? ['is not', 'isn\'t'] : fulls, `${short} = ${full}.${short === "ain't" ? ' "Ain\'t" é informal; evite em textos formais.' : ''}`));
  });
  out.push(choice(T, 'should-of', 'Qual frase está correta?', 'You should have told me.',
    ['You should of told me.', 'You should had told me.', 'You should have tell me.'],
    '"Should have" + particípio. "Should of" é um erro de escrita comum porque "should\'ve" soa como "should of".'));
  return out.filter(notNull);
}
