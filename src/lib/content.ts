import { type CollectionEntry, getCollection } from 'astro:content';
import type { Locale } from '../i18n/locales.ts';
import { site } from './data.ts';

type TextCollection = 'newsTexts' | 'eventTexts' | 'campusTexts' | 'guideTexts' | 'pages';

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) =>
  a.data.order - b.data.order;

/** The Markdown file of an item in one language. */
export async function getText<C extends TextCollection>(
  collection: C,
  id: string,
  locale: Locale,
): Promise<CollectionEntry<C>> {
  const text = (await getCollection(collection)).find((entry) => entry.id === `${id}/${locale}`);
  if (!text) throw new Error(`Missing ${locale}.md for "${id}" in ${collection}`);
  return text;
}

export const getCampuses = async () => (await getCollection('campuses')).sort(byOrder);
export const getBoard = async () => (await getCollection('board')).sort(byOrder);
export const getPartners = async () => (await getCollection('partners')).sort(byOrder);
export const getPhotos = async () => (await getCollection('photos')).sort(byOrder);
export const getGuide = async () => (await getCollection('guide')).sort(byOrder);

export const getFaculty = async () =>
  (await getCollection('faculty')).sort((a, b) => a.data.name.localeCompare(b.data.name, 'pt-BR'));

export const getNews = async () =>
  (await getCollection('news', ({ data }) => import.meta.env.DEV || !data.draft)).sort(
    (a, b) => b.data.month.localeCompare(a.data.month) || a.id.localeCompare(b.id),
  );

export const getEvents = async () =>
  (await getCollection('events')).sort((a, b) => b.data.start.getTime() - a.data.start.getTime());

export const fullAddress = ({ data }: CollectionEntry<'campuses'>) =>
  [data.address, data.name, site.address.state, data.postalCode].filter(Boolean).join(', ');
