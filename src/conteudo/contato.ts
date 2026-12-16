/** Página Contato e dúvidas. Fatos: docs/fatos.md (Perguntas frequentes, Contato). */
import { EMAIL_PROGRAMA, POLITICA_PRIVACIDADE_URL } from './site';
import type { Link, Pagina } from './tipos';

export interface Pergunta {
  pergunta: string;
  resposta: string[];
  link?: Link;
}

export const pagina: Pagina & {
  lead: string;
  abertura: { frase: string; continuacao: string };
  perguntas: Pergunta[];
  contato: { titulo: string; itens: { rotulo: string; valor: string }[] };
} = {
  titulo: 'Contato e dúvidas',
  descricao: 'Perguntas frequentes e canais de contato do PROEX, da UFSCar.',
  lead: 'As respostas para as dúvidas mais comuns. Se a sua não estiver aqui, fale com a coordenação.',
  abertura: {
    frase: 'Dúvidas sobre o PROEX?',
    continuacao: 'As respostas para as mais comuns, e como falar com o programa.',
  },

  perguntas: [
    {
      pergunta: 'O que é o PROEX?',
      resposta: [
        'É o Programa Institucional de Inserção Curricular de Extensão da UFSCar. Ele reúne estudantes e servidores em projetos de extensão que fazem parte da formação acadêmica, integrando ensino, pesquisa e extensão para enfrentar demandas reais da sociedade.',
      ],
      link: { rotulo: 'Conheça o programa', href: '/o-programa/' },
    },
    {
      pergunta: 'Preciso ter vínculo com a universidade para cadastrar um desafio?',
      resposta: ['Não. Pessoas, comunidades, organizações sociais, órgãos públicos e empresas podem cadastrar desafios.'],
      link: { rotulo: 'Cadastrar um desafio', href: '/desafios/#cadastro' },
    },
    {
      pergunta: 'Quanto custa participar?',
      resposta: ['[PREENCHER: confirmar se a participação é gratuita para quem propõe desafios]'],
    },
    {
      pergunta: 'Como sei se fui selecionado ou selecionada?',
      resposta: ['A coordenação entra em contato pelo e-mail informado no formulário. [PREENCHER: prazo]'],
    },
    {
      pergunta: 'Posso participar de mais de um projeto?',
      resposta: ['[PREENCHER: regra do programa]'],
    },
    {
      pergunta: 'As horas de extensão contam para o meu curso?',
      resposta: ['[PREENCHER: como as horas são registradas e validadas]'],
    },
    {
      pergunta: 'Como meus dados são usados?',
      resposta: [
        'Os dados informados nos formulários são usados só para a organização do programa, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).',
        `Para pedir acesso, correção ou exclusão dos seus dados, escreva para [CONFIRMAR: ${EMAIL_PROGRAMA}].`,
      ],
      link: {
        rotulo: 'Política de Privacidade e Proteção de Dados Pessoais da UFSCar',
        href: POLITICA_PRIVACIDADE_URL,
        descricao: 'PDF',
      },
    },
  ],

  contato: {
    titulo: 'Fale com o programa',
    itens: [
      { rotulo: 'E-mail', valor: `[CONFIRMAR: ${EMAIL_PROGRAMA}]` },
      { rotulo: 'Telefone', valor: '[PREENCHER: telefone]' },
      { rotulo: 'Endereço', valor: '[PREENCHER: sala, prédio e campus]' },
      { rotulo: 'Redes sociais', valor: '[PREENCHER: se houver]' },
    ],
  },
};
