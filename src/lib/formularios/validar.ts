import { ehEscolha, type Campo } from './tipos';

/** Mensagens iguais às do formulário do Google Sites (modelo.html). */
export function validarCampo(campo: Campo, valor: string | string[]): string | null {
  if (ehEscolha(campo)) {
    const marcados = Array.isArray(valor) ? valor : valor ? [valor] : [];
    return campo.obrigatorio && marcados.length === 0 ? (campo.msg ?? 'Escolha uma opção.') : null;
  }
  const v = (Array.isArray(valor) ? valor.join(' ') : valor).trim();
  if (!v) return campo.obrigatorio ? 'Preencha este campo.' : null;
  if (campo.tipo === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))
    return 'Confira o e-mail: ele precisa ter o formato nome@provedor.com.';
  if (campo.tipo === 'ano') {
    const ano = Number(v);
    if (!/^\d{4}$/.test(v) || ano < 1950 || ano > new Date().getFullYear() + 1)
      return 'Informe o ano com 4 dígitos, por exemplo 2024.';
  }
  return null;
}

/** Campo condicional: aparece só quando a escolha de outro campo bate com a regra. */
export function campoVisivel(campo: Campo, marcados: (nome: string) => string[]): boolean {
  const regra = campo.mostrarSe;
  if (!regra) return true;
  const v = marcados(regra.campo)[0];
  if (v === undefined) return false;
  return regra.diferente !== undefined ? v !== regra.diferente : v === regra.igual;
}
