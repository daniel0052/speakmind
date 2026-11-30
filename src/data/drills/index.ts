// ADR 0008: exercícios gerados por regras a partir do vocabulário em ./vocab.ts.
import type { Exercise } from '../exercise-types';
import { toBe, presentSimple } from './a1';
import { pastSimple, comparatives } from './a2';
import { presentPerfect, conditionals } from './b1';
import { passive, reportedSpeech } from './b2';
import { inversion, mixedConditionals } from './c1';
import { subjunctive } from './c2';
import { contractionsBasic, contractionsAdvanced } from './contractions';

export const DRILLS: readonly Exercise[] = [
  ...toBe(),
  ...presentSimple(),
  ...contractionsBasic(),
  ...pastSimple(),
  ...comparatives(),
  ...presentPerfect(),
  ...conditionals(),
  ...contractionsAdvanced(),
  ...passive(),
  ...reportedSpeech(),
  ...inversion(),
  ...mixedConditionals(),
  ...subjunctive(),
];
