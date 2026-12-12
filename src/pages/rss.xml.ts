import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { texts } from '../i18n/index.ts';
import { getNews } from '../lib/content.ts';
import { site as facts } from '../lib/data.ts';
import { newsPath } from '../lib/routes.ts';

export const GET: APIRoute = async ({ site }) =>
  rss({
    title: `${texts.news.title}, ${facts.name}`,
    description:
      'Conquistas, avisos e oportunidades para estudantes de Engenharia de Software da UEPA.',
    site: site as URL,
    trailingSlash: false,
    customData: `<language>${facts.locale}</language>`,
    items: (await getNews()).map(({ id, data }) => ({
      title: data.title,
      description: data.summary,
      pubDate: data.date,
      link: newsPath(id),
    })),
  });
