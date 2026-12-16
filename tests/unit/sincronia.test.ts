import { existsSync, readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { FONTE, PRIVADAS, publico } from '../../scripts/formularios-publicos.mjs';

const copia = () => JSON.parse(readFileSync('src/data/formularios.json', 'utf8'));

test('a cópia não leva o endereço do Apps Script, a planilha nem o e-mail de aviso', () => {
  const dados = copia();
  for (const k of PRIVADAS) expect(dados).not.toHaveProperty(k);
  expect(readFileSync('src/data/formularios.json', 'utf8')).not.toMatch(/script\.google\.com|macros\/s\//);
});

test.skipIf(!existsSync(FONTE))('cópia igual à fonte do Google Sites, sem as chaves privadas', () =>
  expect(copia()).toEqual(publico(JSON.parse(readFileSync(FONTE, 'utf8')))));
