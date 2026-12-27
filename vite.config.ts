import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    projects: [
      {
        test: {
          environment: 'node',
          include: ['**\/*.{test,spec}.?(c|m)[jt]s!(x|.snap)'],
          name: 'node tests',
        },
      },
      {
        test: {
          browser: {
            enabled: true,
            provider: playwright(),
            // https://vitest.dev/config/browser/playwright
            instances: [{ browser: 'chromium' }],
          },
          include: ['**\/*.{test,spec}.?(c|m)[jt]sx'],
          name: 'browser tests',
        },
      },
    ],
  },
});
