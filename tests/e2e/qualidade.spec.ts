import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { NAVEGACAO } from '../../src/conteudo/site';

const semRolagemLateral = () => document.documentElement.scrollWidth <= innerWidth;

for (const { caminho } of NAVEGACAO) {
  test(`axe sem violações: ${caminho}`, async ({ page }) => {
    await page.goto('.' + caminho);
    // O axe mede contraste com a opacidade do momento: espera a entrada da Início terminar
    // (só animações por tempo e finitas; a deriva da onda é infinita e as dos passos seguem a rolagem).
    await page.evaluate(() =>
      Promise.all(
        document
          .getAnimations()
          .filter((a) => a.timeline instanceof DocumentTimeline && a.effect?.getComputedTiming().iterations !== Infinity)
          .map((a) => a.finished),
      ),
    );
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
  });
  test(`sem rolagem lateral em 360 px: ${caminho}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('.' + caminho);
    expect(await page.evaluate(semRolagemLateral)).toBe(true);
  });
}

test('axe sem violações na revisão e na tela final do formulário', async ({ page }) => {
  await page.goto('desafios/');
  const f = page.locator('#f-desafios-form');
  await f.getByText('Empresa', { exact: true }).click();
  await f.getByLabel('Seu nome').fill('Ana');
  await f.getByLabel('E-mail para contato').fill('ana@exemplo.com.br');
  await f.getByRole('button', { name: 'Avançar' }).click();
  await f.getByText('Saúde', { exact: true }).click();
  await f.getByLabel('Título curto do desafio').fill('T');
  await f.getByLabel('Descreva o problema').fill('P');
  await f.getByLabel('Quem é afetado por esse problema?').fill('A');
  await f.getByLabel('Onde o problema acontece?').fill('L');
  await f.getByRole('button', { name: 'Avançar' }).click();
  await f.getByText('Urgente', { exact: true }).click();
  await f.getByRole('button', { name: 'Avançar' }).click();
  const tags = ['wcag2a', 'wcag2aa', 'wcag21aa'];
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations.map((v) => v.id)).toEqual([]);
  await f.getByLabel(/autorizo/).check();
  await f.getByRole('button', { name: 'Enviar desafio' }).click();
  await expect(page.getByText('Demonstração: nada foi enviado')).toBeVisible();
  expect((await new AxeBuilder({ page }).withTags(tags).analyze()).violations.map((v) => v.id)).toEqual([]);
});

test('todos os links internos do site respondem 200', async ({ page, request, baseURL }) => {
  const origem = new URL(baseURL!).origin;
  const achados = new Set<string>();
  for (const { caminho } of NAVEGACAO) {
    await page.goto('.' + caminho);
    const hrefs = await page.locator('a[href]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
    for (const h of hrefs) if (h.startsWith(origem)) achados.add(h.split('#')[0]);
  }
  expect(achados.size).toBeGreaterThanOrEqual(6);
  const quebrados: string[] = [];
  for (const u of achados) if ((await request.get(u)).status() !== 200) quebrados.push(u);
  expect(quebrados).toEqual([]);
});

test('texto longo no formulário não estoura a largura', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('desafios/');
  const f = page.locator('#f-desafios-form');
  const palavra = 'a'.repeat(80);
  await f.getByText('Organização social', { exact: true }).click();
  await f.getByLabel('Seu nome').fill('Nome ' + palavra);
  await f.getByLabel('Nome da organização ou empresa').fill(palavra);
  await f.getByLabel(/e-mail/i).first().fill('um.endereco.de.email.muito.comprido.sem.quebra@exemplo-de-dominio-longo.com.br');
  await f.getByRole('button', { name: 'Avançar' }).click();
  await f.getByText('Educação', { exact: true }).click();
  await f.getByLabel('Título curto do desafio').fill(palavra);
  await f.getByLabel('Descreva o problema').fill(('texto longo ' + palavra + ' ').repeat(60).slice(0, 5000));
  await f.getByLabel('Quem é afetado por esse problema?').fill('A');
  await f.getByLabel('Onde o problema acontece?').fill(palavra);
  await f.getByRole('button', { name: 'Avançar' }).click();
  await f.getByText('Sem prazo', { exact: true }).click();
  await f.getByRole('button', { name: 'Avançar' }).click();
  await expect(f.getByRole('heading', { name: 'Confira antes de enviar' })).toBeVisible();
  expect(await page.evaluate(semRolagemLateral)).toBe(true);
});
