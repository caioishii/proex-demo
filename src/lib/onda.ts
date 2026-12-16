/**
 * Ondas da marca PROEX: anéis de relevo que se espalham de um ponto
 * (a universidade alcançando a sociedade). Porte de `contorno()` de
 * proex/identidade/gerar_banners.py, gerado no build como SVG leve.
 */
export interface OpcoesOnda {
  semente: number;
  /** Ponto de origem em fração da peça (pode ficar fora: -0.2 ou 1.1). */
  origem: [number, number];
  largura: number;
  altura: number;
  tema: 'escuro' | 'claro';
  tamanho: 'grande' | 'pequena';
}

const ROXO_NOITE = '#25084f';
const ROXO = '#4a0e99';
const ROXO_CLARO = '#6b2bc4';
const ROXO_MARCA = '#5a0fb0';
const LILAS = '#cdbdf2'; // --lavanda
const PESSEGO = '#fdb46e';
const AZUL = '#1a7cff';
const NEVOA_CLARA = '#eef2f7';

/** Gerador pseudoaleatório com semente (mulberry32). */
function aleatorio(semente: number) {
  let a = semente >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function contorno(cx: number, cy: number, raio: number, fases: number[], amp: number, pontos: number) {
  const coords: string[] = [];
  for (let i = 0; i < pontos; i++) {
    const t = (2 * Math.PI * i) / pontos;
    const r =
      raio *
      (1 + amp * Math.sin(3 * t + fases[0]) + amp * 0.6 * Math.sin(5 * t + fases[1]) + amp * 0.3 * Math.sin(8 * t + fases[2]));
    coords.push(`${Math.round(cx + r * Math.cos(t))} ${Math.round(cy + r * 0.82 * Math.sin(t))}`);
  }
  return `M${coords.join(' ')}Z`;
}

export function gerarOnda(o: OpcoesOnda): string {
  const grande = o.tamanho === 'grande';
  // viewBox reduzido e coordenadas inteiras: o SVG fica leve sem perder a forma
  const W = grande ? 1200 : 400;
  const H = Math.round((W * o.altura) / o.largura);
  const rnd = aleatorio(o.semente);
  const cx = o.origem[0] * W;
  const cy = o.origem[1] * H;
  const fases = [0, 0, 0].map(() => rnd() * 2 * Math.PI);
  const n = grande ? 24 : 10;
  const pontos = grande ? 96 : 64;
  const passo = grande ? 1.1 : 1.22;
  const escuro = o.tema === 'escuro';
  const corLinha = escuro ? LILAS : ROXO_MARCA;
  const opBase = escuro ? 0.32 : 0.2;
  const id = `o${o.semente}${o.tamanho[0]}${o.tema[0]}`;

  let raio = Math.max(W, H) * (grande ? 0.1 : 0.14);
  const aneis: string[] = [];
  for (let i = 0; i < n; i++) {
    const f = fases.map((p) => p + i * 0.07 * (grande ? 1 : 2.4));
    const amp = 0.035 + 0.0025 * i * (grande ? 1 : 2.4);
    let op = opBase * (1 - i / n) ** 1.2 + 0.06;
    let larg = i % 5 === 0 ? 1.6 : 1;
    let cor = corLinha;
    if (i === (grande ? 6 : 3)) {
      cor = PESSEGO;
      op = escuro ? 0.8 : 0.95;
      larg = 2.2;
    }
    aneis.push(
      `<path d="${contorno(cx, cy, raio, f, amp, pontos)}" stroke="${cor}" stroke-width="${larg}" opacity="${op.toFixed(2)}"/>`,
    );
    raio *= passo;
  }

  const fundo = escuro
    ? `<rect width="${W}" height="${H}" fill="${ROXO_NOITE}"/><rect width="${W}" height="${H}" fill="url(#${id}f)"/>`
    : `<rect width="${W}" height="${H}" fill="${NEVOA_CLARA}"/>`;
  const gradFundo = escuro
    ? `<linearGradient id="${id}f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${ROXO_NOITE}"/><stop offset=".55" stop-color="${ROXO}"/><stop offset="1" stop-color="${ROXO_CLARO}"/></linearGradient>`
    : '';
  const forcaP = escuro ? 0.42 : 0.35;
  const forcaA = escuro ? 0.34 : 0.18;
  const bx = W - cx;
  const by = H * 0.2;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">` +
    `<defs>${gradFundo}` +
    `<radialGradient id="${id}p"><stop offset="0" stop-color="${PESSEGO}" stop-opacity="${forcaP}"/><stop offset=".45" stop-color="${PESSEGO}" stop-opacity="${(forcaP * 0.38).toFixed(2)}"/><stop offset="1" stop-color="${PESSEGO}" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="${id}a"><stop offset="0" stop-color="${AZUL}" stop-opacity="${forcaA}"/><stop offset=".5" stop-color="${AZUL}" stop-opacity="${(forcaA * 0.35).toFixed(2)}"/><stop offset="1" stop-color="${AZUL}" stop-opacity="0"/></radialGradient>` +
    `</defs>${fundo}` +
    `<ellipse cx="${Math.round(cx)}" cy="${Math.round(cy)}" rx="${Math.round(H * 1.3)}" ry="${H}" fill="url(#${id}p)"/>` +
    `<ellipse cx="${Math.round(bx)}" cy="${Math.round(by)}" rx="${Math.round(H * 1.4)}" ry="${Math.round(H * 0.95)}" fill="url(#${id}a)"/>` +
    `<g class="onda-aneis" fill="none" style="transform-origin:${Math.round(cx)}px ${Math.round(cy)}px">${aneis.join('')}</g>` +
    `</svg>`
  );
}
