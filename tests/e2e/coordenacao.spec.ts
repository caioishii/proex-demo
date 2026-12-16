import { expect, test } from '@playwright/test';

test('três pessoas e bloco de atendimento', async ({ page }) => {
  await page.goto('coordenacao/');
  await expect(page.locator('[data-pessoa]')).toHaveCount(3);
  await expect(page.getByRole('heading', { name: /Fale com a coordenação/ })).toBeVisible();
});

test('pessoa sem foto mostra marcador escondido do leitor de tela', async ({ page }) => {
  await page.goto('coordenacao/');
  const retrato = page.locator('[data-pessoa] .retrato').first();
  await expect(retrato).toHaveAttribute('aria-hidden', 'true');
  await expect(retrato).toHaveText('?');
});
