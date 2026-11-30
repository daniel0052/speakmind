// ADR 0003: uma função por versão. v1 é a primeira; ao criar v2, acrescente `1: (s) => ({...s, schemaVersion: 2, ...})`.
type Migration = (s: Record<string, unknown>) => Record<string, unknown>;
const MIGRATIONS: Record<number, Migration> = {};
export const CURRENT_VERSION = 1;

/** Leva o objeto até a versão atual; devolve null se a versão é desconhecida. */
export function migrate(raw: unknown): unknown {
  if (typeof raw !== 'object' || raw === null) return null;
  let s = raw as Record<string, unknown>;
  let v = s.schemaVersion;
  while (typeof v === 'number' && v < CURRENT_VERSION) {
    const m = MIGRATIONS[v];
    if (!m) return null;
    s = m(s);
    v = s.schemaVersion;
  }
  return v === CURRENT_VERSION ? s : null;
}
