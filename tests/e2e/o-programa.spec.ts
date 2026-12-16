import { expect, test } from '@playwright/test';

test('linha do tempo tem 5 etapas em lista ordenada', async ({ page }) => {
  await page.goto('o-programa/');
  await expect(page.locator('ol.linha-do-tempo > li')).toHaveCount(5);
});

test('índice leva às seções', async ({ page }) => {
  await page.goto('o-programa/');
  await page.getByRole('navigation', { name: 'Nesta página' }).getByRole('link', { name: 'Documentos' }).click();
  await expect(page).toHaveURL(/#documentos$/);
  await expect(page.locator('#documentos')).toBeInViewport();
});

test('índice marca a seção visível', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('o-programa/#documentos');
  const indice = page.getByRole('navigation', { name: 'Nesta página' });
  await expect(indice.getByRole('link', { name: 'Documentos' })).toHaveAttribute('aria-current', 'true');
});

test('documentos apontam para os PDFs oficiais', async ({ page }) => {
  await page.goto('o-programa/');
  await expect(page.getByRole('link', { name: /Resolução Conjunta CoG\/CoEx nº 2\/2023/ })).toHaveAttribute(
    'href',
    'https://www.prograd.ufscar.br/pt-br/assets/arquivos/conselho-de-graduacao/reunioes/2023/resolucoes-2023/ResoluoConjunta2.pdf',
  );
  await expect(page.getByRole('link', { name: /Guia para inserção curricular/ })).toHaveAttribute(
    'href',
    'https://www.prograd.ufscar.br/pt-br/assets/arquivos/docentes/guia-para-insercao-curricular-da-extensao-na-ufscar.pdf',
  );
});

test('pendências da página aparecem marcadas', async ({ page }) => {
  await page.goto('o-programa/');
  expect(await page.locator('main .a-confirmar').count()).toBeGreaterThanOrEqual(6);
});

test('documentos aparecem como cartões de link', async ({ page }) => {
  await page.goto('o-programa/');
  const docs = page.locator('#documentos a.doc');
  await expect(docs).toHaveCount(2);
  for (const d of await docs.all()) await expect(d).toHaveAttribute('href', /\.pdf$/);
});
