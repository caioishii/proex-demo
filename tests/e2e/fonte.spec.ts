import { expect, test } from '@playwright/test';

test('as duas fontes são pré-carregadas (evita salto de layout)', async ({ page }) => {
  await page.goto('./');
  const hrefs = await page.locator('link[rel="preload"][as="font"]').evaluateAll((ls) => ls.map((l) => l.getAttribute('href')!));
  expect(hrefs.some((h) => /instrument-sans.*\.woff2$/.test(h))).toBe(true);
  expect(hrefs.some((h) => /newsreader.*\.woff2$/.test(h))).toBe(true);
  for (const h of hrefs) expect((await page.request.get(h)).status()).toBe(200);
});

test('corpo em Instrument Sans', async ({ page }) => {
  await page.goto('./');
  expect(await page.evaluate(() => getComputedStyle(document.body).fontFamily)).toContain('Instrument Sans');
});
