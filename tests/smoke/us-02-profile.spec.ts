import { readFileSync } from 'node:fs';
import { expect, expectAccessible, expectNoHorizontalScroll, savedState, seedState, STORAGE_KEY, test } from './fixtures';

const read = (page: import('@playwright/test').Page) =>
  page.evaluate((k) => JSON.parse(localStorage.getItem(k)!), STORAGE_KEY);

test.describe('US-02 Perfil e progresso', () => {
  test('US-02.AC-1 mostra nível, pontuação, acertos, erros e troféus', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState({ trophies: [{ id: 'first-steps', unlockedAt: '2026-11-30' }] }));
    await page.goto('./#/perfil');
    await expect(page.getByTestId('profile-level')).toHaveText('B1');
    await expect(page.getByTestId('profile-score')).toHaveText('1.240');
    await expect(page.getByTestId('profile-correct')).toHaveText('12');
    await expect(page.getByTestId('profile-wrong')).toHaveText('3');
    await expect(page.getByTestId('trophy-first-steps')).toContainText('Conquistado em 30/11/2026');
    await expect(page.getByTestId('trophy-error-hunter')).toContainText('Bloqueado');
    await expectAccessible(page);
    await expectNoHorizontalScroll(page);
  });

  test('US-02.AC-2 nome novo aparece no app e persiste; AC-3 nome vazio é recusado', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState());
    await page.goto('./#/perfil');
    const field = page.getByLabel('Nome', { exact: true });

    await field.fill('   ');
    await page.getByRole('button', { name: 'Salvar nome' }).click();
    await expect(page.getByText('Digite seu nome.')).toBeVisible();
    expect((await read(page)).profile.name).toBe('Ana');

    await field.fill('bruno costa');
    await page.getByRole('button', { name: 'Salvar nome' }).click();
    await expect(page.getByText('Nome atualizado.')).toBeVisible();
    await page.reload();
    await page.goto('./#/home');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Olá, Bruno Costa!');
  });

  test('US-02.AC-5 troféu cumprido aparece no Perfil', async ({ page, consoleErrors }) => {
    void consoleErrors;
    // nível C1 cumpre "Poliglota Técnico"
    await seedState(page, savedState({ profile: { name: 'Ana', level: 'C1', placementDone: true, createdAt: '2026-11-30' } }));
    await page.goto('./#/perfil');
    await expect(page.getByTestId('trophy-technical-polyglot')).toContainText('Conquistado');
  });

  test('US-02.AC-7 exportar e importar restaura o progresso', async ({ page, consoleErrors }, info) => {
    void consoleErrors;
    await seedState(page, savedState());
    await page.goto('./#/perfil');
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'Exportar progresso' }).click(),
    ]);
    expect(download.suggestedFilename()).toMatch(/^speakmind-progresso-\d{4}-\d{2}-\d{2}\.json$/);
    const file = info.outputPath('backup.json');
    await download.saveAs(file);
    expect(JSON.parse(readFileSync(file, 'utf8')).stats.score).toBe(1240);

    // muda o progresso e restaura pelo arquivo
    await page.evaluate((k) => {
      const s = JSON.parse(localStorage.getItem(k)!);
      s.stats.score = 0;
      localStorage.setItem(k, JSON.stringify(s));
    }, STORAGE_KEY);
    await page.reload();
    await expect(page.getByTestId('profile-score')).toHaveText('0');

    page.once('dialog', (d) => d.accept());
    await page.getByLabel('Importar progresso').setInputFiles(file);
    await expect(page.getByText('Progresso restaurado.')).toBeVisible();
    await expect(page.getByTestId('profile-score')).toHaveText('1.240');
    expect((await read(page)).stats.score).toBe(1240);
  });

  test('US-02.AC-8 arquivo inválido → erro e progresso intacto', async ({ page, consoleErrors }) => {
    void consoleErrors;
    await seedState(page, savedState());
    await page.goto('./#/perfil');
    await page.getByLabel('Importar progresso').setInputFiles({
      name: 'ruim.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{"schemaVersion":1,"stats":{"score":-5}}'),
    });
    await expect(page.getByText('Este arquivo não é um backup válido do SpeakMind.')).toBeVisible();
    expect((await read(page)).stats.score).toBe(1240);
  });
});
