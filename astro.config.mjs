import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://bashermx.github.io',
  base: '/alejandro-barcenas/',
  vite: {
    plugins: [tailwindcss()],
  },
});
