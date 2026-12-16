import { expect, test } from '@playwright/test';
import { NAVEGACAO } from '../../src/conteudo/site';

/** Percorre a página com Tab e confere que todo elemento focado tem contorno visível. */
for (const { caminho } of NAVEGACAO) {
  test(`foco sempre visível com Tab: ${caminho}`, async ({ page }) => {
    await page.goto('.' + caminho);
    const semFoco: string[] = [];
    const vistos = new Set<string>();
    for (let i = 0; i < 120; i++) {
      await page.keyboard.press('Tab');
      const info = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body) return null;
        const visivel = (e: Element) => {
          const s = getComputedStyle(e);
          return (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none';
        };
        const alvo = el.closest('label') ?? el;
        const id = el.id || el.getAttribute('name') || el.textContent?.trim().slice(0, 30) || el.tagName;
        return { id: `${el.tagName}:${id}:${el.getAttribute('value') ?? ''}`, ok: visivel(el) || visivel(alvo) };
      });
      if (!info || vistos.has(info.id)) break;
      vistos.add(info.id);
      if (!info.ok) semFoco.push(info.id);
    }
    expect(vistos.size).toBeGreaterThan(5);
    expect(semFoco).toEqual([]);
  });
}
