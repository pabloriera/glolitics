import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: {
        atlas: fileURLToPath(new URL('./index.html', import.meta.url)),
        documentation: fileURLToPath(new URL('./documentation.html', import.meta.url)),
      },
    },
  },
});
