/** Página O Programa. Fatos: docs/fatos.md (Geral, O Programa). */
import type { Etapa, Link, Pagina } from './tipos';

export const pagina: Pagina & {
  lead: string;
  abertura: { frase: string; continuacao: string };
  oQueE: { titulo: string; paragrafos: string[] };
  curriculo: { titulo: string; destaque: string; destaqueFonte: string; paragrafos: string[] };
  tripe: { titulo: string; itens: Etapa[] };
  comoFunciona: { titulo: string; nota: string; etapas: Etapa[] };
  documentos: { titulo: string; links: Link[] };
} = {
  titulo: 'O Programa',
  descricao:
    'O que é o PROEX, por que a extensão faz parte do currículo e como um desafio real vira projeto na UFSCar.',
  lead: 'Extensão que faz parte da formação: estudantes e servidores da UFSCar enfrentando demandas reais da sociedade.',
  abertura: {
    frase: 'Extensão que faz parte da formação.',
    continuacao: 'Estudantes e servidores da UFSCar diante de demandas reais da sociedade.',
  },

  oQueE: {
    titulo: 'O que é',
    paragrafos: [
      'O Programa Institucional de Inserção Curricular de Extensão (PROEX) organiza a participação de estudantes e servidores em ações de extensão que fazem parte da formação acadêmica.',
      'O objetivo é juntar ensino, pesquisa e extensão para enfrentar demandas reais de comunidades, organizações sociais, órgãos públicos e empresas.',
    ],
  },

  curriculo: {
    titulo: 'Por que a extensão está no currículo',
    destaque: 'Pelo menos 10% da carga horária de cada curso de graduação é extensão.',
    destaqueFonte: 'Resolução CNE/CES nº 7/2018',
    paragrafos: [
      'Com isso, a extensão deixa de ser opcional e passa a fazer parte do percurso de todo estudante.',
      'O PROEX é uma das formas de colocar isso em prática na UFSCar: [PREENCHER: como o programa se encaixa nos cursos, por exemplo se gera créditos ou horas e em quais disciplinas ou atividades].',
    ],
  },

  tripe: {
    titulo: 'Ensino, pesquisa e extensão',
    itens: [
      { titulo: 'Ensino', texto: 'O estudante aplica o conteúdo das disciplinas em situações concretas.' },
      { titulo: 'Pesquisa', texto: 'Os desafios reais geram perguntas, dados e métodos de investigação.' },
      {
        titulo: 'Extensão',
        texto: 'O resultado volta para a sociedade como solução, serviço ou conhecimento compartilhado.',
      },
    ],
  },

  comoFunciona: {
    titulo: 'Como funciona',
    nota: '[PREENCHER: etapas a confirmar com a coordenação]',
    etapas: [
      {
        titulo: 'Cadastro do desafio',
        texto: 'Pessoas, organizações sociais, órgãos públicos e empresas apresentam um problema real.',
      },
      {
        titulo: 'Seleção',
        texto: 'A coordenação avalia os desafios cadastrados. [PREENCHER: critérios e responsáveis pela seleção]',
      },
      {
        titulo: 'Formação da equipe',
        texto:
          'Estudantes inscritos e servidores orientadores formam uma equipe para cada desafio. [PREENCHER: como as equipes são formadas]',
      },
      {
        titulo: 'Desenvolvimento',
        texto: 'A equipe trabalha junto com quem propôs o desafio. [PREENCHER: duração média dos projetos]',
      },
      {
        titulo: 'Entrega e avaliação',
        texto:
          'Os resultados são apresentados à comunidade e registrados. [PREENCHER: forma de avaliação e certificação]',
      },
    ],
  },

  documentos: {
    titulo: 'Documentos',
    links: [
      {
        rotulo: 'Resolução Conjunta CoG/CoEx nº 2/2023',
        descricao: 'Regulamenta a inserção da extensão nos currículos de graduação da UFSCar.',
        href: 'https://www.prograd.ufscar.br/pt-br/assets/arquivos/conselho-de-graduacao/reunioes/2023/resolucoes-2023/ResoluoConjunta2.pdf',
      },
      {
        rotulo: 'Guia para inserção curricular da extensão na UFSCar',
        descricao: 'Orientações da Pró-Reitoria de Graduação (ProGrad).',
        href: 'https://www.prograd.ufscar.br/pt-br/assets/arquivos/docentes/guia-para-insercao-curricular-da-extensao-na-ufscar.pdf',
      },
    ],
  },
};
