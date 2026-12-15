import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  base: '/poc-amc-vocabulary-ch3-3-fillin-astro',
  vite: {
    plugins: [tailwindcss()],
  },
});
