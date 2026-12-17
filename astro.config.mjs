// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Si más adelante usás un repo "lagcito.github.io", borrá `base`.
export default defineConfig({
  site: 'https://lagcito.github.io',
  base: '/portfolio-personal',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});
