import { expect, test, type Page } from '@playwright/test';

const desafios = (page: Page) => page.locator('#f-desafios-form');
const servidores = (page: Page) => page.locator('#f-servidores-form');

test('erro do campo "Qual?" não reaparece depois de trocar de opção', async ({ page }) => {
  await page.goto('participe/#servidores');
  const f = servidores(page);
  const erro = page.locator('#f-servidores-cargo_outro-err');
  await f.locator('input[name="cargo"][value="Outro"]').check();
  await f.getByRole('button', { name: 'Avançar' }).click();
  await expect(erro).toHaveText('Conte qual é.');
  await f.locator('input[name="cargo"]').first().check();
  await f.locator('input[name="cargo"][value="Outro"]').check();
  await expect(erro).toHaveText('');
  await expect(page.locator('#f-servidores-cargo_outro')).not.toHaveAttribute('aria-invalid', 'true');
});

test('erro de um grupo de opções está ligado a todas as opções', async ({ page }) => {
  await page.goto('desafios/');
  const ligados = await desafios(page)
    .locator('input[name="perfil"]')
    .evaluateAll((is) => is.map((i) => i.getAttribute('aria-describedby')));
  expect(ligados.length).toBeGreaterThan(1);
  expect(ligados.every((d) => d === 'f-desafios-perfil-err')).toBe(true);
});

test('leitor de tela: um aviso resume os erros, sem uma região viva por campo', async ({ page }) => {
  await page.goto('desafios/');
  const f = desafios(page);
  await expect(f.locator('.erro[aria-live]')).toHaveCount(0);
  await f.getByRole('button', { name: 'Avançar' }).click();
  await expect(f.locator('[data-avisos]')).toHaveText(/^\d+ campos precisam de correção\.$/);
  await expect(f.locator('[data-avisos]')).toHaveAttribute('role', 'status');
});

test('o "!" do erro é só visual', async ({ page }) => {
  await page.goto('desafios/');
  await desafios(page).getByRole('button', { name: 'Avançar' }).click();
  const conteudo = await page.locator('#f-desafios-perfil-err').evaluate((e) => getComputedStyle(e, '::before').content);
  expect(conteudo).toMatch(/\/ ""$/);
});

test('descartar rascunho apaga tudo, depois de confirmar', async ({ page }) => {
  await page.goto('desafios/');
  const f = desafios(page);
  const botao = f.getByRole('button', { name: 'Descartar rascunho' });
  await expect(botao).toBeHidden();
  await f.getByLabel('Seu nome').fill('Ana Teste');
  await expect(botao).toBeVisible();

  page.once('dialog', (d) => d.dismiss());
  await botao.click();
  await expect(f.getByLabel('Seu nome')).toHaveValue('Ana Teste');

  page.once('dialog', (d) => d.accept());
  await botao.click();
  await expect(f.getByLabel('Seu nome')).toHaveValue('');
  await expect(botao).toBeHidden();
  expect(await page.evaluate(() => localStorage.getItem('proex-demo-rascunho-desafios'))).toBeNull();
  await page.reload();
  await expect(f.getByLabel('Seu nome')).toHaveValue('');
});

test('contorno dos campos tem contraste de pelo menos 3:1', async ({ page }) => {
  await page.goto('desafios/');
  const razoes = await desafios(page)
    .locator('input[type="text"], .opcao')
    .evaluateAll((els) => {
      const lum = (cor: string) => {
        const [r, g, b] = cor.match(/[\d.]+/g)!.map(Number).map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const fundoDe = (e: Element | null): string => {
        for (; e; e = e.parentElement) {
          const c = getComputedStyle(e).backgroundColor;
          if (c !== 'rgba(0, 0, 0, 0)') return c;
        }
        return 'rgb(255, 255, 255)';
      };
      return els.flatMap((e) =>
        [fundoDe(e), fundoDe(e.parentElement)].map((fundo) => {
          const [a, b] = [lum(getComputedStyle(e).borderTopColor), lum(fundo)].sort((x, y) => y - x);
          return (a + 0.05) / (b + 0.05);
        }),
      );
    });
  expect(razoes.length).toBeGreaterThan(4);
  expect(Math.min(...razoes)).toBeGreaterThanOrEqual(3);
});

test('envio real manda o tempo de preenchimento verdadeiro', async ({ page }) => {
  // Liga o envio só dentro do teste, com um servidor de mentira.
  await page.route('**/desafios/', async (rota) => {
    const r = await rota.fetch();
    await rota.fulfill({ response: r, body: (await r.text()).replace('"endpoint":""', '"endpoint":"https://envio.test/exec"') });
  });
  let corpo = new URLSearchParams();
  await page.route('https://envio.test/exec', async (rota) => {
    corpo = new URLSearchParams(rota.request().postData() ?? '');
    await rota.fulfill({ json: { ok: true, protocolo: 'DES-TESTE' }, headers: { 'access-control-allow-origin': '*' } });
  });
  const inicio = Date.now();
  await page.goto('desafios/');
  const f = desafios(page);
  await f.getByText('Pessoa física', { exact: true }).click();
  await f.getByLabel('Seu nome').fill('Ana Teste');
  await f.getByLabel('E-mail para contato').fill('ana@exemplo.com.br');
  await f.getByRole('button', { name: 'Avançar' }).click();
  await f.getByText('Meio ambiente', { exact: true }).click();
  await f.getByLabel('Título curto do desafio').fill('Lixo na praça');
  await f.getByLabel('Descreva o problema').fill('Descarte irregular.');
  await f.getByLabel('Quem é afetado por esse problema?').fill('Moradores.');
  await f.getByLabel('Onde o problema acontece?').fill('São Carlos');
  await f.getByRole('button', { name: 'Avançar' }).click();
  await f.getByText('Sem prazo', { exact: true }).click();
  await f.getByRole('button', { name: 'Avançar' }).click();
  await f.getByLabel(/autorizo/).check();
  await f.getByRole('button', { name: 'Enviar desafio' }).click();
  await expect(page.getByText('DES-TESTE')).toBeVisible();
  const tempo = Number(corpo.get('tempo'));
  expect(tempo).not.toBe(5000);
  expect(tempo).toBeGreaterThan(0);
  expect(tempo).toBeLessThanOrEqual(Date.now() - inicio);
});

test('a onda da Início se acomoda em até 5 s e para', async ({ page }) => {
  await page.goto('./');
  const t = await page.locator('.onda-aneis').evaluate((e) => {
    const c = e.getAnimations()[0]?.effect?.getComputedTiming();
    return c && { fim: c.endTime as number, vezes: c.iterations };
  });
  expect(t?.vezes).toBe(1);
  expect(t!.fim).toBeLessThanOrEqual(5000);
});

test('desfoque das barras vale também no Safari antigo', async ({ page, request }) => {
  await page.goto('participe/');
  const folhas = await page.locator('link[rel="stylesheet"]').evaluateAll((ls) => ls.map((l) => (l as HTMLLinkElement).href));
  let css = await page.content();
  for (const u of folhas) css += await (await request.get(u)).text();
  expect(css).toMatch(/-webkit-backdrop-filter:\s*saturate/);
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('Participe mostra os dois painéis sem papel de aba', async ({ page }) => {
    await page.goto('participe/');
    await expect(page.locator('[role="tabpanel"]')).toHaveCount(0);
    await expect(page.locator('#alunos')).toBeVisible();
    await expect(page.locator('#servidores')).toBeVisible();
  });
});
