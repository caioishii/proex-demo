import { describe, expect, it, vi } from 'vitest';

vi.stubEnv('BASE_URL', '/proex-demo/');
const { url } = await import('../../src/lib/url');

describe('url()', () => {
  it('raiz do site', () => expect(url('/')).toBe('/proex-demo/'));
  it('caminho sem barra inicial', () => expect(url('participe/')).toBe('/proex-demo/participe/'));
  it('preserva âncora', () => expect(url('/participe/#servidores')).toBe('/proex-demo/participe/#servidores'));
});
