import { readFileSync } from 'node:fs';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { parse } from 'yaml';
import { externalLinksHastPlugin } from './src/lib/external-links.ts';

const { url } = parse(readFileSync('src/data/site.yaml', 'utf8'));

export default defineConfig({
  site: url,
  trailingSlash: 'never',
  build: { format: 'file' },
  i18n: { defaultLocale: 'pt', locales: ['pt', 'en'] },
  redirects: { '/loja': '/' },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404') })],
  markdown: {
    processor: satteri({
      hastPlugins: [externalLinksHastPlugin(url)],
    }),
  },
  vite: { plugins: [tailwindcss()] },
});
