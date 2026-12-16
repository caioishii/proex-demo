/** Página Início. Fatos: docs/fatos.md (Geral, O Programa). */
import type { Foto, Link, Pagina } from './tipos';

export interface LinkBloco {
  rotulo: string;
  href: string;
}

export interface Publico {
  id: 'estudante' | 'servidor' | 'sociedade';
  titulo: string;
  frase: string;
  /** O primeiro é o principal. */
  links: [LinkBloco, LinkBloco];
  /** Foto opcional na parte de baixo do bloco. */
  foto?: Foto;
}

export const pagina: Pagina & {
  abertura: { frase: string; continuacao: string; lead: string };
  publicos: Publico[];
  tripe: { titulo: string; itens: { titulo: string; frase: string; texto: string }[] };
  comoFunciona: { titulo: string; nota: string; passos: string[]; link: string };
  conhecaMais: { titulo: string; cartoes: (Link & { linha: string; foto?: Foto })[] };
  duvidas: { texto: string; link: string };
} = {
  titulo: 'Início',
  descricao:
    'PROEX: estudantes e servidores da UFSCar enfrentam demandas reais de comunidades, organizações e empresas como parte da formação.',

  abertura: {
    frase: 'O conhecimento sai dos muros da universidade.',
    continuacao: 'E volta como solução para a sociedade.',
    lead: 'No PROEX, estudantes e servidores da UFSCar trabalham em demandas reais de comunidades, organizações sociais, órgãos públicos e empresas. Isso faz parte da formação.',
  },

  publicos: [
    {
      id: 'estudante',
      titulo: 'Estudantes',
      frase: 'Projetos com problemas reais, que contam para a sua formação.',
      links: [
        { rotulo: 'Quero participar', href: '/participe/#alunos' },
        { rotulo: 'Conhecer o programa', href: '/o-programa/' },
      ],
    },
    {
      id: 'servidor',
      titulo: 'Servidores',
      frase: 'Docentes e técnicos orientam equipes ou propõem ações da sua área.',
      links: [
        { rotulo: 'Quero orientar ou propor', href: '/participe/#servidores' },
        { rotulo: 'Falar com a coordenação', href: '/coordenacao/' },
      ],
    },
    {
      id: 'sociedade',
      titulo: 'De fora da UFSCar',
      frase: 'Traga um desafio para resolver junto com a universidade. Não precisa ter vínculo.',
      links: [
        { rotulo: 'Cadastrar um desafio', href: '/desafios/' },
        { rotulo: 'Tirar dúvidas', href: '/contato/' },
      ],
    },
  ],

  tripe: {
    titulo: 'Ensino, pesquisa e extensão no mesmo projeto.',
    itens: [
      {
        titulo: 'Ensino',
        frase: 'A sala de aula ganha sentido.',
        texto: 'O estudante aplica o conteúdo das disciplinas em situações concretas.',
      },
      {
        titulo: 'Pesquisa',
        frase: 'Problemas reais viram perguntas.',
        texto: 'Os desafios geram perguntas, dados e métodos de investigação.',
      },
      {
        titulo: 'Extensão',
        frase: 'O resultado volta para a sociedade.',
        texto: 'Como solução, serviço ou conhecimento compartilhado.',
      },
    ],
  },

  comoFunciona: {
    titulo: 'Do desafio ao resultado.',
    nota: '[PREENCHER: etapas a confirmar com a coordenação]',
    passos: [
      'Alguém de fora da universidade cadastra um desafio real.',
      'A coordenação avalia os desafios cadastrados.',
      'Estudantes e servidores orientadores formam uma equipe.',
      'A equipe trabalha junto com quem propôs o desafio.',
      'Os resultados são apresentados à comunidade.',
    ],
    link: 'Ver as etapas em detalhe',
  },

  conhecaMais: {
    titulo: 'Conheça mais.',
    cartoes: [
      { rotulo: 'O Programa', href: '/o-programa/', linha: 'Por que a extensão está no currículo e como o programa funciona.' },
      { rotulo: 'Coordenação', href: '/coordenacao/', linha: 'Quem acompanha os desafios, as inscrições e os projetos.' },
      { rotulo: 'Contato e dúvidas', href: '/contato/', linha: 'As respostas para as perguntas mais comuns.' },
    ],
  },

  duvidas: {
    texto: 'Ficou com alguma dúvida?',
    link: 'Veja as perguntas frequentes',
  },
};
