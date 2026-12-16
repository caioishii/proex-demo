import { expect, test } from '@playwright/test';

test('menu tem as 6 páginas e todos os links internos respondem 200', async ({ page, request }) => {
  await page.goto('./');
  const links = page.getByRole('navigation', { name: 'Principal' }).getByRole('link');
  await expect(links).toHaveCount(6);
  for (const href of await links.evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href))) {
    expect((await request.get(href)).status(), href).toBe(200);
  }
});

test('página atual marcada com aria-current', async ({ page }) => {
  await page.goto('desafios/');
  const nav = page.getByRole('navigation', { name: 'Principal' });
  await expect(nav.getByRole('link', { name: 'Desafios' })).toHaveAttribute('aria-current', 'page');
  await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
});

test('primeiro Tab leva ao link de pular para o conteúdo', async ({ page }) => {
  await page.goto('o-programa/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused();
});

test('menu do celular abre, fecha com Esc e devolve o foco', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('./');
  const nav = page.getByRole('navigation', { name: 'Principal' });
  await expect(nav).toBeHidden();
  const botao = page.getByRole('button', { name: 'Menu' });
  await botao.click();
  await expect(botao).toHaveAttribute('aria-expanded', 'true');
  await expect(nav).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await expect(botao).toBeFocused();
  await expect(botao).toHaveAttribute('aria-expanded', 'false');
});

test('rodapé mostra instituição, e-mail com "a confirmar" e política', async ({ page }) => {
  await page.goto('./');
  const rodape = page.locator('footer');
  await expect(rodape).toContainText('Universidade Federal de São Carlos (UFSCar)');
  await expect(rodape).toContainText('proex.extensao2026@gmail.com');
  await expect(rodape).toContainText('a confirmar');
  await expect(rodape.getByRole('link', { name: /Política de privacidade/i })).toHaveAttribute('href', /ppdp/);
});

test('faixa de demonstração e noindex em todas as páginas', async ({ page }) => {
  for (const p of ['./', 'o-programa/', 'coordenacao/', 'participe/', 'desafios/', 'contato/']) {
    await page.goto(p);
    await expect(page.getByText('Versão de demonstração')).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  }
});
