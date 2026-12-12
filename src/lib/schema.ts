import type { CollectionEntry } from 'astro:content';
import { texts } from '../i18n/index.ts';
import { course, site } from './data.ts';
import { campusPath, eventPath, newsPath, ROUTES } from './routes.ts';

type JsonLd = Record<string, unknown>;

const university = {
  '@type': 'CollegeOrUniversity',
  name: site.university.name,
  alternateName: site.university.shortName,
  url: site.university.url,
};

const organizationId = (origin: URL) => new URL('/#organization', origin).href;

export const organization = (origin: URL, cities: string[]): JsonLd => ({
  '@type': 'Organization',
  '@id': organizationId(origin),
  name: site.name,
  alternateName: [site.fullName, `${site.name} ${site.university.shortName}`],
  url: origin.href,
  logo: new URL('/logo.png', origin).href,
  description: site.definition,
  email: site.email,
  telephone: site.phone.link,
  areaServed: cities.map((name) => ({ '@type': 'City', name })),
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.state,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  parentOrganization: university,
  sameAs: [site.links.instagram, site.links.linkedin, site.links.github],
});

export const website = (origin: URL): JsonLd => ({
  '@type': 'WebSite',
  '@id': new URL('/#website', origin).href,
  name: site.name,
  url: origin.href,
  inLanguage: site.locale,
  publisher: { '@id': organizationId(origin) },
});

export const breadcrumbs = (origin: URL, trail: { name: string; path: string }[]): JsonLd => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(({ name, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: new URL(path, origin).href,
  })),
});

export const courseSchema = (origin: URL, description: string): JsonLd => ({
  '@type': 'Course',
  name: texts.course.credential,
  description,
  url: new URL(ROUTES.course, origin).href,
  inLanguage: site.locale,
  provider: university,
  educationalCredentialAwarded: texts.course.credential,
  timeRequired: `PT${course.clockHours.total}H`,
});

export const campusSchema = (origin: URL, { id, data }: CollectionEntry<'campuses'>): JsonLd => ({
  '@type': 'CollegeOrUniversity',
  name: `${site.university.shortName} ${data.number}, ${data.name}`,
  url: new URL(campusPath(id), origin).href,
  email: data.email,
  parentOrganization: university,
  address: {
    '@type': 'PostalAddress',
    streetAddress: data.address,
    addressLocality: data.name,
    addressRegion: site.address.state,
    ...(data.postalCode && { postalCode: data.postalCode }),
    addressCountry: site.address.country,
  },
});

export const newsSchema = (
  origin: URL,
  { id, data }: CollectionEntry<'news'>,
  imageUrl: string,
): JsonLd => ({
  '@type': 'NewsArticle',
  headline: data.title,
  description: data.summary,
  datePublished: data.date.toISOString(),
  image: [imageUrl],
  url: new URL(newsPath(id), origin).href,
  author: { '@id': organizationId(origin) },
  publisher: { '@id': organizationId(origin) },
  ...(data.source && { isBasedOn: data.source.url }),
});

export const eventSchema = (
  origin: URL,
  { id, data }: CollectionEntry<'events'>,
  imageUrl: string,
): JsonLd => ({
  '@type': 'Event',
  name: data.title,
  description: data.summary,
  startDate: data.start.toISOString(),
  endDate: data.end.toISOString(),
  eventStatus: 'https://schema.org/EventScheduled',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Place',
    name: data.venue.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: data.venue.address,
      addressLocality: data.venue.city,
      addressRegion: site.address.state,
      addressCountry: site.address.country,
    },
  },
  image: [imageUrl],
  url: new URL(eventPath(id), origin).href,
  organizer: data.organizers.map((name) =>
    name === site.name ? { '@id': organizationId(origin) } : { '@type': 'Organization', name },
  ),
});
