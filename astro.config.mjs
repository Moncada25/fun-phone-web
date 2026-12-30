import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/** Stops the build when a text has no Portuguese, French or German translation. */
const translations = {
  name: 'translations',
  hooks: {
    'astro:build:done': ({ logger }) => {
      const missing = [...(globalThis.__missingTexts ?? [])];
      if (missing.length === 0) return;
      for (const text of missing) logger.error(`Missing in src/i18n: ${text}`);
      throw new Error(`${missing.length} texts are missing in src/i18n/{pt,fr,de}.json.`);
    },
  },
};

export default defineConfig({
  output: 'static',
  build: { inlineStylesheets: 'always' },
  site: 'https://moncada25.github.io',
  base: '/fun-phone-web/',
  trailingSlash: 'always',
  integrations: [sitemap(), translations],
  vite: {
    plugins: [tailwindcss()],
  },
});
