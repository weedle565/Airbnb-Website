import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss(), react()],

  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setup.js',
  },

  server: {
    port: 3000,
  },
});