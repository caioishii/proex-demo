// @ts-check
import { defineConfig } from 'astro/config';

// Demonstração publicada em https://caioishii.github.io/proex-demo/
export default defineConfig({
  site: 'https://caioishii.github.io',
  base: '/proex-demo',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  // Safari 15.4+: mantém o prefixo -webkit- do desfoque das barras.
  vite: { build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari15.4'] } },
});
