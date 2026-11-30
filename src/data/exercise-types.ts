type Base = { id: string; topicId: string; prompt: string; explanation: string };
/** Múltipla escolha: `- id | tópico | enunciado | A / B / C / D | letra | explicação` */
export type ChoiceExercise = Base & { kind: 'choice'; options: string[]; answer: number };
/**
 * Digitado (US-04.AC-3): `- id | tópico | enunciado | = resposta / forma equivalente | explicação`.
 * `strict`: o apóstrofo conta (exercícios de contração); no content.md use `=!`.
 */
export type TypedExercise = Base & { kind: 'typed'; answers: string[]; strict?: boolean };
export type Exercise = ChoiceExercise | TypedExercise;
