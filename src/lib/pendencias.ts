/**
 * Marcadores de conteúdo ainda não confirmado:
 *  [PREENCHER: dica]  -> informação desconhecida; mostra a etiqueta e a dica.
 *  [CONFIRMAR: valor] -> valor sugerido, ainda não confirmado; mostra o valor e a etiqueta.
 */
export type Segmento =
  | { tipo: 'texto'; valor: string }
  | { tipo: 'pendente'; dica: string }
  | { tipo: 'confirmar'; valor: string };

const MARCA = /\[(PREENCHER|CONFIRMAR)(?::\s*([^\]]*))?\]/g;

export function dividirPendencias(texto: string): Segmento[] {
  const segmentos: Segmento[] = [];
  let inicio = 0;
  for (const m of texto.matchAll(MARCA)) {
    const pos = m.index ?? 0;
    if (pos > inicio) segmentos.push({ tipo: 'texto', valor: texto.slice(inicio, pos) });
    const conteudo = (m[2] ?? '').trim();
    segmentos.push(m[1] === 'PREENCHER' ? { tipo: 'pendente', dica: conteudo } : { tipo: 'confirmar', valor: conteudo });
    inicio = pos + m[0].length;
  }
  if (inicio < texto.length) segmentos.push({ tipo: 'texto', valor: texto.slice(inicio) });
  return segmentos;
}
