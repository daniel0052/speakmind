import { COPY } from '../../data/copy';
import type { Level } from '../../data/levels';
import { TOPICS, type Topic } from '../../data/topics';
import type { AppState } from '../../store/types';

export const welcomeMessage = (name: string, level: Level) =>
  COPY.welcome.replace('{nome}', name).replace('{nivel}', level);

/** Divide C-HOME-2 em título (saudação) e corpo, sem alterar o texto. */
export function welcomeParts(name: string, level: Level): [string, string] {
  const msg = welcomeMessage(name, level);
  const i = msg.indexOf('! ');
  return i < 0 ? [msg, ''] : [msg.slice(0, i + 1), msg.slice(i + 2)];
}

const topicsOf = (level: Level) => TOPICS.filter((t) => t.level === level);

/** Primeiro tópico não concluído do nível atual; undefined = nível concluído. */
export function nextTopic(level: Level, progress: AppState['topicProgress']): Topic | undefined {
  return topicsOf(level).find((t) => !progress[t.id]?.completed);
}

export function levelProgress(level: Level, progress: AppState['topicProgress']): number {
  const ts = topicsOf(level);
  if (ts.length === 0) return 0;
  return Math.round((ts.filter((t) => progress[t.id]?.completed).length / ts.length) * 100);
}
