import { describe, expect, it } from 'vitest';
import { dividirPendencias } from '../../src/lib/pendencias';

describe('dividirPendencias', () => {
  it('texto sem marcas', () =>
    expect(dividirPendencias('Sem marcas.')).toEqual([{ tipo: 'texto', valor: 'Sem marcas.' }]));

  it('uma pendência no meio', () =>
    expect(dividirPendencias('Prazo: [PREENCHER: prazo de resposta].')).toEqual([
      { tipo: 'texto', valor: 'Prazo: ' },
      { tipo: 'pendente', dica: 'prazo de resposta' },
      { tipo: 'texto', valor: '.' },
    ]));

  it('valor a confirmar', () =>
    expect(dividirPendencias('Escreva para [CONFIRMAR: proex.extensao2026@gmail.com]')[1]).toEqual({
      tipo: 'confirmar',
      valor: 'proex.extensao2026@gmail.com',
    }));

  it('várias pendências, dica com dois-pontos', () =>
    expect(
      dividirPendencias('[PREENCHER: a] e [PREENCHER: b: com dois-pontos]').filter((s) => s.tipo === 'pendente'),
    ).toEqual([
      { tipo: 'pendente', dica: 'a' },
      { tipo: 'pendente', dica: 'b: com dois-pontos' },
    ]));

  it('colchete sem fechar fica como texto', () =>
    expect(dividirPendencias('Colchete [sem fechar')).toEqual([{ tipo: 'texto', valor: 'Colchete [sem fechar' }]));

  it('pendência sem dica', () => expect(dividirPendencias('[PREENCHER]')).toEqual([{ tipo: 'pendente', dica: '' }]));

  it('texto vazio', () => expect(dividirPendencias('')).toEqual([]));
});
