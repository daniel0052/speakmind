import { describe, expect, it } from 'vitest';
import { nextTopic, welcomeMessage, welcomeParts, levelProgress } from '../../src/features/home/home.logic';
import { TOPICS } from '../../src/data/topics';

describe('US-01.AC-2 Início', () => {
  it('mensagem de boas-vindas de content.md com nome e nível', () => {
    expect(welcomeMessage('Ana', 'B1')).toBe(
      'Olá, Ana! Seu nível atual é B1. Continue sua trilha técnica para dominar a estrutura do idioma antes da imersão real.',
    );
  });

  it('saudação vira título e o resto do texto vira corpo', () => {
    expect(welcomeParts('Ana', 'A1')).toEqual([
      'Olá, Ana!',
      'Seu nível atual é A1. Continue sua trilha técnica para dominar a estrutura do idioma antes da imersão real.',
    ]);
  });

  it('próximo tópico = primeiro não concluído do nível atual', () => {
    const a1 = TOPICS.filter((t) => t.level === 'A1');
    expect(nextTopic('A1', {})?.id).toBe(a1[0]!.id);
    expect(nextTopic('A1', { [a1[0]!.id]: { completed: true } })?.id).toBe(a1[1]!.id);
  });

  it('todos concluídos → nenhum tópico (vai para a prova)', () => {
    const done = Object.fromEntries(TOPICS.filter((t) => t.level === 'A1').map((t) => [t.id, { completed: true }]));
    expect(nextTopic('A1', done)).toBeUndefined();
  });

  it('progresso do nível em %', () => {
    const a1 = TOPICS.filter((t) => t.level === 'A1');
    expect(levelProgress('A1', {})).toBe(0);
    expect(levelProgress('A1', { [a1[0]!.id]: { completed: true } })).toBe(Math.round(100 / a1.length));
  });
});
