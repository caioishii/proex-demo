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

test('barra da página leva a atribuições, equipe e atendimento', async ({ page }) => {
  await page.goto('coordenacao/');
  const barra = page.locator('nav[aria-label="Nesta página"]');
  for (const [nome, id] of [['Atribuições', 'atribuicoes'], ['Equipe', 'equipe'], ['Atendimento', 'atendimento']]) {
    await expect(barra.getByRole('link', { name: nome, exact: true })).toHaveAttribute('href', `#${id}`);
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
});
