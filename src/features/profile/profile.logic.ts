import { parseStateJson } from '../../store/storage';
import type { AppState } from '../../store/types';
import { validateName } from '../onboarding/onboarding.logic';

export type Result = { ok: true; state: AppState } | { ok: false; error: string };

/** US-02.AC-2/AC-3: mesmo padrão do primeiro acesso (1–30 caracteres, capitalizado). */
export function renameProfile(state: AppState, input: string): Result {
  const r = validateName(input);
  if (!r.ok) return r;
  if (!state.profile) return { ok: false, error: 'Perfil não encontrado.' };
  return { ok: true, state: { ...state, profile: { ...state.profile, name: r.value } } };
}

/** NFR-SEC-05: limite de tamanho do arquivo importado. */
export const MAX_BACKUP_BYTES = 1_000_000;

export const exportBackup = (state: AppState) => JSON.stringify(state, null, 2);
export const backupFileName = (today: string) => `speakmind-progresso-${today}.json`;

/** US-02.AC-7/AC-8: valida o arquivo importado com as mesmas regras do localStorage. */
export function parseBackup(text: string): Result {
  if (text.length > MAX_BACKUP_BYTES) return { ok: false, error: 'Arquivo grande demais para ser um backup do SpeakMind.' };
  const state = parseStateJson(text);
  if (!state || !state.profile) return { ok: false, error: 'Este arquivo não é um backup válido do SpeakMind.' };
  return { ok: true, state };
}
