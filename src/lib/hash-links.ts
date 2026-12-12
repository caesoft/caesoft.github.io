import { ROUTES } from '../i18n/routes.ts';

/** Hash links that also open a page, so they can be printed or shared. */
export const HASH_LINKS: Record<string, string> = {
  '#about': ROUTES.about.pt,
  '#social-media': ROUTES.events.pt,
  '#directorship': ROUTES.board.pt,
  '#course': ROUTES.course.pt,
  '#campus': ROUTES.campuses.pt,
  '#resources': ROUTES.resources.pt,
  '#partners': ROUTES.partners.pt,
};
