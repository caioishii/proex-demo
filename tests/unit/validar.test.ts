import { describe, expect, it } from 'vitest';
import type { Campo } from '../../src/lib/formularios/tipos';
import { campoVisivel, validarCampo } from '../../src/lib/formularios/validar';

const c = (x: Partial<Campo>) => ({ nome: 'x', rotulo: 'X', tipo: 'texto', ...x }) as Campo;

describe('validarCampo', () => {
  it('obrigatório vazio', () => expect(validarCampo(c({ obrigatorio: true }), '  ')).toBe('Preencha este campo.'));
  it('opcional vazio', () => expect(validarCampo(c({ tipo: 'tel' }), '')).toBeNull());
  it('e-mail inválido', () =>
    expect(validarCampo(c({ tipo: 'email', obrigatorio: true }), 'x@y')).toBe(
      'Confira o e-mail: ele precisa ter o formato nome@provedor.com.',
    ));
  it('e-mail válido', () => expect(validarCampo(c({ tipo: 'email' }), 'ana@exemplo.com.br')).toBeNull());
  it('ano curto', () =>
    expect(validarCampo(c({ tipo: 'ano', obrigatorio: true }), '24')).toBe('Informe o ano com 4 dígitos, por exemplo 2024.'));
  it('ano no futuro distante', () => expect(validarCampo(c({ tipo: 'ano' }), '2999')).not.toBeNull());
  it('ano válido', () => expect(validarCampo(c({ tipo: 'ano' }), '2024')).toBeNull());
  it('múltipla escolha obrigatória vazia usa a mensagem do campo', () =>
    expect(validarCampo(c({ tipo: 'multi', obrigatorio: true, msg: 'Escolha pelo menos uma área.' }), [])).toBe(
      'Escolha pelo menos uma área.',
    ));
  it('escolha obrigatória sem mensagem própria', () =>
    expect(validarCampo(c({ tipo: 'escolha', obrigatorio: true }), [])).toBe('Escolha uma opção.'));
  it('escolha marcada', () => expect(validarCampo(c({ tipo: 'cartoes', obrigatorio: true }), ['A'])).toBeNull());
});

describe('campoVisivel', () => {
  it('sem condição', () => expect(campoVisivel(c({}), () => [])).toBe(true));
  it('igual', () => {
    const campo = c({ mostrarSe: { campo: 'perfil', igual: 'Empresa' } });
    expect(campoVisivel(campo, () => ['Empresa'])).toBe(true);
    expect(campoVisivel(campo, () => ['Outra'])).toBe(false);
    expect(campoVisivel(campo, () => [])).toBe(false);
  });
  it('diferente', () => {
    const campo = c({ mostrarSe: { campo: 'perfil', diferente: 'Pessoa física' } });
    expect(campoVisivel(campo, () => ['Empresa'])).toBe(true);
    expect(campoVisivel(campo, () => ['Pessoa física'])).toBe(false);
  });
});
