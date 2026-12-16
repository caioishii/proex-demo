import { expect, test } from '@playwright/test';

test('seletor troca texto e destino', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('tab', { name: 'Servidor' }).click();
  const painel = page.getByRole('tabpanel');
  await expect(painel).toHaveCount(1);
  await expect(painel.getByRole('link')).toHaveAttribute('href', '/proex-demo/participe/#servidores');
  await page.getByRole('tab', { name: 'De fora da UFSCar' }).click();
  await expect(page.getByRole('tabpanel').getByRole('link')).toHaveAttribute('href', '/proex-demo/desafios/');
});

test('seletor funciona com setas, Home e End', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('tab', { name: 'Estudante' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Servidor' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tab', { name: 'Servidor' })).toBeFocused();
  await page.keyboard.press('End');
  await expect(page.getByRole('tab', { name: 'De fora da UFSCar' })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Estudante' })).toHaveAttribute('aria-selected', 'true');
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('os três públicos aparecem com seus destinos', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('[data-publico]')).toHaveCount(3);
    for (const destino of ['/proex-demo/participe/#alunos', '/proex-demo/participe/#servidores', '/proex-demo/desafios/'])
      await expect(page.locator(`[data-publico] a[href="${destino}"]`)).toBeVisible();
  });
});

test.describe('movimento reduzido', () => {
  test.use({ reducedMotion: 'reduce' });
  test('título sem animação', async ({ page }) => {
    await page.goto('./');
    const nomes = await page.locator('h1, h1 *').evaluateAll((es) => es.map((e) => getComputedStyle(e).animationName));
    expect(nomes.every((n) => n === 'none')).toBe(true);
  });
});

test('Como funciona resumido leva ao Programa', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('ol.passos-resumo > li')).toHaveCount(5);
  await expect(page.getByRole('link', { name: /etapas em detalhe/i })).toHaveAttribute('href', '/proex-demo/o-programa/#como-funciona');
});
