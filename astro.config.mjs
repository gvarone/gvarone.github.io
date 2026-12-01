// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Cuando tengas dominio propio, cambiá `site` (p. ej. 'https://guidoalvarez.dev').
export default defineConfig({
  site: 'https://gvarone.github.io',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  vite: { plugins: [tailwindcss()] },
});
