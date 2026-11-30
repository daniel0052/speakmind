import { expect, expectAccessible, expectNoHorizontalScroll, savedState, seedState, STORAGE_KEY, test } from './fixtures';

type Page = import('@playwright/test').Page;

const read = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), STORAGE_KEY);
const stats = (over: Record<string, number>) => ({ stats: { ...savedState().stats, correct: 0, wrong: 0, ...over } });

/** Responde (1ª opção ou "x") os exercícios de 1 a `n`, deixando o `n` respondido. */
async function answerUntil(page: Page, n: number) {
  for (let i = 1; i <= n; i++) {
    await expect(page.getByText(new RegExp(`Exercício ${i} de \\d+`))).toBeVisible();
    const typed = page.getByLabel('Digite sua resposta');
    if (await typed.isVisible()) await typed.fill('x');
    else await page.getByRole('group', { name: 'Opções' }).getByRole('button').first().click();
    await page.getByRole('button', { name: 'Verificar' }).click();
    if (i < n) await page.getByRole('button', { name: 'Próximo' }).click();
  }
}

test.describe('US-04 Exercícios', () => {
  test('lista de tópicos começa pelo nível do aluno e mostra o tamanho do banco', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState());
    await page.goto('./#/exercicios');
    await expect(page.getByRole('heading', { level: 2 }).first()).toContainText('B1');
    await expect(page.getByRole('link', { name: /Present Perfect vs\. Past Simple.*\d{3} exercícios/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Contrações Básicas.*\d{3} exercícios/ })).toBeVisible();
    await expectAccessible(page);
    await expectNoHorizontalScroll(page);
  });

  test('Continuar do Início abre uma sessão de 20 exercícios', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState());
    await page.goto('./');
    await page.getByRole('link', { name: 'Continuar' }).click();
    await expect(page.getByText(/Present Perfect vs\. Past Simple · Exercício 1 de 20/)).toBeVisible();
  });

  test('US-04.AC-1 acerto dá +15 e mostra a explicação', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState(stats({ score: 100 })));
    await page.goto('./#/exercicios/b1-present-perfect/b1-present-perfect-01');
    await page.getByRole('button', { name: 'B) have lived' }).click();
    await page.getByRole('button', { name: 'Verificar' }).click();
    await expect(page.getByText('Correto! +15 pts')).toBeVisible();
    await expect(page.getByText(/Utiliza-se o Present Perfect/)).toBeVisible();
    await expectAccessible(page);

    await page.getByRole('button', { name: 'Concluir' }).click();
    await expect(page.getByTestId('session-points')).toHaveText('+15');
    const s = await read(page);
    expect(s.stats).toMatchObject({ score: 115, correct: 1 });
    expect(s.mistakes).toEqual([]);
    expect(s.topicProgress['b1-present-perfect']).toBeUndefined(); // um exercício avulso não conclui o tópico
  });

  test('US-04.AC-2 erro tira 5 pts, mostra a resposta certa e vai para Erros', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState(stats({ score: 3 })));
    await page.goto('./#/exercicios/b1-present-perfect/b1-present-perfect-01');
    await page.getByRole('button', { name: 'A) lived' }).click();
    await page.getByRole('button', { name: 'Verificar' }).click();
    await expect(page.getByText('Resposta errada · −5 pts')).toBeVisible();
    await expect(page.getByText('Resposta certa: B) have lived.')).toBeVisible();
    await expectAccessible(page);

    const s = await read(page);
    expect(s.stats).toMatchObject({ score: 0, wrong: 1 });
    expect(s.mistakes).toEqual([expect.objectContaining({ itemId: 'b1-present-perfect-01', source: 'exercise' })]);
  });

  test('US-04.AC-3 digitado: aceita maiúscula/apóstrofo e mostra a forma exata; Enter avança', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState(stats({ score: 0 })));
    await page.goto('./#/exercicios/a1-present-simple/a1-present-simple-13');
    const input = page.getByLabel('Digite sua resposta');
    await expect(input).toBeFocused();
    await input.fill('  DONT like. ');
    await input.press('Enter');
    await expect(page.getByText('Correto! +15 pts')).toBeVisible();
    await expect(page.getByText("Forma exata: don't like")).toBeVisible();
    await expectAccessible(page);
    await input.press('Enter');
    await expect(page.getByRole('heading', { name: 'Exercício concluído' })).toBeVisible();
  });

  test('US-04.AC-3 digitado errado mostra a resposta certa', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState(stats({ score: 0 })));
    await page.goto('./#/exercicios/a1-to-be/a1-to-be-12');
    await page.getByLabel('Digite sua resposta').fill('is');
    await page.getByRole('button', { name: 'Verificar' }).click();
    await expect(page.getByText('Resposta errada · −5 pts')).toBeVisible();
    await expect(page.getByText(/Resposta certa: are\./)).toBeVisible();
    expect((await read(page)).mistakes.map((m: { itemId: string }) => m.itemId)).toEqual(['a1-to-be-12']);
  });

  test('contração: sem apóstrofo não vale', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState(stats({ score: 0 })));
    await page.goto('./#/exercicios/a1-contractions/a1-contractions.g.contract.i-am');
    await page.getByLabel('Digite sua resposta').fill('Im');
    await page.getByRole('button', { name: 'Verificar' }).click();
    await expect(page.getByText(/Resposta certa: I'm\./)).toBeVisible();
  });

  test('Q-17 sessão de 20 conclui o tópico; "Nova sessão" sorteia outra', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState(stats({})));
    await page.goto('./#/exercicios/a1-to-be');
    await answerUntil(page, 20);
    await page.getByRole('button', { name: 'Concluir sessão' }).click();
    await expect(page.getByRole('heading', { name: 'Sessão concluída' })).toBeVisible();
    const correct = Number(await page.getByTestId('session-correct').textContent());
    const wrong = Number(await page.getByTestId('session-wrong').textContent());
    expect(correct + wrong).toBe(20);
    const s = await read(page);
    expect(s.topicProgress['a1-to-be']).toEqual({ completed: true });
    expect(s.mistakes).toHaveLength(wrong);

    await page.getByRole('button', { name: 'Nova sessão' }).click();
    await expect(page.getByText(/Exercício 1 de 20/)).toBeVisible();
  });
});
