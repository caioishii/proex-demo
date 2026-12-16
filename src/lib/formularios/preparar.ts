import dados from '../../data/formularios.json';
import { EMAIL_PROGRAMA, INSTITUICAO } from '../../conteudo/site';
import type { DefFormulario, IdFormulario } from './tipos';

/** Formulário pronto para a página, com o aviso de privacidade já preenchido. */
export function prepararFormulario(id: IdFormulario): DefFormulario & { aviso: string } {
  const def = (dados.formularios as unknown as DefFormulario[]).find((f) => f.id === id);
  if (!def) throw new Error(`Formulário desconhecido: ${id}`);
  const aviso = dados.aviso
    .replace('{finalidade}', def.finalidade)
    .replace('[PREENCHER: nome da instituição]', INSTITUICAO)
    .replace('[PREENCHER: e-mail do programa]', `[CONFIRMAR: ${EMAIL_PROGRAMA}]`);
  return { ...def, aviso };
}
