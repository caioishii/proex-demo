const LIGACOES = new Set(['de', 'da', 'do', 'das', 'dos', 'e']);

/** Iniciais do primeiro e do último nome; '?' se o nome ainda não foi preenchido. */
export function iniciais(nome: string): string {
  if (nome.includes('[')) return '?';
  const partes = nome.trim().split(/\s+/).filter((p) => p && !LIGACOES.has(p.toLowerCase()));
  if (partes.length === 0) return '?';
  const escolhidas = partes.length === 1 ? [partes[0]] : [partes[0], partes[partes.length - 1]];
  return escolhidas.map((p) => p[0].toLocaleUpperCase('pt-BR')).join('');
}
