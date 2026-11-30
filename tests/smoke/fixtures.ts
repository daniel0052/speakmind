import { test as base, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

export const STORAGE_KEY = 'speakmind:v1';

/** Falha o teste se a página emitir erro no console (inclui violações de CSP). */
export const test = base.extend<{ consoleErrors: string[] }>({
  consoleErrors: async ({ page }, use) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    await use(errors);
    expect(errors, 'erros no console').toEqual([]);
  },
});
export { expect };

export function seedState(page: Page, state: unknown) {
  return page.addInitScript(
    ([k, v]) => {
      if (!sessionStorage.getItem('seeded')) {
        localStorage.setItem(k, v);
        sessionStorage.setItem('seeded', '1');
      }
    },
    [STORAGE_KEY, JSON.stringify(state)] as const,
  );
}

export const savedState = (overrides: Record<string, unknown> = {}) => ({
  schemaVersion: 1,
  profile: { name: 'Ana', level: 'B1', placementDone: true, createdAt: '2026-11-30' },
  stats: { score: 1240, correct: 12, wrong: 3, streakDays: 0, lastStudyDate: null, mistakesMastered: 0, perfectStreak: 0 },
  topicProgress: {},
  trophies: [],
  reviewQueue: [],
  mistakes: [],
  examAttempts: [],
  activeExam: null,
  ...overrides,
});

export async function expectAccessible(page: Page) {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
  const serious = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  expect(serious.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
}

export async function expectNoHorizontalScroll(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
}
