import { type CollectionEntry, getCollection } from 'astro:content';
import { site } from './data.ts';

const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) =>
  a.data.order - b.data.order;

export const getCampuses = async () => (await getCollection('campuses')).sort(byOrder);
export const getBoard = async () => (await getCollection('board')).sort(byOrder);
export const getPartners = async () => (await getCollection('partners')).sort(byOrder);
export const getPhotos = async () => (await getCollection('photos')).sort(byOrder);
export const getGuide = async () => (await getCollection('guide')).sort(byOrder);

export const getFaculty = async () =>
  (await getCollection('faculty')).sort((a, b) =>
    a.data.name.localeCompare(b.data.name, site.locale),
  );

export const getNews = async () =>
  (await getCollection('news', ({ data }) => import.meta.env.DEV || !data.draft)).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id),
  );

export const getEvents = async () =>
  (await getCollection('events')).sort((a, b) => b.data.start.getTime() - a.data.start.getTime());

export const fullAddress = ({ data }: CollectionEntry<'campuses'>) =>
  [data.address, data.name, site.address.state, data.postalCode].filter(Boolean).join(', ');
