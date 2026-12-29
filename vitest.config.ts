import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
    exclude: ['tests/acceptance/**', 'node_modules/**', 'dist/**'],
  },
});
