// NFR-SEC-05: tudo que vem do localStorage (ou de arquivo importado) é não confiável.
import { isLevel } from '../data/levels';
import { MISTAKE_SOURCES, type AppState } from './types';

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const isCount = (v: unknown) => Number.isInteger(v) && (v as number) >= 0;
const isDate = (v: unknown) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}/.test(v);

function isProfile(v: unknown): boolean {
  if (v === null) return true;
  if (!isObj(v)) return false;
  return (
    typeof v.name === 'string' &&
    v.name.trim().length >= 1 &&
    v.name.length <= 30 &&
    isLevel(v.level) &&
    typeof v.placementDone === 'boolean' &&
    isDate(v.createdAt)
  );
}

function isStats(v: unknown): boolean {
  if (!isObj(v)) return false;
  return (
    ['score', 'correct', 'wrong', 'streakDays', 'mistakesMastered', 'perfectStreak'].every((k) => isCount(v[k])) &&
    (v.lastStudyDate === null || isDate(v.lastStudyDate))
  );
}

const isMistake = (v: unknown) =>
  isObj(v) &&
  typeof v.itemId === 'string' &&
  (MISTAKE_SOURCES as readonly unknown[]).includes(v.source) &&
  isDate(v.createdAt) &&
  isCount(v.consecutiveCorrect);

const isReported = (v: unknown) =>
  isObj(v) &&
  typeof v.exerciseId === 'string' &&
  isDate(v.reportedAt) &&
  (v.userAnswer === undefined || (typeof v.userAnswer === 'string' && v.userAnswer.length <= 500));

export function isAppState(v: unknown): v is AppState {
  if (!isObj(v) || v.schemaVersion !== 2) return false;
  if (!isProfile(v.profile) || !isStats(v.stats)) return false;
  if (!isObj(v.topicProgress) || !Object.values(v.topicProgress).every((p) => isObj(p) && typeof p.completed === 'boolean'))
    return false;
  if (!Array.isArray(v.trophies) || !v.trophies.every((t) => isObj(t) && typeof t.id === 'string' && isDate(t.unlockedAt)))
    return false;
  if (!Array.isArray(v.mistakes) || !v.mistakes.every(isMistake)) return false;
  if (!Array.isArray(v.reported) || !v.reported.every(isReported)) return false;
  return Array.isArray(v.reviewQueue) && Array.isArray(v.examAttempts) && 'activeExam' in v;
}
