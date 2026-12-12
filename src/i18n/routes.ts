import type { Locale } from './locales.ts';

export const ROUTES = {
  home: { pt: '/', en: '/en' },
  about: { pt: '/sobre', en: '/en/about' },
  board: { pt: '/diretoria', en: '/en/board' },
  course: { pt: '/curso', en: '/en/course' },
  curriculum: { pt: '/curso/grade', en: '/en/course/curriculum' },
  faculty: { pt: '/curso/docentes', en: '/en/course/faculty' },
  campuses: { pt: '/campi', en: '/en/campuses' },
  guide: { pt: '/guia-do-calouro', en: '/en/freshman-guide' },
  resources: { pt: '/recursos', en: '/en/resources' },
  events: { pt: '/acoes', en: '/en/events' },
  news: { pt: '/noticias', en: '/en/news' },
  partners: { pt: '/parceiros', en: '/en/partners' },
  privacy: { pt: '/politica-privacidade', en: '/en/privacy' },
  terms: { pt: '/termos-uso', en: '/en/terms' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof ROUTES;
export type LocalizedPath = Record<Locale, string>;

const child = (parent: LocalizedPath, id: string): LocalizedPath => ({
  pt: `${parent.pt}/${id}`,
  en: `${parent.en}/${id}`,
});

export const campusPath = (id: string) => child(ROUTES.campuses, id);
export const eventPath = (id: string) => child(ROUTES.events, id);
export const newsPath = (id: string) => child(ROUTES.news, id);
export const RSS: LocalizedPath = { pt: '/rss.xml', en: '/en/rss.xml' };
