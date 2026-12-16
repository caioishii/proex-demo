import { expect, test } from '@playwright/test';

test('página inicial tem idioma, noindex e faixa de demonstração', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  await expect(page.getByText('Versão de demonstração')).toBeVisible();
});

test('robots.txt bloqueia tudo', async ({ request }) => {
  expect(await (await request.get('robots.txt')).text()).toContain('Disallow: /');
});
