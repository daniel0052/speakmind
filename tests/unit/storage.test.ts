import { describe, expect, it } from 'vitest';
import { STORAGE_KEY, loadState, saveState, createEmptyState } from '../../src/store/storage';

function memoryStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    getItem: (k: string) => (k in data ? data[k]! : null),
    setItem: (k: string, v: string) => {
      data[k] = v;
    },
    data,
  };
}

describe('storage (ADR 0003, NFR-05, NFR-SEC-05)', () => {
  it('sem nada salvo → empty', () => {
    expect(loadState(memoryStorage()).status).toBe('empty');
  });

  it('salva e lê de volta o mesmo estado', () => {
    const s = memoryStorage();
    const state = createEmptyState();
    state.profile = { name: 'Ana', level: 'B1', placementDone: true, createdAt: '2026-11-30' };
    state.stats.score = 40;
    saveState(s, state);
    const loaded = loadState(s);
    expect(loaded.status).toBe('ok');
    if (loaded.status === 'ok') expect(loaded.state).toEqual(state);
  });

  it('JSON quebrado → corrupt, sem lançar exceção', () => {
    expect(loadState(memoryStorage({ [STORAGE_KEY]: '{oops' })).status).toBe('corrupt');
  });

  it('formato inválido (nível fora do CEFR, pontuação negativa) → corrupt', () => {
    const bad = createEmptyState() as unknown as Record<string, unknown>;
    bad.profile = { name: 'Ana', level: 'Z9', placementDone: false, createdAt: '2026-11-30' };
    expect(loadState(memoryStorage({ [STORAGE_KEY]: JSON.stringify(bad) })).status).toBe('corrupt');
    const neg = createEmptyState();
    neg.stats.score = -1;
    expect(loadState(memoryStorage({ [STORAGE_KEY]: JSON.stringify(neg) })).status).toBe('corrupt');
  });

  it('versão de esquema futura desconhecida → corrupt', () => {
    const future = { ...createEmptyState(), schemaVersion: 999 };
    expect(loadState(memoryStorage({ [STORAGE_KEY]: JSON.stringify(future) })).status).toBe('corrupt');
  });

  it('storage indisponível (getItem lança) → empty sem quebrar', () => {
    const throwing = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {},
    };
    expect(loadState(throwing).status).toBe('empty');
  });
});
