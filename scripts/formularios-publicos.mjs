// Campos dos formulários vêm do projeto do Google Sites. Para o repositório público
// e para o site, tiramos o que não pode vazar: o endereço do Apps Script em produção,
// o ID da planilha e o e-mail que recebe os avisos.
export const FONTE = 'C:/Users/caioi/OneDrive/Documentos/proex/formularios/site/formularios.json';
export const PRIVADAS = ['endpoint', 'planilhaId', 'emailCoordenacao'];

export function publico(dados) {
  const copia = { ...dados };
  for (const k of PRIVADAS) delete copia[k];
  return copia;
}
