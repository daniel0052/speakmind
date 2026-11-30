// Vocabulário dos geradores de exercícios (ADR 0008). Formas verbais conferidas à mão.

export type Person = '1s' | '2' | '3s' | '1p' | '3p';
export type Subject = { s: string; m: string; p: Person; pron: boolean };

/** s = início de frase, m = meio de frase. */
export const SUBJECTS: Subject[] = [
  { s: 'I', m: 'I', p: '1s', pron: true },
  { s: 'You', m: 'you', p: '2', pron: true },
  { s: 'He', m: 'he', p: '3s', pron: true },
  { s: 'She', m: 'she', p: '3s', pron: true },
  { s: 'We', m: 'we', p: '1p', pron: true },
  { s: 'They', m: 'they', p: '3p', pron: true },
  { s: 'My brother', m: 'my brother', p: '3s', pron: false },
  { s: 'Maria', m: 'Maria', p: '3s', pron: false },
  { s: 'The teacher', m: 'the teacher', p: '3s', pron: false },
  { s: 'My parents', m: 'my parents', p: '3p', pron: false },
  { s: 'Our neighbors', m: 'our neighbors', p: '3p', pron: false },
  { s: 'The children', m: 'the children', p: '3p', pron: false },
];

export const is3s = (x: Subject) => x.p === '3s';
export const beForm = (x: Subject) => (x.p === '1s' ? 'am' : x.p === '3s' ? 'is' : 'are');
export const haveForm = (x: Subject) => (is3s(x) ? 'has' : 'have');
export const doForm = (x: Subject) => (is3s(x) ? 'does' : 'do');
/** Contração do pronome com o auxiliar (só pronomes): I've, she's... */
export function pronContraction(x: Subject, aux: 'have' | 'has' | 'will' | 'would' | 'had' | 'am' | 'is' | 'are'): string | null {
  if (!x.pron) return null;
  const c: Record<string, string> = { have: "'ve", has: "'s", will: "'ll", would: "'d", had: "'d", am: "'m", is: "'s", are: "'re" };
  return c[aux] ?? null;
}

export type Verb = { base: string; s: string; past: string[]; pp: string[] };

// base 3ªpessoa passado particípio (alternativas separadas por vírgula)
const RAW = `
finish finishes finished finished
visit visits visited visited
see sees saw seen
eat eats ate eaten
read reads read read
write writes wrote written
buy buys bought bought
meet meets met met
try tries tried tried
call calls called called
clean cleans cleaned cleaned
pay pays paid paid
send sends sent sent
book books booked booked
take takes took taken
find finds found found
break breaks broke broken
drive drives drove driven
ride rides rode ridden
climb climbs climbed climbed
cook cooks cooked cooked
sing sings sang sung
learn learns learned,learnt learned,learnt
forget forgets forgot forgotten
choose chooses chose chosen
give gives gave given
make makes made made
build builds built built
grow grows grew grown
sell sells sold sold
start starts started started
watch watches watched watched
answer answers answered answered
open opens opened opened
check checks checked checked
fix fixes fixed fixed
plan plans planned planned
study studies studied studied
speak speaks spoke spoken
fly flies flew flown
win wins won won
lose loses lost lost
bring brings brought brought
teach teaches taught taught
draw draws drew drawn
wear wears wore worn
throw throws threw thrown
catch catches caught caught
hear hears heard heard
leave leaves left left
go goes went gone
do does did done
have has had had
sign signs signed signed
work works worked worked
play plays played played
live lives lived lived
like likes liked liked
drink drinks drank drunk
run runs ran run
swim swims swam swum
get gets got got,gotten
travel travels traveled,travelled traveled,travelled
wash washes washed washed
miss misses missed missed
carry carries carried carried
enjoy enjoys enjoyed enjoyed
wake wakes woke woken
sleep sleeps slept slept
feel feels felt felt
listen listens listened listened
paint paints painted painted
repair repairs repaired repaired
cancel cancels canceled,cancelled canceled,cancelled
announce announces announced announced
deliver delivers delivered delivered
treat treats treated treated
update updates updated updated
release releases released released
record records recorded recorded
analyze analyzes analyzed analyzed
mark marks marked marked
cut cuts cut cut
change changes changed changed
review reviews reviewed reviewed
print prints printed printed
translate translates translated translated
approve approves approved approved
inform informs informed informed
`;

export const VERBS: Record<string, Verb> = Object.fromEntries(
  RAW.trim()
    .split('\n')
    .map((l) => {
      const [base, s, past, pp] = l.trim().split(/\s+/) as [string, string, string, string];
      return [base, { base, s, past: past.split(','), pp: pp.split(',') }];
    }),
);

export function verb(base: string): Verb {
  const v = VERBS[base];
  if (!v) throw new Error(`verbo sem formas: ${base}`);
  return v;
}

/** Ações com objeto, usadas em vários tópicos (Present Perfect, reported speech, inversão...). */
export const PHRASES: [string, string][] = `
finish|the report
visit|Paris
see|that film
eat|sushi
read|this book
write|the email
buy|a new car
meet|the new manager
try|Indian food
call|the bank
clean|the kitchen
pay|the bill
send|the invoice
book|the tickets
take|the exam
find|the keys
break|the record
drive|a truck
ride|a horse
climb|a mountain
cook|lasagna
sing|karaoke
learn|Python
forget|the password
choose|a name for the project
give|a presentation
make|a decision
build|a website
grow|tomatoes
sell|the house
start|the project
watch|the final
open|the package
check|the results
fix|the bug
plan|the trip
study|Japanese
speak|to the director
fly|a drone
win|a prize
lose|the receipt
bring|the documents
teach|a class
draw|a map
wear|a suit
throw|a party
catch|a fish
hear|the news
`
  .trim()
  .split('\n')
  .map((l) => l.split('|') as [string, string]);

/** Hábitos para o Present Simple / Past Simple: verbo | complemento | marcador de hábito. */
export const HABITS: [string, string, string][] = `
play|tennis|on weekends
work|from home|on Fridays
watch|the news|every night
go|to the gym|every morning
study|English|after work
drink|coffee|every morning
cook|dinner|every day
read|the newspaper|on Sundays
wash|the car|on Saturdays
teach|math|at a local school
fly|to Recife|every month
carry|a laptop|to work
miss|the bus|on Mondays
do|the dishes|after dinner
have|lunch|at noon
listen|to podcasts|in the car
sleep|eight hours|every night
run|five kilometers|every Sunday
swim|in the sea|in the summer
wake|up|at six
catch|the train|at 7 a.m.
try|new recipes|on weekends
finish|work|at five
travel|abroad|every year
get|up|early
call|my grandmother|every week
clean|the house|on Saturdays
paint|pictures|in the evening
`
  .trim()
  .split('\n')
  .map((l) => l.split('|') as [string, string, string]);

export const PAST_MARKERS = ['yesterday', 'last week', 'two days ago', 'last night', 'in 2020', 'last month', 'on Monday'];
