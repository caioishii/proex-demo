import { describe, expect, test } from 'vitest';
import { gerarOnda, type OpcoesOnda } from '../../src/lib/onda';

const base: OpcoesOnda = { semente: 7, origem: [0.92, 1.05], largura: 2400, altura: 1000, tema: 'escuro', tamanho: 'grande' };

describe('gerarOnda', () => {
  test('é determinística', () => {
    expect(gerarOnda(base)).toBe(gerarOnda(base));
    expect(gerarOnda({ ...base, semente: 8 })).not.toBe(gerarOnda(base));
  });
  test('respeita o peso máximo', () => {
    expect(gerarOnda(base).length).toBeLessThanOrEqual(25_000);
    expect(gerarOnda({ ...base, tamanho: 'pequena', largura: 800, altura: 500 }).length).toBeLessThanOrEqual(8_000);
  });
  test('tem exatamente um anel em pêssego', () => {
    expect(gerarOnda(base).match(/stroke="#fdb46e"/gi)).toHaveLength(1);
  });
  test('é decorativa e sem desfoque pesado', () => {
    const s = gerarOnda(base);
    expect(s).toContain('aria-hidden="true"');
    expect(s).toContain('focusable="false"');
    expect(s).not.toContain('feGaussianBlur');
  });
  test('fundo conforme o tema', () => {
    expect(gerarOnda(base)).toMatch(/fill="#25084f"/i);
    expect(gerarOnda({ ...base, tema: 'claro' })).toMatch(/fill="#eef2f7"/i);
  });
  test('ids únicos por semente (várias ondas na mesma página)', () => {
    const ids = (s: string) => [...s.matchAll(/id="([^"]+)"/g)].map((m) => m[1]);
    const a = ids(gerarOnda(base));
    const b = ids(gerarOnda({ ...base, semente: 8 }));
    expect(a.length).toBeGreaterThan(0);
    expect(a.filter((x) => b.includes(x))).toEqual([]);
  });
});
