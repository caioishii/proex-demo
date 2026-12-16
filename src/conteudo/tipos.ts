/** Tipos do conteúdo das páginas. Textos podem conter [PREENCHER: ...] e [CONFIRMAR: ...]. */

export interface Pagina {
  /** Título curto (aba do navegador e menu). */
  titulo: string;
  /** Descrição para a meta description. */
  descricao: string;
}

export interface ItemNavegacao {
  rotulo: string;
  caminho: string;
}

export interface Link {
  rotulo: string;
  href: string;
  /** Texto que acompanha o link. */
  descricao?: string;
}

export interface Etapa {
  titulo: string;
  texto: string;
}
