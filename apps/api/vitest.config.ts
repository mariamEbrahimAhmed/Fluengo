import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    // Unit tests beside the code (*.spec.ts) and endpoint tests in test/ (*.e2e-spec.ts).
    include: ['**/*.spec.ts', '**/*.e2e-spec.ts'],
  },
});
