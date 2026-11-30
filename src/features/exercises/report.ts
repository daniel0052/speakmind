// Reportar problema: o aluno copia um prompt pronto para o Claude corrigir o exercício na origem.
import { EXERCISES, type Exercise } from '../../data/exercises';
import { TOPICS } from '../../data/topics';
import type { AppState, Reported } from '../../store/types';

const LETTERS = 'ABCD';
const GENERATOR_FILE: Record<string, string> = {
  'a1-to-be': 'a1.ts', 'a1-present-simple': 'a1.ts', 'a1-contractions': 'contractions.ts',
  'a2-past-simple': 'a2.ts', 'a2-comparatives': 'a2.ts',
  'b1-present-perfect': 'b1.ts', 'b1-conditionals': 'b1.ts', 'b1-contractions': 'contractions.ts',
  'b2-passive': 'b2.ts', 'b2-reported-speech': 'b2.ts',
  'c1-inversion': 'c1.ts', 'c1-mixed-conditionals': 'c1.ts', 'c2-subjunctive': 'c2.ts',
};

export const isGenerated = (e: Exercise) => e.id.includes('.g.');

/** Onde corrigir: linha do content.md (ADR 0007) ou gerador (ADR 0008). */
export function exerciseSource(e: Exercise): string {
  return isGenerated(e)
    ? `src/data/drills/${GENERATOR_FILE[e.topicId] ?? '?'} (gerador do tópico ${e.topicId})`
    : `docs/content.md (bloco EXERCISES, linha que começa com "- ${e.id} |")`;
}

const correctText = (e: Exercise) =>
  e.kind === 'choice' ? `${LETTERS[e.answer]}) ${e.options[e.answer]}` : e.answers.join(' / ');

/** Bloco com tudo sobre o exercício. */
function describe(e: Exercise, attempt?: { answer: string; verdict?: 'certo' | 'errado' }): string {
  const topic = TOPICS.find((t) => t.id === e.topicId);
  const lines = [
    `Exercício: ${e.id}`,
    `Tópico: ${topic ? `${topic.title} (${topic.level})` : e.topicId}`,
    `Origem: ${exerciseSource(e)}`,
    `Tipo: ${e.kind === 'choice' ? 'múltipla escolha' : `digitado${e.strict ? ' (apóstrofo obrigatório)' : ''}`}`,
    `Enunciado: ${e.prompt}`,
    ...(e.kind === 'choice' ? [`Opções: ${e.options.map((o, i) => `${LETTERS[i]}) ${o}`).join(' | ')}`] : [`Respostas aceitas: ${e.answers.join(' / ')}`]),
    `Resposta que o app considera certa: ${correctText(e)}`,
    `Explicação mostrada: ${e.explanation}`,
  ];
  if (attempt?.answer) lines.push(`Minha resposta: ${attempt.answer}${attempt.verdict ? ` (o app disse: ${attempt.verdict})` : ''}`);
  return lines.join('\n');
}

const INSTRUCTIONS =
  'Verifique se o enunciado, as opções/respostas aceitas, a resposta certa e a explicação estão corretos e naturais em inglês. ' +
  'Se houver erro (ou outra resposta também correta que o app recusa), corrija na origem — no gerador, se o erro vier dele, ' +
  'para corrigir todos os exercícios parecidos — e rode os testes. Explique o que estava errado.';

export function buildReportPrompt(e: Exercise, attempt?: { answer: string; verdict?: 'certo' | 'errado' }): string {
  return `[SpeakMind] Problema em exercício\n\n${describe(e, attempt)}\n\nMeu comentário: \n\n${INSTRUCTIONS}`;
}

export function buildReportsPrompt(reported: readonly Reported[]): string {
  const blocks = reported.map((r, i) => {
    const e = EXERCISES.find((x) => x.id === r.exerciseId);
    const body = e ? describe(e, r.userAnswer ? { answer: r.userAnswer } : undefined) : `Exercício: ${r.exerciseId} (não existe mais no app)`;
    return `--- ${i + 1} (reportado em ${r.reportedAt}) ---\n${body}`;
  });
  return `[SpeakMind] ${reported.length} exercícios reportados\n\n${blocks.join('\n\n')}\n\nMeu comentário: \n\n${INSTRUCTIONS}`;
}

export function reportExercise(state: AppState, exerciseId: string, today: string, userAnswer?: string): AppState {
  if (state.reported.some((r) => r.exerciseId === exerciseId)) return state;
  const item = { exerciseId, reportedAt: today, ...(userAnswer ? { userAnswer: userAnswer.slice(0, 500) } : {}) };
  return { ...state, reported: [...state.reported, item] };
}

export const unreportExercise = (state: AppState, exerciseId: string): AppState => ({
  ...state,
  reported: state.reported.filter((r) => r.exerciseId !== exerciseId),
});

/** Exercícios reportados ficam fora do sorteio até serem removidos da lista. */
export function activePool(pool: readonly Exercise[], state: AppState): Exercise[] {
  const out = new Set(state.reported.map((r) => r.exerciseId));
  return pool.filter((e) => !out.has(e.id));
}

/** Copia para a área de transferência; devolve false se o navegador não permitir. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
