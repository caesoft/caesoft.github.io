import { getCollection } from 'astro:content';
import type { APIRoute, GetStaticPaths } from 'astro';
import { fill, texts } from '../../i18n/index.ts';
import { getCampuses, getEvents, getNews } from '../../lib/content.ts';
import { site } from '../../lib/data.ts';
import { formatDate, formatEventDate } from '../../lib/format.ts';
import { ogImagePath } from '../../lib/og.ts';
import { renderOgImage } from '../../lib/og-image.ts';
import { campusPath, eventPath, newsPath, ROUTES } from '../../lib/routes.ts';

type Card = { path: string; title: string; detail?: string };

const toParam = (path: string) => ogImagePath(path).replace(/^\/og\/|\.png$/g, '');

async function listCards(): Promise<Card[]> {
  const detail = `${texts.course.title}, ${site.university.shortName}`;
  const pages = [
    [ROUTES.curriculum, texts.curriculum.title],
    [ROUTES.faculty, texts.faculty.title],
    [ROUTES.campuses, texts.campuses.title],
    [ROUTES.guide, texts.guide.title],
    [ROUTES.resources, texts.resources.title],
    [ROUTES.board, texts.board.title],
    [ROUTES.events, texts.events.title],
    [ROUTES.news, texts.news.title],
    [ROUTES.partners, texts.partners.title],
    ['/404', texts.notFound.title],
  ] as const;

  return [
    { path: ROUTES.home, title: texts.home.title, detail: site.fullName },
    { path: ROUTES.course, title: texts.course.title, detail: site.university.name },
    ...pages.map(([path, title]) => ({ path, title, detail })),
    ...(await getCollection('pages')).map(({ id, data }) => ({
      path: `/${id}`,
      title: data.title,
      detail: site.fullName,
    })),
    ...(await getCampuses()).map(({ id, data }) => ({
      path: campusPath(id),
      title: data.name,
      detail: fill(texts.campuses.campusLead, { number: data.number }),
    })),
    ...(await getNews()).map(({ id, data }) => ({
      path: newsPath(id),
      title: data.title,
      detail: formatDate(data.date),
    })),
    ...(await getEvents()).map(({ id, data }) => ({
      path: eventPath(id),
      title: data.title,
      detail: `${formatEventDate(data.start)}, ${data.venue.city}`,
    })),
  ];
}

export const getStaticPaths = (async () =>
  (await listCards()).map((card) => ({
    params: { path: toParam(card.path) },
    props: card,
  }))) satisfies GetStaticPaths;

export const GET: APIRoute<Card> = async ({ props }) =>
  new Response(await renderOgImage(props), { headers: { 'Content-Type': 'image/png' } });
