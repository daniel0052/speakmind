import { expect, expectAccessible, expectNoHorizontalScroll, savedState, seedState, STORAGE_KEY, test } from './fixtures';

test.describe('US-01 Início', () => {
  test('US-01.AC-1 primeiro acesso: nome + começar do zero → A1', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await page.goto('./');
    await expect(page.getByText('Bem-vindo ao SpeakMind.')).toBeVisible();
    await expectAccessible(page);

    // nome vazio é rejeitado
    await page.getByRole('button', { name: 'Começar', exact: true }).click();
    await expect(page.getByText('Digite seu nome.')).toBeVisible();

    await page.getByLabel('Seu nome').fill('  ana  ');
    await page.getByRole('button', { name: /Começar do zero/ }).click();
    await page.getByRole('button', { name: 'Começar', exact: true }).click();

    await expect(page.getByTestId('level')).toHaveText('A1');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Olá, Ana!');
    await expect(page.getByTestId('welcome')).toContainText('Seu nível atual é A1.');

    const saved = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), STORAGE_KEY);
    expect(saved.profile).toMatchObject({ name: 'Ana', level: 'A1', placementDone: false });
  });

  test('US-01.AC-1 escolher nivelamento sem questões → aviso de conteúdo pendente e opção de A1', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await page.goto('./');
    await page.getByLabel('Seu nome').fill('Ana');
    await page.getByRole('button', { name: 'Começar', exact: true }).click(); // nivelamento é o padrão
    await expect(page.getByText('Conteúdo pendente')).toBeVisible();
    await expect(page.getByText('C-PLACE-1')).toBeVisible();
    await page.getByRole('button', { name: 'Começar do A1' }).click();
    await expect(page.getByTestId('level')).toHaveText('A1');
  });

  test('US-01.AC-2 progresso salvo: nível, pontuação e Continuar', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState());
    await page.goto('./');
    await expect(page.getByTestId('level')).toHaveText('B1');
    await expect(page.getByTestId('score')).toContainText('1.240');
    const cont = page.getByRole('link', { name: 'Continuar' });
    await expect(cont).toHaveAttribute('href', '#/exercicios/b1-present-perfect');
    await expectAccessible(page);

    // persiste após recarregar
    await page.reload();
    await expect(page.getByTestId('level')).toHaveText('B1');
  });

  test('US-01.AC-3 sem rolagem horizontal e alvos ≥ 44px', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState());
    await page.goto('./');
    await expectNoHorizontalScroll(page);
    for (const el of await page.locator('main a.btn, main button, header button:visible').all()) {
      const box = await el.boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
  });

  test('navegação: telas futuras mostram "em construção"', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState());
    await page.goto('./#/prova');
    await expect(page.getByText('Em construção: esta tela chega com a história US-05.')).toBeVisible();
  });

  test('US-02.AC-4 (fundação) dados corrompidos → tela de recuperação', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await page.addInitScript((k) => {
      if (!sessionStorage.getItem('seeded')) {
        localStorage.setItem(k, '{oops');
        sessionStorage.setItem('seeded', '1');
      }
    }, STORAGE_KEY);
    await page.goto('./');
    await expect(page.getByText('Não foi possível ler seu progresso')).toBeVisible();
    page.once('dialog', (d) => d.accept());
    await page.getByRole('button', { name: 'Reiniciar progresso' }).click();
    await expect(page.getByLabel('Seu nome')).toBeVisible();
  });
});
