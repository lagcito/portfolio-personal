// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Si más adelante usás un repo "existenciallag.github.io", borrá `base`.
export default defineConfig({
  site: 'https://existenciallag.github.io',
  base: '/portfolio-personal',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
});
