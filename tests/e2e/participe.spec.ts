import { expect, test } from '@playwright/test';

test('#servidores abre a aba Servidores', async ({ page }) => {
  await page.goto('participe/#servidores');
  await expect(page.getByRole('tab', { name: 'Servidores' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#f-servidores-form')).toBeVisible();
  await expect(page.locator('#f-alunos-form')).toBeHidden();
});

test('trocar de aba atualiza o endereço', async ({ page }) => {
  await page.goto('participe/');
  await page.getByRole('tab', { name: 'Servidores' }).click();
  await expect(page).toHaveURL(/#servidores$/);
  await page.getByRole('tab', { name: 'Alunos' }).click();
  await expect(page).toHaveURL(/#alunos$/);
});

test('setas do teclado trocam de aba', async ({ page }) => {
  await page.goto('participe/');
  await page.getByRole('tab', { name: 'Alunos' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Servidores' })).toBeFocused();
  await expect(page.getByRole('tab', { name: 'Servidores' })).toHaveAttribute('aria-selected', 'true');
});

test('hash inválido abre Alunos sem erro', async ({ page }) => {
  const erros: string[] = [];
  page.on('pageerror', (e) => erros.push(e.message));
  for (const h of ['#xyz', '#Servidores', '#%E0%A4%A']) {
    await page.goto('participe/' + h);
    await expect(page.getByRole('tab', { name: 'Alunos' })).toHaveAttribute('aria-selected', 'true');
  }
  expect(erros).toEqual([]);
});

test('ids únicos com dois formulários na página', async ({ page }) => {
  await page.goto('participe/');
  const ids = await page.locator('[id]').evaluateAll((es) => es.map((e) => e.id));
  expect(ids.filter((x, i) => ids.indexOf(x) !== i)).toEqual([]);
});

test('botões da Início chegam na aba certa', async ({ page }) => {
  await page.goto('./');
  await page.locator('[data-publico="servidor"] a.botao:not(.botao--contorno)').click();
  await expect(page.getByRole('tab', { name: 'Servidores' })).toHaveAttribute('aria-selected', 'true');
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('as duas seções aparecem', async ({ page }) => {
    await page.goto('participe/');
    await expect(page.getByRole('heading', { name: 'Alunos', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Servidores', exact: true })).toBeVisible();
  });
});

test('pular para o conteúdo não muda a aba escolhida', async ({ page }) => {
  await page.goto('participe/');
  await page.getByRole('tab', { name: 'Servidores' }).click();
  await page.keyboard.press('Shift+Tab');
  await page.goto(page.url().replace(/#.*$/, '') + '#conteudo');
  await expect(page.getByRole('tab', { name: 'Servidores' })).toHaveAttribute('aria-selected', 'true');
});

async function abaixoDasBarras(page: import('@playwright/test').Page, alvo: import('@playwright/test').Locator) {
  await expect(alvo).toBeInViewport();
  await page.waitForTimeout(400);
  const barra = (await page.locator('nav[aria-label="Nesta página"]').boundingBox())!;
  const caixa = (await alvo.boundingBox())!;
  expect(caixa.y).toBeGreaterThanOrEqual(barra.y + barra.height - 1);
  expect(caixa.y).toBeLessThan(page.viewportSize()!.height * 0.5);
}

test('barra da página tem só o título e o botão Inscrever-se', async ({ page }) => {
  await page.goto('participe/');
  const barra = page.locator('nav[aria-label="Nesta página"]');
  await expect(barra.locator('[data-secoes]')).toHaveCount(0);
  await expect(barra.getByRole('link')).toHaveCount(1);
  await expect(barra.getByRole('link', { name: 'Inscrever-se' })).toBeVisible();
});

test('Inscrever-se leva ao formulário da aba ativa', async ({ page }) => {
  await page.goto('participe/#servidores');
  await page.locator('nav[aria-label="Nesta página"]').getByRole('link', { name: 'Inscrever-se' }).click();
  await expect(page.getByRole('tab', { name: 'Servidores' })).toHaveAttribute('aria-selected', 'true');
  await abaixoDasBarras(page, page.locator('#f-servidores-form'));
});

test('#servidores deixa a escolha de público visível abaixo das barras', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('participe/#servidores');
  await abaixoDasBarras(page, page.getByRole('tablist'));
});

test('recarregar com o endereço do formulário de Servidores abre essa aba', async ({ page }) => {
  await page.goto('participe/#f-servidores-form');
  await expect(page.getByRole('tab', { name: 'Servidores' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#f-servidores-form')).toBeInViewport();
});
