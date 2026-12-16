// Copia os campos dos formulários do Google Sites para este projeto, sem as chaves privadas.
import { readFileSync, writeFileSync } from 'node:fs';
import { FONTE, publico } from './formularios-publicos.mjs';

const dados = publico(JSON.parse(readFileSync(FONTE, 'utf8')));
writeFileSync(new URL('../src/data/formularios.json', import.meta.url), JSON.stringify(dados, null, 2) + '\n');
console.log('formularios.json sincronizado (sem endpoint, planilha e e-mail de aviso)');
