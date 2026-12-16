import { expect, test } from '@playwright/test';

test('três blocos de público com os destinos certos', async ({ page }) => {
  await page.goto('./');
  const blocos = page.locator('[data-publico]');
  await expect(blocos).toHaveCount(3);
  const principais = await blocos.locator('a.botao:not(.botao--contorno)').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect(principais).toEqual(['/proex-demo/participe/#alunos', '/proex-demo/participe/#servidores', '/proex-demo/desafios/']);
});

test('abertura com os dois caminhos principais', async ({ page }) => {
  await page.goto('./');
  const abertura = page.locator('.abertura');
  await expect(abertura.getByRole('link', { name: 'Quero participar' })).toHaveAttribute('href', '/proex-demo/participe/');
  await expect(abertura.getByRole('link', { name: 'Cadastrar um desafio' })).toHaveAttribute('href', '/proex-demo/desafios/');
});

test('nenhum texto por cima das ondas', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  const sobrepostos = await page.evaluate(() => {
    const ruins: string[] = [];
    for (const caixa of document.querySelectorAll('[data-publico], .cartao')) {
      const onda = caixa.querySelector('.onda');
      if (!onda) continue;
      const o = onda.getBoundingClientRect();
      for (const el of caixa.querySelectorAll('h2, h3, p, a')) {
        const r = el.getBoundingClientRect();
        if (el.contains(onda)) continue;
        const cruza = r.left < o.right && r.right > o.left && r.top < o.bottom && r.bottom > o.top;
        if (cruza && r.width > 0) ruins.push(el.textContent!.trim().slice(0, 30));
      }
    }
    return ruins;
  });
  expect(sobrepostos).toEqual([]);
});

test('passos ficam visíveis num navegador sem animação ligada à rolagem', async ({ page }) => {
  await page.goto('./');
  await page.addStyleTag({ content: '*{animation:none!important}' });
  const passos = page.locator('ol.passos-resumo > li');
  await expect(passos).toHaveCount(5);
  await passos.last().scrollIntoViewIfNeeded();
  const opacidades = await passos.evaluateAll((ls) => ls.map((l) => getComputedStyle(l).opacity));
  expect(opacidades).toEqual(['1', '1', '1', '1', '1']);
});

test.describe('movimento reduzido', () => {
  test.use({ reducedMotion: 'reduce' });
  test('título, onda e passos sem animação', async ({ page }) => {
    await page.goto('./');
    const nomes = await page
      .locator('h1, h1 *, .onda-aneis, ol.passos-resumo > li')
      .evaluateAll((es) => es.map((e) => getComputedStyle(e).animationName));
    expect(nomes.length).toBeGreaterThan(5);
    expect(nomes.every((n) => n === 'none')).toBe(true);
  });
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('blocos e passos aparecem', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('[data-publico]')).toHaveCount(3);
    for (const b of await page.locator('[data-publico]').all()) await expect(b).toBeVisible();
    await expect(page.locator('ol.passos-resumo > li')).toHaveCount(5);
  });
});

test('como funciona, tripé, cartões e dúvidas', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('link', { name: /etapas em detalhe/i })).toHaveAttribute('href', '/proex-demo/o-programa/#como-funciona');
  for (const t of ['Ensino', 'Pesquisa', 'Extensão']) await expect(page.getByRole('heading', { name: t, exact: true })).toBeVisible();
  await expect(page.locator('a.cartao')).toHaveCount(3);
  await expect(page.getByRole('link', { name: /perguntas frequentes/i })).toHaveAttribute('href', '/proex-demo/contato/');
});

test('a Início fica leve', async ({ request }) => {
  const html = await (await request.get('./')).text();
  expect(html.length).toBeLessThan(150_000);
});

test('passos animam ao rolar no site publicado, onde há suporte', async ({ page }) => {
  await page.goto('./');
  const suporta = await page.evaluate(() => CSS.supports('animation-timeline: view()'));
  test.skip(!suporta, 'navegador sem animação ligada à rolagem');
  const nomes = await page.locator('ol.passos-resumo > li').evaluateAll((ls) => ls.map((l) => getComputedStyle(l).animationName));
  expect(nomes).toEqual(Array(5).fill('aparecer'));
});
