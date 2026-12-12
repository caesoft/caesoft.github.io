import type { CollectionEntry } from 'astro:content';
import { useTexts } from '../i18n/index.ts';
import { HTML_LANG, type Locale } from '../i18n/locales.ts';
import { campusPath, eventPath, newsPath, ROUTES } from '../i18n/routes.ts';
import { course, site } from './data.ts';

type JsonLd = Record<string, unknown>;

const university = (locale: Locale): JsonLd => ({
  '@type': 'CollegeOrUniversity',
  name: site.university.name[locale],
  alternateName: site.university.shortName,
  url: site.university.url,
});

const organizationId = (origin: URL) => new URL('/#organization', origin).href;

export const organization = (origin: URL, locale: Locale, cities: string[]): JsonLd => ({
  '@type': 'Organization',
  '@id': organizationId(origin),
  name: site.name,
  alternateName: [site.fullName[locale], `${site.name} ${site.university.shortName}`],
  url: origin.href,
  logo: new URL('/logo.png', origin).href,
  description: site.definition[locale],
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
  parentOrganization: university(locale),
  sameAs: [site.links.instagram, site.links.linkedin, site.links.github],
});

export const website = (origin: URL, locale: Locale): JsonLd => ({
  '@type': 'WebSite',
  '@id': new URL('/#website', origin).href,
  name: site.name,
  url: origin.href,
  inLanguage: HTML_LANG[locale],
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

export const courseSchema = (origin: URL, locale: Locale, description: string): JsonLd => ({
  '@type': 'Course',
  name: useTexts(locale).course.credential,
  description,
  url: new URL(ROUTES.course[locale], origin).href,
  inLanguage: HTML_LANG[locale],
  provider: university(locale),
  educationalCredentialAwarded: useTexts(locale).course.credential,
  timeRequired: `PT${course.clockHours.total}H`,
});

export const campusSchema = (
  origin: URL,
  locale: Locale,
  { id, data }: CollectionEntry<'campuses'>,
): JsonLd => ({
  '@type': 'CollegeOrUniversity',
  name: `${site.university.shortName} ${data.number}, ${data.name}`,
  url: new URL(campusPath(id)[locale], origin).href,
  email: data.email,
  parentOrganization: university(locale),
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
  locale: Locale,
  { id, data }: CollectionEntry<'news'>,
  text: CollectionEntry<'newsTexts'>['data'],
  imageUrl: string,
): JsonLd => ({
  '@type': 'NewsArticle',
  headline: text.title,
  description: text.summary,
  datePublished: data.published.toISOString(),
  inLanguage: HTML_LANG[locale],
  image: [imageUrl],
  url: new URL(newsPath(id)[locale], origin).href,
  author: { '@id': organizationId(origin) },
  publisher: { '@id': organizationId(origin) },
  ...(data.source && { isBasedOn: data.source.url }),
});

export const eventSchema = (
  origin: URL,
  locale: Locale,
  { id, data }: CollectionEntry<'events'>,
  text: CollectionEntry<'eventTexts'>['data'],
  imageUrl: string,
): JsonLd => ({
  '@type': 'Event',
  name: text.title,
  description: text.summary,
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
  url: new URL(eventPath(id)[locale], origin).href,
  organizer: data.organizers.map((name) =>
    name === site.name ? { '@id': organizationId(origin) } : { '@type': 'Organization', name },
  ),
});
