import { useEffect, useState } from 'preact/hooks';
import { createEmptyState, loadState, saveState, type LoadResult } from './storage';
import { evaluateTrophies } from './trophies';
import type { AppState } from './types';

export const today = () => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

const storage = typeof localStorage !== 'undefined' ? localStorage : undefined;
const initial: LoadResult = storage ? loadState(storage) : { status: 'empty' };

// Troféus também são avaliados ao abrir o app (US-02.AC-5).
let current: AppState = initial.status === 'ok' ? evaluateTrophies(initial.state, today()) : createEmptyState();
if (storage && initial.status === 'ok' && current !== initial.state) saveState(storage, current); // guarda a data do troféu
let corrupt = initial.status === 'corrupt';
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export const getState = () => current;
export const isCorrupt = () => corrupt;

/** Toda mudança passa por aqui: avalia troféus (US-02.AC-5) e salva. */
export function setState(next: AppState) {
  current = evaluateTrophies(next, today());
  if (storage) saveState(storage, next);
  emit();
}

/** US-02.AC-4: reinicia o progresso quando o armazenamento está corrompido. */
export function resetProgress() {
  corrupt = false;
  setState(createEmptyState());
}

export function useAppState(): AppState {
  const [, force] = useState(0);
  useEffect(() => {
    const l = () => force((n) => n + 1);
    listeners.add(l);
    return () => listeners.delete(l);
  }, []);
  return current;
}
