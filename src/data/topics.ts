// Fonte: docs/content.md › Trilha CEFR (C-CEFR-1). Amostra; cresce junto com o doc.
import type { Level } from './levels';

export type Topic = { id: string; level: Level; title: string; goal: string };

export const TOPICS: readonly Topic[] = [
  { id: 'a1-to-be', level: 'A1', title: 'Verbo To Be e Pronomes Pessoais', goal: 'Estruturar afirmações, negações e perguntas básicas sobre identidade e estado.' },
  { id: 'a1-present-simple', level: 'A1', title: 'Present Simple e Rotina', goal: 'Descrever hábitos e fatos gerais aplicando corretamente a flexão de 3ª pessoa (-s/-es/-ies).' },
  { id: 'a1-contractions', level: 'A1', title: 'Contrações Básicas', goal: "Contrair e expandir formas como I'm, don't, can't, won't e diferenciar it's/its, you're/your." },
  { id: 'a2-past-simple', level: 'A2', title: 'Past Simple (Regulares e Irregulares)', goal: "Relatar eventos concluídos no passado utilizando auxiliares did/didn't." },
  { id: 'a2-comparatives', level: 'A2', title: 'Comparativos e Superlativos', goal: 'Estabelecer graus de comparação aplicando regras morfológicas de adjetivos curtos e longos.' },
  { id: 'b1-present-perfect', level: 'B1', title: 'Present Perfect vs. Past Simple', goal: 'Diferenciar ações com impacto no presente de ações ancoradas em tempo passado definido.' },
  { id: 'b1-conditionals', level: 'B1', title: 'First e Second Conditionals', goal: 'Expressar hipóteses reais e irreais no presente/futuro com precisão estrutural.' },
  { id: 'b1-contractions', level: 'B1', title: "Contrações Avançadas ('s, 'd e modais)", goal: "Identificar 's = is/has e 'd = had/would pelo contexto e usar should've, could've, needn't." },
  { id: 'b2-passive', level: 'B2', title: 'Passive Voice em Tempos Compostos', goal: 'Focar na ação e no objeto em contextos formais, técnicos e acadêmicos.' },
  { id: 'b2-reported-speech', level: 'B2', title: 'Reported Speech (Discurso Indireto)', goal: 'Transpor falas aplicando o recuo verbal (backshifting) e ajuste de advérbios.' },
  { id: 'c1-inversion', level: 'C1', title: 'Inversion for Emphasis', goal: 'Utilizar advérbios negativos no início da frase (Never, Seldom, Hardly) para ênfase formal.' },
  { id: 'c1-mixed-conditionals', level: 'C1', title: 'Mixed Conditionals', goal: 'Conectar causas passadas a consequências presentes e vice-versa.' },
  { id: 'c2-subjunctive', level: 'C2', title: 'Subjunctive Mood e Estruturas Arcaicas/Formais', goal: 'Dominar construções mandatórias, concessivas e nuances estilísticas nativas.' },
];
