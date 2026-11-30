import type { Level } from '../../data/levels';
import { unlockTrophy } from '../../store/trophies';
import type { AppState } from '../../store/types';

export const NAME_MAX = 30;
export type NameResult = { ok: true; value: string } | { ok: false; error: string };

/** Primeira letra de cada palavra em maiúscula; o resto fica como foi digitado. Espaços extras são removidos. */
export const capitalizeName = (input: string) =>
  input
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toLocaleUpperCase('pt-BR') + w.slice(1))
    .join(' ');

export function validateName(input: string): NameResult {
  const value = capitalizeName(input);
  if (value.length === 0) return { ok: false, error: 'Digite seu nome.' };
  if (value.length > NAME_MAX) return { ok: false, error: `Use no máximo ${NAME_MAX} caracteres.` };
  return { ok: true, value };
}

/** US-01.AC-1: começar do zero absoluto (A1), sem nivelamento. */
export function startFromZero(state: AppState, name: string, today: string): AppState {
  return { ...state, profile: { name, level: 'A1', placementDone: false, createdAt: today } };
}

/** US-01.AC-4: nivelamento concluído define o nível e dá o troféu "Primeiros Passos". */
export function finishPlacement(state: AppState, name: string, level: Level, today: string): AppState {
  const createdAt = state.profile?.createdAt ?? today;
  const next = { ...state, profile: { name, level, placementDone: true, createdAt } };
  return unlockTrophy(next, 'first-steps', today);
}
