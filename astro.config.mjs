// @ts-check
import { defineConfig } from 'astro/config';

// Demonstração publicada em https://caioishii.github.io/proex-demo/
export default defineConfig({
  site: 'https://caioishii.github.io',
  base: '/proex-demo',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
