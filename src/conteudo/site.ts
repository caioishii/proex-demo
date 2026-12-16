/** Dados que aparecem em todas as páginas. Fonte: docs/fatos.md. */

export const NOME_PROGRAMA = 'Programa Institucional de Inserção Curricular de Extensão';
export const SIGLA = 'PROEX';
export const INSTITUICAO = 'Universidade Federal de São Carlos (UFSCar)';
export const EMAIL_PROGRAMA = 'proex.extensao2026@gmail.com';
export const POLITICA_PRIVACIDADE_URL =
  'https://www.sin.ufscar.br/arquivos/arquivos-cgd/documentos-aprovados/politica-de-privacidade-e-protecao-de-dados-pessoais-ppdp-da-universidade-federal-de-sao-carlos.pdf';

export interface ItemNavegacao {
  rotulo: string;
  caminho: string;
}

export const NAVEGACAO: ItemNavegacao[] = [
  { rotulo: 'Início', caminho: '/' },
  { rotulo: 'O Programa', caminho: '/o-programa/' },
  { rotulo: 'Coordenação', caminho: '/coordenacao/' },
  { rotulo: 'Participe', caminho: '/participe/' },
  { rotulo: 'Desafios', caminho: '/desafios/' },
  { rotulo: 'Contato e dúvidas', caminho: '/contato/' },
];
