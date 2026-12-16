import { expect, test } from '@playwright/test';

test('as 7 perguntas da ficha, fechadas, abrem com clique', async ({ page }) => {
  await page.goto('contato/');
  const itens = page.locator('details');
  expect(await itens.count()).toBeGreaterThanOrEqual(7);
  await expect(itens.first()).not.toHaveAttribute('open', '');
  await itens.first().locator('summary').click();
  await expect(itens.first()).toHaveAttribute('open', '');
});

test('pergunta de dados pessoais tem link da política', async ({ page }) => {
  await page.goto('contato/');
  await page.getByText('Como meus dados são usados?').click();
  await expect(
    page.getByRole('link', { name: /Política de Privacidade e Proteção de Dados Pessoais da UFSCar/ }),
  ).toHaveAttribute('href', /ppdp/);
});

test('bloco de contato com e-mail a confirmar e pendências marcadas', async ({ page }) => {
  await page.goto('contato/');
  const bloco = page.locator('[data-contato]');
  await expect(bloco.getByRole('link', { name: 'proex.extensao2026@gmail.com' })).toHaveAttribute('href', /^mailto:/);
  for (const r of ['Telefone', 'Endereço', 'Redes sociais']) await expect(bloco.getByText(r, { exact: true })).toBeVisible();
  expect(await bloco.locator('.a-confirmar').count()).toBeGreaterThanOrEqual(4);
});

test('barra da página leva às perguntas e ao contato', async ({ page }) => {
  await page.goto('contato/');
  const barra = page.locator('nav[aria-label="Nesta página"]');
  await expect(barra.getByRole('link', { name: 'Perguntas frequentes' })).toHaveAttribute('href', '#perguntas');
  await expect(page.locator('#perguntas')).toHaveCount(1);
  await expect(page.locator('#contato')).toHaveCount(1);
});
