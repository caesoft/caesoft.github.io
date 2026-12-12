import type { APIRoute, GetStaticPaths } from 'astro';
import { fill, useTexts } from '../../i18n/index.ts';
import { LOCALES, type Locale } from '../../i18n/locales.ts';
import { campusPath, eventPath, newsPath, ROUTES } from '../../i18n/routes.ts';
import { getCampuses, getEvents, getNews, getText } from '../../lib/content.ts';
import { site } from '../../lib/data.ts';
import { formatEventDate, formatMonth } from '../../lib/format.ts';
import { ogImagePath } from '../../lib/og.ts';
import { renderOgImage } from '../../lib/og-image.ts';

type Card = { path: string; title: string; detail?: string };

const SECTIONS = [
  'curriculum',
  'faculty',
  'campuses',
  'guide',
  'resources',
  'board',
  'events',
  'news',
  'partners',
] as const;
const PROSE = ['about', 'privacy', 'terms'] as const;

const toParam = (path: string) => ogImagePath(path).replace(/^\/og\/|\.png$/g, '');

async function listCards(locale: Locale): Promise<Card[]> {
  const texts = useTexts(locale);
  const fullName = site.fullName[locale];
  const detail = `${texts.course.title}, ${site.university.shortName}`;
  const prose = PROSE.map(async (page) => ({
    path: ROUTES[page][locale],
    title: (await getText('pages', page, locale)).data.title,
    detail: fullName,
  }));
  const news = (await getNews()).map(async ({ id, data }) => ({
    path: newsPath(id)[locale],
    title: (await getText('newsTexts', id, locale)).data.title,
    detail: formatMonth(data.month, locale),
  }));
  const events = (await getEvents()).map(async ({ id, data }) => ({
    path: eventPath(id)[locale],
    title: (await getText('eventTexts', id, locale)).data.title,
    detail: `${formatEventDate(data.start, locale)}, ${data.venue.city}`,
  }));

  return [
    { path: ROUTES.home[locale], title: texts.home.title, detail: fullName },
    {
      path: ROUTES.course[locale],
      title: texts.course.title,
      detail: site.university.name[locale],
    },
    ...SECTIONS.map((key) => ({ path: ROUTES[key][locale], title: texts[key].title, detail })),
    ...(await getCampuses()).map(({ id, data }) => ({
      path: campusPath(id)[locale],
      title: data.name,
      detail: fill(texts.campuses.campusLead, { number: data.number }),
    })),
    ...(await Promise.all([...prose, ...news, ...events])),
  ];
}

export const getStaticPaths = (async () => {
  const cards = await Promise.all(LOCALES.map(listCards));
  return [{ path: '/404', title: useTexts('pt').notFound.title }, ...cards.flat()].map((card) => ({
    params: { path: toParam(card.path) },
    props: card,
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<Card> = async ({ props }) =>
  new Response(await renderOgImage(props), { headers: { 'Content-Type': 'image/png' } });
