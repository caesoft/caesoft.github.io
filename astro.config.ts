import { readFileSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { parse } from 'yaml';

const { url } = parse(readFileSync('src/data/site.yaml', 'utf8'));

export default defineConfig({
  site: url,
  trailingSlash: 'never',
  build: { format: 'file' },
  i18n: { defaultLocale: 'pt', locales: ['pt', 'en'] },
  redirects: { '/loja': '/' },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404') })],
  vite: { plugins: [tailwindcss()] },
});
