// ADR 0003: uma função por versão, levando de N para N+1.
type Migration = (s: Record<string, unknown>) => Record<string, unknown>;
const MIGRATIONS: Record<number, Migration> = {
  // v2: lista de exercícios reportados
  1: (s) => ({ ...s, schemaVersion: 2, reported: [] }),
};
export const CURRENT_VERSION = 2;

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
