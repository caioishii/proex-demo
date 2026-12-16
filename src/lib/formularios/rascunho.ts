import { ehEscolha, type Campo } from './tipos';

export type Rascunho = Record<string, string | string[]>;

const chave = (id: string) => `proex-demo-rascunho-${id}`;

/** Lê o rascunho salvo; ignora rascunho corrompido, de outra versão ou com tipos errados. */
export function lerRascunho(id: string, campos: Campo[]): Rascunho {
  let bruto: unknown;
  try {
    bruto = JSON.parse(localStorage.getItem(chave(id)) ?? 'null');
  } catch {
    return {};
  }
  if (!bruto || typeof bruto !== 'object' || Array.isArray(bruto)) return {};
  const permitidos = new Map<string, 'lista' | 'texto'>();
  for (const c of campos) {
    permitidos.set(c.nome, ehEscolha(c) ? 'lista' : 'texto');
    if (c.opcoes?.some((o) => o.outro)) permitidos.set(`${c.nome}_outro`, 'texto');
  }
  const limpo: Rascunho = {};
  for (const [k, v] of Object.entries(bruto as Record<string, unknown>)) {
    const tipo = permitidos.get(k);
    if (tipo === 'texto' && typeof v === 'string') limpo[k] = v;
    if (tipo === 'lista' && Array.isArray(v) && v.every((x) => typeof x === 'string')) limpo[k] = v;
  }
  return limpo;
}

export function salvarRascunho(id: string, dados: Rascunho): void {
  try {
    localStorage.setItem(chave(id), JSON.stringify(dados));
  } catch {
    /* navegador sem armazenamento: segue sem rascunho */
  }
}

export function apagarRascunho(id: string): void {
  try {
    localStorage.removeItem(chave(id));
  } catch {
    /* idem */
  }
}
