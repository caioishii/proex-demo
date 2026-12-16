import { describe, expect, it } from 'vitest';

const modulos = import.meta.glob('../../src/conteudo/*.ts', { eager: true }) as Record<string, Record<string, unknown>>;

function textos(valor: unknown): string[] {
  if (typeof valor === 'string') return [valor];
  if (Array.isArray(valor)) return valor.flatMap(textos);
  if (valor && typeof valor === 'object') return Object.values(valor).flatMap(textos);
  return [];
}

describe('conteúdo', () => {
  it('existe pelo menos um módulo de conteúdo', () => expect(Object.keys(modulos).length).toBeGreaterThan(0));

  for (const [arquivo, mod] of Object.entries(modulos)) {
    const todos = textos(mod);
    it(`${arquivo}: sem restos dos rascunhos`, () => {
      for (const t of todos) expect(t, t).not.toMatch(/Onde colar|\[BOTÃO|\[FORMULÁRIO/);
    });
    it(`${arquivo}: colchetes só como [PREENCHER ou [CONFIRMAR`, () => {
      for (const t of todos) for (const m of t.matchAll(/\[/g)) expect(t.slice(m.index), t).toMatch(/^\[(PREENCHER|CONFIRMAR)/);
    });
  }
});
