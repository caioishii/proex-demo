import { expect, test, type Page } from '@playwright/test';

const form = (page: Page) => page.locator('#f-desafios-form');

async function preencherDesafio(page: Page) {
  const f = form(page);
  await f.getByText('Pessoa física', { exact: true }).click();
  await f.getByLabel('Seu nome').fill('Ana Teste');
  await f.getByLabel('E-mail para contato').fill('ana@exemplo.com.br');
  await f.getByRole('button', { name: 'Avançar' }).click();
  await f.getByText('Meio ambiente', { exact: true }).click();
  await f.getByLabel('Título curto do desafio').fill('Lixo na praça');
  await f.getByLabel('Descreva o problema').fill('Descarte irregular de resíduos.');
  await f.getByLabel('Quem é afetado por esse problema?').fill('Moradores do bairro.');
  await f.getByLabel('Onde o problema acontece?').fill('São Carlos');
  await f.getByRole('button', { name: 'Avançar' }).click();
  await f.getByText('Sem prazo', { exact: true }).click();
  await f.getByRole('button', { name: 'Avançar' }).click();
}

test('envio de demonstração não faz nenhuma requisição externa', async ({ page, baseURL }) => {
  const origem = new URL(baseURL!).origin;
  const externas: string[] = [];
  page.on('request', (r) => {
    if (!r.url().startsWith(origem) && !r.url().startsWith('data:')) externas.push(r.url());
  });
  await page.goto('desafios/');
  await preencherDesafio(page);
  const f = form(page);
  await expect(f.getByRole('heading', { name: 'Confira antes de enviar' })).toBeVisible();
  await expect(f.getByText('Lixo na praça')).toBeVisible();
  await f.getByLabel(/autorizo/).check();
  await f.getByRole('button', { name: 'Enviar desafio' }).click();
  await expect(page.getByText('Demonstração: nada foi enviado')).toBeVisible();
  await expect(page.getByText(`DES-${new Date().getFullYear()}-0000`)).toBeVisible();
  expect(externas).toEqual([]);
});

test('campo obrigatório vazio mostra erro ligado ao campo e recebe foco', async ({ page }) => {
  await page.goto('desafios/');
  const f = form(page);
  await f.getByText('Pessoa física', { exact: true }).click();
  await f.getByRole('button', { name: 'Avançar' }).click();
  const nome = f.getByLabel('Seu nome');
  await expect(nome).toBeFocused();
  await expect(nome).toHaveAttribute('aria-invalid', 'true');
  const ids = (await nome.getAttribute('aria-describedby'))!.split(' ');
  const textos = await Promise.all(ids.map((id) => page.locator(`#${id}`).textContent()));
  expect(textos.join(' ')).toContain('Preencha este campo.');
});

test('campo condicional aparece só para quem não é pessoa física', async ({ page }) => {
  await page.goto('desafios/');
  const f = form(page);
  await f.getByText('Pessoa física', { exact: true }).click();
  await expect(f.getByLabel('Nome da organização ou empresa')).toBeHidden();
  await f.getByText('Empresa', { exact: true }).click();
  await expect(f.getByLabel('Nome da organização ou empresa')).toBeVisible();
});

test('voltar e editar pela revisão', async ({ page }) => {
  await page.goto('desafios/');
  await preencherDesafio(page);
  const f = form(page);
  await f.getByRole('button', { name: /Editar.*Você/ }).click();
  await expect(f.getByLabel('Seu nome')).toHaveValue('Ana Teste');
});

test('rascunho volta depois de recarregar', async ({ page }) => {
  await page.goto('desafios/');
  await form(page).getByLabel('Seu nome').fill('Ana Teste');
  await page.reload();
  await expect(form(page).getByLabel('Seu nome')).toHaveValue('Ana Teste');
});

test('rascunho corrompido não quebra o formulário', async ({ page }) => {
  await page.goto('desafios/');
  await page.evaluate(() => localStorage.setItem('proex-demo-rascunho-desafios', '{quebrado'));
  const erros: string[] = [];
  page.on('pageerror', (e) => erros.push(e.message));
  await page.reload();
  await expect(form(page).getByLabel('Seu nome')).toBeVisible();
  expect(erros).toEqual([]);
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('aparece aviso no lugar do formulário', async ({ page }) => {
    await page.goto('desafios/');
    await expect(page.getByText(/ative o JavaScript/i)).toBeVisible();
    await expect(form(page)).toBeHidden();
  });
});
