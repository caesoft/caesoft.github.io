import rss from '@astrojs/rss';
import { useTexts } from '../i18n/index.ts';
import { HTML_LANG, type Locale } from '../i18n/locales.ts';
import { newsPath } from '../i18n/routes.ts';
import { getNews, getText } from './content.ts';
import { site } from './data.ts';

export async function newsFeed(locale: Locale, origin: URL): Promise<Response> {
  const t = useTexts(locale).news;
  const items = (await getNews()).map(async ({ id, data }) => {
    const { title, summary } = (await getText('newsTexts', id, locale)).data;
    return {
      title,
      description: summary,
      pubDate: data.published,
      link: newsPath(id)[locale],
    };
  });
  return rss({
    title: `${t.title}, ${site.name}`,
    description: t.rssDescription,
    site: origin,
    trailingSlash: false,
    customData: `<language>${HTML_LANG[locale]}</language>`,
    items: await Promise.all(items),
  });
}
