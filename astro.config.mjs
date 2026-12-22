import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://rabbit-and-riddle.github.io',
  base: '/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [react()],
  vite: { resolve: { alias: { '@': new URL('./src', import.meta.url).pathname } }, build: { cssMinify: false } },
});
