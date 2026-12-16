/** Página Participe. Fatos: docs/fatos.md (Participe). */
import type { Pagina } from './tipos';

export interface Publico {
  id: 'alunos' | 'servidores';
  rotulo: string;
  chamada: string;
  quemPode: string;
  listaTitulo: string;
  lista: string[];
  etapasNota: string;
  etapas: string[];
  prazo?: string;
  formTitulo: string;
}

export const pagina: Pagina & { lead: string; abertura: { frase: string; continuacao: string }; publicos: Publico[] } = {
  titulo: 'Participe',
  descricao: 'Inscrição de estudantes e servidores da UFSCar no PROEX.',
  lead: 'Para estudantes e servidores que querem usar o conhecimento da universidade em demandas reais da sociedade.',
  abertura: {
    frase: 'Participe do PROEX.',
    continuacao: 'Leve o conhecimento da universidade a demandas reais da sociedade.',
  },

  publicos: [
    {
      id: 'alunos',
      rotulo: 'Alunos',
      chamada: 'Projetos reais que contam para a sua formação.',
      quemPode:
        '[PREENCHER: quem pode participar, por exemplo estudantes de graduação; requisitos como cursos participantes ou semestre mínimo]',
      listaTitulo: 'O que você ganha',
      lista: [
        'Horas de extensão que contam para a sua formação: [PREENCHER: quantas horas ou créditos].',
        'Experiência prática com problemas reais, junto com outras áreas do conhecimento.',
        'Contato com comunidades, organizações e empresas.',
        '[PREENCHER: certificado de participação, se o programa emitir]',
      ],
      etapasNota: '[PREENCHER: etapas a confirmar com a coordenação]',
      etapas: [
        'Você preenche a inscrição abaixo.',
        'A coordenação analisa as inscrições e fala com você por e-mail.',
        'Você entra numa equipe, de acordo com seus interesses e os desafios disponíveis.',
      ],
      prazo: 'Inscrições: [PREENCHER: período de inscrição]',
      formTitulo: 'Inscrição de alunos',
    },
    {
      id: 'servidores',
      rotulo: 'Servidores',
      chamada: 'Oriente equipes ou proponha uma ação de extensão da sua área.',
      quemPode: 'Docentes e técnicos administrativos da UFSCar.',
      listaTitulo: 'Como você pode atuar',
      lista: [
        'Orientar equipes de estudantes no desenvolvimento dos projetos.',
        'Propor ações de extensão ligadas à sua área de atuação ou pesquisa.',
      ],
      etapasNota: '[PREENCHER: etapas a confirmar com a coordenação]',
      etapas: [
        'Você preenche a inscrição abaixo.',
        'A coordenação entra em contato para combinar a sua participação.',
        'Você orienta equipes ou desenvolve a ação que propôs.',
      ],
      formTitulo: 'Inscrição de servidores',
    },
  ],
};
