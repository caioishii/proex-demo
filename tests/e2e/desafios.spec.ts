import { expect, test } from '@playwright/test';

test('tipos de desafio, quem pode cadastrar e formulário', async ({ page }) => {
  await page.goto('desafios/');
  const tipos = page.locator('[data-tipos]');
  for (const t of ['Vulnerabilidade', 'Meio ambiente', 'Saúde', 'Educação', 'Setor privado'])
    await expect(tipos.getByText(t).first()).toBeVisible();
  await expect(page.getByText(/Qualquer pessoa pode cadastrar um desafio/)).toBeVisible();
  await expect(page.locator('#f-desafios-form')).toBeAttached();
});

test('o que acontece depois é uma lista ordenada de 3 passos', async ({ page }) => {
  await page.goto('desafios/');
  await expect(page.locator('ol.depois > li')).toHaveCount(3);
});
