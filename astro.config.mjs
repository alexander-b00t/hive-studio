// Astro 5 — витрина Hive Studio (PoC, React islands круг). output static, i18n en/uk.
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Реальний URL публікації (GitHub Pages); впливає на canonical/sitemap/hreflang
  site: 'https://alexander-b00t.github.io/hive-studio/',
  base: '/hive-studio/',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [react(), sitemap()],
  // Перф (LH render-blocking): 38KB CSS інлайниться в <style> (stable flag build.inlineStylesheets)
  build: { inlineStylesheets: 'always' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'uk', 'ru'],
    routing: {
      prefixDefaultLocale: false, // EN = /, UA = /uk/, RU = /ru/
    },
  },
});
