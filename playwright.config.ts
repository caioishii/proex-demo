import { defineConfig } from '@playwright/test';

// BASE_URL_E2E permite rodar a mesma suíte contra o site publicado (sem servidor local).
const remoto = process.env.BASE_URL_E2E;

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 30_000,
  reporter: [['list']],
  use: {
    channel: 'msedge',
    baseURL: remoto ?? 'http://localhost:4321/proex-demo/',
  },
  webServer: remoto
    ? undefined
    : {
        command: 'npm run build && npm run preview -- --port 4321',
        url: 'http://localhost:4321/proex-demo/',
        reuseExistingServer: false,
        timeout: 180_000,
      },
});
