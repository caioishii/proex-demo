/** Tipos do conteúdo das páginas. Textos podem conter [PREENCHER: ...] e [CONFIRMAR: ...]. */

export interface Pagina {
  /** Título curto (aba do navegador e menu). */
  titulo: string;
  /** Descrição para a meta description. */
  descricao: string;
  /** Foto opcional abaixo do título de abertura (veja "Fotos" no README). */
  foto?: Foto;
}

/** Foto real do programa. `src` relativo a public/ (ex.: '/fotos/campus.jpg'); `alt` descreve a foto. */
export interface Foto {
  src: string;
  alt: string;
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
