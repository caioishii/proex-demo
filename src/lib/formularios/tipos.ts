/** Espelha formularios/site/formularios.json (fonte: Google Sites). */
export type TipoCampo = 'texto' | 'email' | 'tel' | 'ano' | 'paragrafo' | 'escolha' | 'multi' | 'cartoes';

export interface Opcao {
  valor: string;
  titulo: string;
  desc?: string;
  icone?: string;
  outro?: boolean;
}

export interface Campo {
  nome: string;
  rotulo: string;
  rotuloCurto?: string;
  tipo: TipoCampo;
  obrigatorio?: boolean;
  meia?: boolean;
  auto?: string;
  placeholder?: string;
  sub?: string;
  max?: number;
  linhas?: number;
  colunas?: number;
  msg?: string;
  opcoes?: Opcao[];
  mostrarSe?: { campo: string; igual?: string; diferente?: string };
}

export interface Etapa {
  rotulo: string;
  titulo: string;
  dica: string;
  campos: Campo[];
}

export interface DefFormulario {
  id: IdFormulario;
  prefixo: string;
  titulo: string;
  botao: string;
  finalidade: string;
  sucesso: { titulo: string; texto: string; passos: [string, string][] };
  etapas: Etapa[];
}

/** Limite do texto livre "Qual?" da opção Outro. */
export const LIMITE_OUTRO = 200;

/** Quantos caracteres o campo de texto aceita (o mesmo valor do maxlength). */
export const limiteDe = (c: Campo): number => (c.tipo === 'ano' ? 4 : (c.max ?? Infinity));

export type IdFormulario = 'alunos' | 'servidores' | 'desafios';

export const ehEscolha = (c: Campo) => c.tipo === 'escolha' || c.tipo === 'multi' || c.tipo === 'cartoes';
