import { expect, expectAccessible, savedState, seedState, STORAGE_KEY, test } from './fixtures';

const read = (page: import('@playwright/test').Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), STORAGE_KEY);
const clipboard = (page: import('@playwright/test').Page) => page.evaluate(() => navigator.clipboard.readText());

test.describe('Reportar problema', () => {
  test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

  test('reportar depois de responder copia o prompt completo e tira o exercício do sorteio', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState());
    await page.goto('./#/exercicios/a1-contractions/a1-contractions.g.contract.i-am');
    await expect(page.getByText('Aqui o apóstrofo conta!')).toBeVisible();
    await page.getByLabel('Digite sua resposta').fill('Im');
    await page.getByRole('button', { name: 'Verificar' }).click();
    await page.getByRole('button', { name: /Reportar problema/ }).click();
    await expect(page.getByText('Prompt copiado!')).toBeVisible();
    await expectAccessible(page);

    const text = await clipboard(page);
    expect(text).toContain('[SpeakMind] Problema em exercício');
    expect(text).toContain('Exercício: a1-contractions.g.contract.i-am');
    expect(text).toContain('Origem: src/data/drills/contractions.ts');
    expect(text).toContain("Respostas aceitas: I'm");
    expect(text).toContain('Minha resposta: Im (o app disse: errado)');

    const s = await read(page);
    expect(s.schemaVersion).toBe(2); // migrado do v1 da semente
    expect(s.reported).toEqual([{ exerciseId: 'a1-contractions.g.contract.i-am', reportedAt: expect.any(String), userAnswer: 'Im' }]);
  });

  test('Perfil lista os reportados, copia todos e remove', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, {
      ...savedState(),
      schemaVersion: 2,
      reported: [
        { exerciseId: 'b1-present-perfect-01', reportedAt: '2026-11-30', userAnswer: 'A) lived' },
        { exerciseId: 'a1-to-be-12', reportedAt: '2026-11-30' },
      ],
    });
    await page.goto('./#/perfil');
    await expect(page.getByTestId('reported-item')).toHaveCount(2);
    await page.getByRole('button', { name: 'Copiar todos' }).click();
    await expect(page.getByText('Prompt com todos os reportados copiado!')).toBeVisible();
    const text = await clipboard(page);
    expect(text).toContain('2 exercícios reportados');
    expect(text).toContain('b1-present-perfect-01');
    expect(text).toContain('a1-to-be-12');
    await expectAccessible(page);

    await page.getByRole('button', { name: 'Remover (já corrigido)' }).first().click();
    await expect(page.getByTestId('reported-item')).toHaveCount(1);
    expect((await read(page)).reported.map((r: { exerciseId: string }) => r.exerciseId)).toEqual(['a1-to-be-12']);

    await page.getByRole('link', { name: 'Testar de novo' }).click();
    await expect(page.getByText('They ___ my friends.')).toBeVisible();
  });

  test('sem permissão de área de transferência mostra o texto para copiar à mão', async ({ browser }) => {
    const context = await browser.newContext({ permissions: [] });
    const page = await context.newPage();
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('blocked')) } });
    });
    await seedState(page, savedState());
    await page.goto('./#/exercicios/a1-to-be/a1-to-be-12');
    await page.getByRole('button', { name: /Reportar problema/ }).click();
    const box = page.getByLabel(/Selecione e copie o texto/);
    await expect(box).toBeVisible();
    await expect(box).toHaveValue(/Exercício: a1-to-be-12/);
    await context.close();
  });
});
