/** Página Coordenação. Fatos: docs/fatos.md (Coordenação). */
import { EMAIL_PROGRAMA } from './site';
import type { Pagina } from './tipos';

export interface PessoaCoordenacao {
  nome: string;
  funcao: string;
  setor: string;
  email: string;
  foto?: string;
}

export const pagina: Pagina & {
  lead: string;
  abertura: { frase: string; continuacao: string };
  atribuicoesTitulo: string;
  atribuicoes: string;
  equipeTitulo: string;
  pessoas: PessoaCoordenacao[];
  atendimento: { titulo: string; itens: { rotulo: string; valor: string }[] };
} = {
  titulo: 'Coordenação',
  descricao: 'Quem coordena o PROEX na UFSCar e como falar com a coordenação.',
  lead: 'A equipe que acompanha os desafios, as inscrições e os projetos do PROEX.',
  abertura: {
    frase: 'A equipe do PROEX.',
    continuacao: 'Quem acompanha os desafios, as inscrições e os projetos.',
  },
  atribuicoesTitulo: 'Atribuições',
  atribuicoes:
    'A coordenação do PROEX é responsável por [PREENCHER: atribuições da coordenação, por exemplo avaliar os desafios cadastrados, acompanhar as inscrições e apoiar estudantes e servidores durante os projetos].',

  equipeTitulo: 'Equipe',
  pessoas: [
    {
      nome: '[PREENCHER: nome]',
      funcao: 'Coordenação geral [PREENCHER: confirmar função]',
      setor: '[PREENCHER: departamento ou setor]',
      email: '[PREENCHER: e-mail]',
    },
    {
      nome: '[PREENCHER: nome]',
      funcao: 'Vice-coordenação [PREENCHER: confirmar função]',
      setor: '[PREENCHER: departamento ou setor]',
      email: '[PREENCHER: e-mail]',
    },
    {
      nome: '[PREENCHER: nome]',
      funcao: 'Secretaria do programa [PREENCHER: confirmar função]',
      setor: '[PREENCHER: departamento ou setor]',
      email: '[PREENCHER: e-mail]',
    },
  ],

  atendimento: {
    titulo: 'Fale com a coordenação',
    itens: [
      { rotulo: 'E-mail', valor: `[CONFIRMAR: ${EMAIL_PROGRAMA}]` },
      { rotulo: 'Local', valor: '[PREENCHER: sala, prédio e campus]' },
      { rotulo: 'Horário', valor: '[PREENCHER: dias e horários de atendimento]' },
    ],
  },
};
