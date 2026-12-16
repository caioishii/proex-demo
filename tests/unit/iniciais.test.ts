import { expect, it } from 'vitest';
import { iniciais } from '../../src/lib/iniciais';

it('nome e sobrenome', () => expect(iniciais('Rui Tadashi Yoshino')).toBe('RY'));
it('um nome só', () => expect(iniciais('Ana')).toBe('A'));
it('espaços sobrando e minúsculas', () => expect(iniciais('  maria   de  souza ')).toBe('MS'));
it('nome ainda pendente', () => expect(iniciais('[PREENCHER: nome]')).toBe('?'));
it('vazio', () => expect(iniciais('')).toBe('?'));
it('acentos', () => expect(iniciais('Érica Ângelo')).toBe('ÉÂ'));
