// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { lerRascunho, salvarRascunho } from '../../src/lib/formularios/rascunho';
import type { Campo } from '../../src/lib/formularios/tipos';

const campos = [
  { nome: 'nome', rotulo: 'Nome', tipo: 'texto' },
  { nome: 'areas', rotulo: 'Áreas', tipo: 'multi', opcoes: [{ valor: 'Outro', titulo: 'Outra', outro: true }] },
] as Campo[];
const CHAVE = 'proex-demo-rascunho-alunos';

describe('rascunho', () => {
  beforeEach(() => localStorage.clear());
  it('sem rascunho', () => expect(lerRascunho('alunos', campos)).toEqual({}));
  it('JSON quebrado é ignorado', () => {
    localStorage.setItem(CHAVE, '{quebrado');
    expect(lerRascunho('alunos', campos)).toEqual({});
  });
  it('descarta campos que não existem mais e tipos errados', () => {
    localStorage.setItem(CHAVE, JSON.stringify({ nome: 'Ana', antigo: 'x', areas: 5 }));
    expect(lerRascunho('alunos', campos)).toEqual({ nome: 'Ana' });
  });
  it('rascunho que não é objeto é ignorado', () => {
    localStorage.setItem(CHAVE, '[1,2]');
    expect(lerRascunho('alunos', campos)).toEqual({});
  });
  it('salva e lê de volta, incluindo o texto de "outro"', () => {
    salvarRascunho('alunos', { nome: 'Ana', areas: ['Outro'], areas_outro: 'Cultura' });
    expect(lerRascunho('alunos', campos)).toEqual({ nome: 'Ana', areas: ['Outro'], areas_outro: 'Cultura' });
  });
  it('corta textos acima do limite do campo', () => {
    const comLimite = [
      { nome: 'titulo', rotulo: 'Título', tipo: 'texto', max: 5 },
      { nome: 'ingresso', rotulo: 'Ano', tipo: 'ano' },
      ...campos,
    ] as Campo[];
    salvarRascunho('alunos', { titulo: 'abcdefgh', ingresso: '20245', areas_outro: 'x'.repeat(300), nome: 'y'.repeat(300) });
    const r = lerRascunho('alunos', comLimite);
    expect(r.titulo).toBe('abcde');
    expect(r.ingresso).toBe('2024');
    expect(r.areas_outro).toHaveLength(200);
    expect(r.nome).toHaveLength(300);
  });
});
