import { describe, expect, it } from 'vitest';
import { checkTypedAnswer, normalizeAnswer } from '../../src/features/exercises/typed-answer';
import { parseExercises } from '../../src/data/exercises';

describe('US-04.AC-3 correção tolerante de resposta digitada', () => {
  it('ignora maiúsculas, acentos, espaços extras e pontuação final', () => {
    expect(normalizeAnswer('  Doesn’t   Like. ')).toBe('doesnt like');
    expect(normalizeAnswer('CAFÉ!')).toBe('cafe');
    expect(normalizeAnswer('"went"')).toBe('went');
  });

  it('resposta exata → correto e exato', () => {
    expect(checkTypedAnswer('goes', ['goes'])).toEqual({ correct: true, exact: true, expected: 'goes' });
  });

  it('só diferença de maiúscula/acento/espaço/apóstrofo → correto, mas não exato', () => {
    expect(checkTypedAnswer(' Goes ', ['goes'])).toEqual({ correct: true, exact: false, expected: 'goes' });
    expect(checkTypedAnswer('ISNT', ["isn't"])).toEqual({ correct: true, exact: false, expected: "isn't" });
    expect(checkTypedAnswer('Dont like', ["don't like"])).toEqual({ correct: true, exact: false, expected: "don't like" });
    expect(checkTypedAnswer('isn’t', ["isn't"])).toEqual({ correct: true, exact: false, expected: "isn't" });
  });

  it('aceita qualquer forma equivalente cadastrada e devolve a que casou', () => {
    expect(checkTypedAnswer('is not', ["isn't", 'is not'])).toEqual({ correct: true, exact: true, expected: 'is not' });
  });

  it('resposta errada ou vazia → errado, mostra a primeira forma', () => {
    expect(checkTypedAnswer('go', ['goes', 'does go'])).toEqual({ correct: false, exact: false, expected: 'goes' });
    expect(checkTypedAnswer('   ', ['goes']).correct).toBe(false);
  });
});

describe('formato de exercício digitado no content.md (ADR 0007)', () => {
  it('linha com "= resposta / alternativa" vira exercício digitado', () => {
    const md = "<!-- EXERCISES:START -->\n- t | a1-to-be | p | = isn't / is not | e\n<!-- EXERCISES:END -->";
    expect(parseExercises(md)).toEqual([
      { kind: 'typed', id: 't', topicId: 'a1-to-be', prompt: 'p', answers: ["isn't", 'is not'], explanation: 'e' },
    ]);
  });
  it('digitado sem resposta quebra a leitura', () => {
    const md = '<!-- EXERCISES:START -->\n- t | a1-to-be | p | = | e\n<!-- EXERCISES:END -->';
    expect(() => parseExercises(md)).toThrow(/mal formatado/);
  });
});
