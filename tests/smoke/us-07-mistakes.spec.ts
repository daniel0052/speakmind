import { expect, expectAccessible, expectNoHorizontalScroll, savedState, seedState, STORAGE_KEY, test } from './fixtures';

type Page = import('@playwright/test').Page;
const read = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), STORAGE_KEY);
const mistake = (itemId: string, createdAt = '2026-11-29', consecutiveCorrect = 0) => ({ itemId, source: 'exercise', createdAt, consecutiveCorrect });

test.describe('US-07 O que eu errei', () => {
  test('US-07.AC-1 lista itens com resposta certa, origem e progresso', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState({ mistakes: [mistake('b1-present-perfect-01', '2026-11-28'), mistake('a1-to-be-12', '2026-11-30', 1)] }));
    await page.goto('./#/erros');
    const items = page.getByTestId('mistake-item');
    await expect(items).toHaveCount(2);
    await expect(items.first()).toContainText('They ___ my friends.');
    await expect(items.first()).toContainText('Resposta certa: are');
    await expect(items.first()).toContainText('Exercício');
    await expect(items.first()).toContainText('errado em 30/11/2026');
    await expect(items.first().getByTestId('mistake-progress')).toHaveText('Acertos seguidos: 1/2');
    await expect(items.nth(1)).toContainText('Resposta certa: B) have lived');
    await items.nth(1).getByText('Ver explicação').click();
    await expect(items.nth(1)).toContainText('Utiliza-se o Present Perfect');
    await expectAccessible(page);
    await expectNoHorizontalScroll(page);
  });

  test('US-07.AC-2 sem erros mostra o estado vazio', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState());
    await page.goto('./#/erros');
    await expect(page.getByTestId('mistakes-empty')).toHaveText(/^Nenhum erro pendente!/);
    await expect(page.getByRole('link', { name: /Praticar meus erros/ })).toHaveCount(0);
    await expectAccessible(page);
  });

  test('US-07.AC-3 acertar 2 vezes seguidas na prática domina o item e tira da lista', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState({ mistakes: [mistake('a1-to-be-12')] }));
    await page.goto('./#/erros');
    await page.getByRole('link', { name: 'Praticar meus erros (1)' }).click();

    // 1ª prática: acerta → 1/2
    await page.getByLabel('Digite sua resposta').fill('are');
    await page.getByRole('button', { name: 'Verificar' }).click();
    await expect(page.getByText('Correto! +15 pts')).toBeVisible();
    await expect(page.getByTestId('mastered')).toHaveCount(0);
    await page.getByRole('button', { name: 'Concluir' }).click();
    await expect(page.getByTestId('mastered-count')).toContainText('Nenhum item dominado');
    expect((await read(page)).mistakes[0].consecutiveCorrect).toBe(1);

    // 2ª prática: acerta → dominado
    await page.getByRole('button', { name: 'Nova sessão' }).click();
    await page.getByLabel('Digite sua resposta').fill('are');
    await page.getByRole('button', { name: 'Verificar' }).click();
    await expect(page.getByTestId('mastered')).toHaveText('Dominado! Este item saiu de "O que eu errei".');
    await page.getByRole('button', { name: 'Concluir' }).click();
    await expect(page.getByTestId('mastered-count')).toHaveText('1 item dominado saiu de "O que eu errei".');

    const s = await read(page);
    expect(s.mistakes).toEqual([]);
    expect(s.stats.mistakesMastered).toBe(1);

    await page.getByRole('link', { name: 'Ver "O que eu errei"' }).click();
    await expect(page.getByTestId('mistakes-empty')).toBeVisible();
    await expect(page.getByTestId('mastered-total')).toHaveText('Itens já dominados: 1');
  });

  test('US-07.AC-3 errar na prática zera a sequência', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState({ mistakes: [mistake('a1-to-be-12', '2026-11-29', 1)] }));
    await page.goto('./#/erros/praticar');
    await page.getByLabel('Digite sua resposta').fill('is');
    await page.getByRole('button', { name: 'Verificar' }).click();
    await expect(page.getByText('Resposta errada · −5 pts')).toBeVisible();
    const s = await read(page);
    expect(s.mistakes).toEqual([expect.objectContaining({ itemId: 'a1-to-be-12', consecutiveCorrect: 0 })]);
  });

  test('erro feito num exercício aparece em Erros', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState());
    await page.goto('./#/exercicios/b1-present-perfect/b1-present-perfect-01');
    await page.getByRole('button', { name: 'A) lived' }).click();
    await page.getByRole('button', { name: 'Verificar' }).click();
    await page.goto('./#/erros');
    await expect(page.getByTestId('mistake-item')).toHaveCount(1);
    await expect(page.getByTestId('mistake-item')).toContainText('in London for three years');
  });
});
