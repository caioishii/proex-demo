import { expect, test } from '@playwright/test';

test('a fonte do título é pré-carregada (evita salto de layout)', async ({ page }) => {
  await page.goto('./');
  const href = await page.locator('link[rel="preload"][as="font"]').getAttribute('href');
  expect(href).toMatch(/archivo-latin-wdth-normal.*\.woff2$/);
  expect((await page.request.get(href!)).status()).toBe(200);
});
