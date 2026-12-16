import { expect, test, type Page } from '@playwright/test';

/** Páginas já no segundo visual (cresce a cada tarefa até cobrir as 6). */
const CONVERTIDAS = ['', 'o-programa/', 'coordenacao/', 'participe/', 'desafios/', 'contato/'];

for (const caminho of CONVERTIDAS) {
  test(`um só h1 com título de abertura: ${caminho}`, async ({ page }) => {
    await page.goto(caminho);
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
    await expect(h1.locator('.t-sans')).toHaveCount(1);
    await expect(h1.locator('.t-serifa')).toHaveCount(1);
  });
}

async function tituloAbaixoDasBarras(page: Page, nome: string) {
  const barra = page.locator('nav[aria-label="Nesta página"]');
  await barra.getByRole('link', { name: nome, exact: true }).click();
  const titulo = page.getByRole('heading', { level: 2, name: nome, exact: true });
  await expect(titulo).toBeInViewport();
  await page.waitForTimeout(400);
  const caixaBarra = (await barra.boundingBox())!;
  const caixaTitulo = (await titulo.boundingBox())!;
  expect(caixaTitulo.y).toBeGreaterThanOrEqual(caixaBarra.y + caixaBarra.height - 1);
  expect(caixaTitulo.y).toBeLessThan(page.viewportSize()!.height * 0.5);
}

test('link da barra da página deixa o título da seção visível abaixo das barras (computador)', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('o-programa/');
  await tituloAbaixoDasBarras(page, 'Documentos');
});

test('link da barra da página deixa o título da seção visível abaixo das barras (celular)', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('o-programa/');
  await tituloAbaixoDasBarras(page, 'Documentos');
});

test('barra da página marca a seção visível', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('o-programa/#documentos');
  const link = page.locator('nav[aria-label="Nesta página"]').getByRole('link', { name: 'Documentos', exact: true });
  await expect(link).toHaveAttribute('aria-current', 'true');
});

test('barra do topo fica no topo ao rolar', async ({ page }) => {
  await page.goto('o-programa/');
  await page.mouse.wheel(0, 2000);
  await page.waitForTimeout(300);
  const topo = (await page.locator('header.cabecalho').boundingBox())!;
  expect(Math.round(topo.y)).toBe(0);
});

test('no celular, rolar a página não desfaz a rolagem lateral da barra', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('o-programa/');
  const lista = page.locator('[data-secoes]');
  await lista.evaluate((l) => (l.scrollLeft = l.scrollWidth));
  const antes = await lista.evaluate((l) => l.scrollLeft);
  expect(antes).toBeGreaterThan(0);
  await page.mouse.wheel(0, 60);
  await page.waitForTimeout(400);
  expect(await lista.evaluate((l) => l.scrollLeft)).toBe(antes);
});

test.describe('sem JavaScript no celular', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
  test('a barra da página fica visível ao rolar', async ({ page }) => {
    await page.goto('o-programa/');
    await page.mouse.wheel(0, 1500);
    await page.waitForTimeout(300);
    const barra = page.locator('nav[aria-label="Nesta página"]');
    const caixa = (await barra.boundingBox())!;
    const dentro = await page.evaluate(
      ([x, y]) => !!document.elementFromPoint(x, y)?.closest('nav[aria-label="Nesta página"]'),
      [caixa.x + 20, caixa.y + caixa.height / 2],
    );
    expect(dentro).toBe(true);
  });
});

test.describe('sem fotos, nada de painel vazio', () => {
  for (const caminho of ['o-programa/', 'coordenacao/', 'participe/', 'desafios/', 'contato/'])
    test(`páginas internas abrem sem painel de onda: ${caminho}`, async ({ page }) => {
      await page.goto(caminho);
      await expect(page.locator('main .onda, main .foto')).toHaveCount(0);
    });

  test('a Início tem uma só onda, na abertura', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('main .onda')).toHaveCount(1);
    await expect(page.locator('.abertura .onda')).toHaveCount(1);
  });
});
