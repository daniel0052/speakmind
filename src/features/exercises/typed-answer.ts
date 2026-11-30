// US-04.AC-3: correção tolerante para respostas digitadas.

const DIACRITICS = /[̀-ͯ]/g;
const APOSTROPHES = /['’‘`´]/g;

/**
 * Minúsculas, sem acentos, espaços colapsados, sem aspas/pontuação nas pontas.
 * Apóstrofos são removidos (dont = don't), exceto em exercícios `strict` (contrações), onde só são unificados.
 */
export function normalizeAnswer(input: string, keepApostrophes = false): string {
  return input
    .normalize('NFD')
    .replace(DIACRITICS, '')
    .replace(APOSTROPHES, keepApostrophes ? "'" : '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^["“”]+|["“”.!?,;:]+$/g, '')
    .trim();
}

export type TypedResult = { correct: boolean; exact: boolean; expected: string };

/** Compara com todas as formas aceitas; `exact` = digitou exatamente como cadastrado (fora espaços nas pontas). */
export function checkTypedAnswer(input: string, answers: readonly string[], strict = false): TypedResult {
  const typed = normalizeAnswer(input, strict);
  const match = typed ? answers.find((a) => normalizeAnswer(a, strict) === typed) : undefined;
  if (!match) return { correct: false, exact: false, expected: answers[0] ?? '' };
  return { correct: true, exact: input.trim() === match, expected: match };
}
