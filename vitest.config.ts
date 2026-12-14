import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/tests/**/*.test.ts'],
    env: {
      DATABASE_URL: 'postgres://test:test@localhost:5432/test',
      JWT_SECRET: 'test-secret',
      SMTP_HOST: 'localhost',
      SMTP_USER: 'test',
      SMTP_PASS: 'test',
      MAIL_FROM: 'test@example.com',
    },
  },
});