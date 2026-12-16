/** Página Início. Fatos: docs/fatos.md (Geral, O Programa). */
import type { Pagina } from './tipos';

export interface Publico {
  id: 'estudante' | 'servidor' | 'sociedade';
  rotulo: string;
  texto: string;
  acao: string;
  destino: string;
}

export const pagina: Pagina & {
  titulo1: string[];
  lead: string;
  perguntaPublico: string;
  publicos: Publico[];
  tripe: { titulo: string; frase: string; texto: string }[];
  comoFunciona: { titulo: string; nota: string; passos: string[]; link: string };
  duvidas: { texto: string; link: string };
} = {
  titulo: 'Início',
  descricao:
    'PROEX: estudantes e servidores da UFSCar enfrentam demandas reais de comunidades, organizações e empresas como parte da formação.',

  // Cada item é uma linha do título em cartaz.
  titulo1: ['O conhecimento', 'sai dos muros', 'da universidade.'],
  lead:
    'No PROEX, estudantes e servidores da UFSCar trabalham em demandas reais de comunidades, organizações sociais, órgãos públicos e empresas. E isso faz parte da formação.',

  perguntaPublico: 'Eu sou',
  publicos: [
    {
      id: 'estudante',
      rotulo: 'Estudante',
      texto:
        'Participe de projetos que contam para a sua formação, ganhe experiência com problemas reais e trabalhe junto com outras áreas do conhecimento.',
      acao: 'Quero participar',
      destino: '/participe/#alunos',
    },
    {
      id: 'servidor',
      rotulo: 'Servidor',
      texto:
        'Docentes e técnicos administrativos da UFSCar orientam equipes de estudantes ou propõem ações de extensão ligadas à sua área.',
      acao: 'Quero orientar ou propor',
      destino: '/participe/#servidores',
    },
    {
      id: 'sociedade',
      rotulo: 'De fora da UFSCar',
      texto:
        'Comunidades, organizações sociais, órgãos públicos e empresas cadastram um desafio para resolver junto com a universidade. Não é preciso ter vínculo com a UFSCar.',
      acao: 'Cadastrar um desafio',
      destino: '/desafios/',
    },
  ],

  tripe: [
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

  comoFunciona: {
    titulo: 'Do desafio ao resultado',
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

  duvidas: {
    texto: 'Ficou com alguma dúvida?',
    link: 'Veja as perguntas frequentes',
  },
};
