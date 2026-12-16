import { describe, expect, it } from 'vitest';
import { prepararFormulario } from '../../src/lib/formularios/preparar';

describe('prepararFormulario', () => {
  const f = prepararFormulario('desafios');
  it('mantém os dados do formulário', () => {
    expect(f.prefixo).toBe('DES');
    expect(f.etapas).toHaveLength(3);
  });
  it('aviso de privacidade sem [PREENCHER] e com instituição e e-mail', () => {
    expect(f.aviso).not.toContain('[PREENCHER');
    expect(f.aviso).toContain('Universidade Federal de São Carlos (UFSCar)');
    expect(f.aviso).toContain('[CONFIRMAR: proex.extensao2026@gmail.com]');
    expect(f.aviso).toContain('analisar e desenvolver o desafio no PROEX');
  });
  it('os três formulários existem', () => {
    expect(prepararFormulario('alunos').prefixo).toBe('ALU');
    expect(prepararFormulario('servidores').prefixo).toBe('SER');
  });
});
