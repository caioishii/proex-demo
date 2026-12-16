// Capturas de tela com o Edge (servidor de dev na porta 4400). Uso: node scripts/capturas.mjs <pasta-saida> <caminho> [larguras...]
import { chromium } from '@playwright/test';
const [, , saida, caminho = '', ...larguras] = process.argv;
const browser = await chromium.launch({ channel: 'msedge' });
for (const w of (larguras.length ? larguras : ['1440', '375']).map(Number)) {
  const page = await browser.newPage({ viewport: { width: w, height: w < 600 ? 812 : 900 }, reducedMotion: 'reduce' }); // captura de página inteira não rola: sem isso as animações ligadas à rolagem somem
  await page.goto(`http://localhost:4400/proex-demo/${caminho}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const nome = (caminho.replace(/[\/#]/g, '_') || 'inicio') + `-${w}.png`;
  await page.screenshot({ path: `${saida}/${nome}`, fullPage: true });
  console.log(nome);
}
await browser.close();
