/** Página Desafios. Fatos: docs/fatos.md (Desafios). */
import type { Pagina } from './tipos';

export interface TipoDesafio {
  icone: string;
  titulo: string;
  exemplos: string;
}

export const pagina: Pagina & {
  lead: string;
  abertura: { frase: string; continuacao: string };
  oQueE: { titulo: string; paragrafos: string[]; destaque: string };
  tipos: { titulo: string; sociais: TipoDesafio[]; privado: TipoDesafio & { condicoes: string } };
  depois: { titulo: string; nota: string; passos: string[]; ressalva: string };
  form: { titulo: string };
} = {
  titulo: 'Desafios',
  descricao: 'Cadastre um problema real para estudantes e servidores da UFSCar trabalharem junto com você.',
  lead: 'Traga um problema real. Estudantes e servidores da UFSCar trabalham nele junto com você.',
  abertura: {
    frase: 'Traga um problema real.',
    continuacao: 'Estudantes e servidores da UFSCar trabalham nele junto com você.',
  },

  oQueE: {
    titulo: 'O que é um desafio',
    paragrafos: [
      'Um desafio é um problema concreto que uma pessoa, uma comunidade ou uma organização enfrenta e que pode ser trabalhado com o conhecimento da universidade.',
      'No PROEX, os desafios são o ponto de partida dos projetos: estudantes e servidores se reúnem para entender o problema e construir soluções junto com quem o apresentou.',
    ],
    destaque: 'Qualquer pessoa pode cadastrar um desafio, sem precisar ter vínculo com a universidade.',
  },

  tipos: {
    titulo: 'Que tipo de problema cabe aqui',
    sociais: [
      { icone: 'maos', titulo: 'Vulnerabilidade social', exemplos: 'Acesso a direitos, renda ou moradia.' },
      { icone: 'folha', titulo: 'Meio ambiente', exemplos: 'Descarte de resíduos ou preservação de uma área verde.' },
      { icone: 'saude', titulo: 'Saúde', exemplos: 'Campanhas de prevenção ou apoio a uma unidade de saúde.' },
      { icone: 'livro', titulo: 'Educação', exemplos: 'Reforço escolar ou alfabetização digital.' },
      { icone: 'mais', titulo: 'Outros temas', exemplos: 'Cultura, esporte, moradia, mobilidade e outras demandas da comunidade.' },
    ],
    privado: {
      icone: 'loja',
      titulo: 'Setor privado',
      exemplos: 'Empresas e empreendedores: melhorar um processo, entender um público ou desenvolver uma ideia.',
      condicoes: '[PREENCHER: condições para desafios privados, como contrapartidas ou acordos]',
    },
  },

  depois: {
    titulo: 'O que acontece depois do cadastro',
    nota: '[PREENCHER: etapas a confirmar com a coordenação]',
    passos: [
      'A coordenação analisa o desafio. [PREENCHER: prazo de resposta]',
      'Se ele for selecionado, entramos em contato para uma conversa com a equipe.',
      'A equipe desenvolve o projeto junto com você e apresenta os resultados.',
    ],
    ressalva:
      'Nem todo desafio pode ser atendido de imediato. [PREENCHER: o que acontece com os desafios não selecionados, por exemplo se ficam registrados para ciclos futuros]',
  },

  form: { titulo: 'Cadastre um desafio' },
};
