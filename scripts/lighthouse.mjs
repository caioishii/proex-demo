// Roda o Lighthouse (celular, padrão) nas 6 páginas do site já construído.
// Falha se Desempenho, Acessibilidade ou Boas práticas < 0,95,
// ou se alguma verificação de SEO além de `is-crawlable` falhar
// (a demonstração usa noindex de propósito).
import { spawn, execSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
process.env.CHROME_PATH ??= EDGE;
const PORTA = 4323;
const BASE = `http://localhost:${PORTA}/proex-demo`;
const PAGINAS = ['/', '/o-programa/', '/coordenacao/', '/participe/', '/desafios/', '/contato/'];
const MINIMO = 0.95;

execSync('npm run build', { stdio: 'ignore' });
// Node direto (sem shell) para que o processo encerrado seja o próprio servidor.
const servidor = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'preview', '--port', String(PORTA)], { stdio: 'ignore' });
const esperar = async () => {
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(BASE + '/')).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('astro preview não respondeu');
};

let falhou = false;
// O Edge precisa de um perfil novo e de uma porta fixa para o Lighthouse conectar.
const chrome = await chromeLauncher.launch({
  chromePath: process.env.CHROME_PATH,
  port: 9333,
  userDataDir: mkdtempSync(join(tmpdir(), 'lh-edge-')),
  chromeFlags: ['--headless=new', '--no-first-run', '--disable-extensions'],
});
try {
  await esperar();
  mkdirSync('lighthouse', { recursive: true });
  for (const p of PAGINAS) {
    const r = await lighthouse(BASE + p, { port: chrome.port, output: 'html', logLevel: 'error' });
    const lhr = r.lhr;
    writeFileSync(`lighthouse/${p === '/' ? 'inicio' : p.replaceAll('/', '')}.html`, r.report);
    const nota = (c) => lhr.categories[c].score;
    const notas = ['performance', 'accessibility', 'best-practices', 'seo'].map((c) => nota(c).toFixed(2));
    const seoFalhas = lhr.categories.seo.auditRefs
      .map((a) => lhr.audits[a.id])
      .filter((a) => a.score === 0 && a.id !== 'is-crawlable')
      .map((a) => a.id);
    const ruins = ['performance', 'accessibility', 'best-practices'].filter((c) => nota(c) < MINIMO);
    const ok = ruins.length === 0 && seoFalhas.length === 0;
    if (!ok) falhou = true;
    console.log(`${ok ? 'ok  ' : 'FALHA'} ${p.padEnd(15)} desempenho ${notas[0]}  acessibilidade ${notas[1]}  boas práticas ${notas[2]}  SEO ${notas[3]}${ruins.length ? '  abaixo: ' + ruins.join(',') : ''}${seoFalhas.length ? '  SEO: ' + seoFalhas.join(',') : ''}`);
  }
} finally {
  await chrome.kill();
  servidor.kill();
}
process.exit(falhou ? 1 : 0);
