export const ROUTES = {
  home: '/',
  about: '/sobre',
  board: '/diretoria',
  course: '/curso',
  curriculum: '/curso/grade',
  faculty: '/curso/docentes',
  campuses: '/campi',
  guide: '/guia-do-calouro',
  resources: '/recursos',
  events: '/acoes',
  news: '/noticias',
  partners: '/parceiros',
  privacy: '/politica-privacidade',
  terms: '/termos-uso',
} as const;

export const campusPath = (id: string) => `${ROUTES.campuses}/${id}`;
export const eventPath = (id: string) => `${ROUTES.events}/${id}`;
export const newsPath = (id: string) => `${ROUTES.news}/${id}`;

/** Hash links that also open a page, so they can be printed or shared. */
export const HASH_LINKS: Record<string, string> = {
  '#about': ROUTES.about,
  '#social-media': ROUTES.events,
  '#directorship': ROUTES.board,
  '#course': ROUTES.course,
  '#campus': ROUTES.campuses,
  '#resources': ROUTES.resources,
  '#partners': ROUTES.partners,
};
