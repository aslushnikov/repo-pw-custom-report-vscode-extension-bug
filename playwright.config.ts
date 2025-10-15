import { defineConfig } from '@playwright/test';

export default defineConfig({
  // Use custom reporter that will cause the hang.
  reporter: [['./my-reporter.ts']],
});

