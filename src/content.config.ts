import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { DEGREES, GUIDE_ICONS, NEWS_ICONS, REGIMES, SHIFTS } from './lib/catalog.ts';

const summary = z.string().min(50).max(200);

const news = defineCollection({
  loader: glob({ base: './src/content/news', pattern: '*.md' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string().max(70),
      summary,
      date: z.coerce.date(),
      /** Leave empty when the news matters to every campus. */
      campus: reference('campuses').optional(),
      source: z.strictObject({ name: z.string(), url: z.url() }).optional(),
      /** Drawn on the card when there is no cover photo. */
      icon: z.enum(NEWS_ICONS).default('news'),
      cover: z.strictObject({ src: image(), alt: z.string() }).optional(),
      draft: z.boolean().default(false),
    }),
});

const events = defineCollection({
  loader: glob({ base: './src/content/events', pattern: '*.md' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string().max(70),
      summary,
      start: z.coerce.date(),
      end: z.coerce.date(),
      campus: reference('campuses').optional(),
      venue: z.strictObject({ name: z.string(), address: z.string(), city: z.string() }),
      organizers: z.array(z.string()).min(1),
      url: z.url().optional(),
      cover: z.strictObject({ src: image(), alt: z.string() }),
    }),
});

const board = defineCollection({
  loader: glob({ base: './src/content/board', pattern: '*.yaml' }),
  schema: ({ image }) =>
    z.strictObject({
      name: z.string(),
      order: z.int(),
      role: z.string(),
      description: z.string(),
      photo: image(),
      linkedin: z.url().optional(),
    }),
});

const campuses = defineCollection({
  loader: glob({ base: './src/content/campuses', pattern: '*.md' }),
  schema: z.strictObject({
    name: z.string(),
    number: z.string(),
    order: z.int(),
    /** Kilometres from Belém, as stated in the course project. */
    distance: z.int(),
    /** Longitude and latitude, as in GeoJSON. */
    position: z.tuple([z.number(), z.number()]),
    address: z.string(),
    postalCode: z.string().optional(),
    email: z.email(),
    headquarters: z.boolean().default(false),
    admission: z
      .strictObject({
        seats: z.int(),
        reserved: z.int(),
        shift: z.enum(SHIFTS),
        regime: z.enum(REGIMES),
        /** Half of the year when classes begin. */
        startSemester: z.literal([1, 2]),
      })
      .optional(),
  }),
});

const faculty = defineCollection({
  loader: glob({ base: './src/content/faculty', pattern: '*.yaml' }),
  schema: z.strictObject({
    name: z.string(),
    degree: z.enum(DEGREES),
    lattes: z.url().optional(),
  }),
});

const partners = defineCollection({
  loader: glob({ base: './src/content/partners', pattern: '*.yaml' }),
  schema: ({ image }) =>
    z.strictObject({
      name: z.string(),
      order: z.int(),
      category: z.string(),
      description: z.string(),
      logo: image(),
      url: z.url(),
    }),
});

const guide = defineCollection({
  loader: glob({ base: './src/content/guide', pattern: '*.md' }),
  schema: z.strictObject({
    title: z.string(),
    order: z.int(),
    icon: z.enum(GUIDE_ICONS),
    /** Table built from src/data and shown after the text. */
    block: z.enum(['grading', 'complementary']).optional(),
  }),
});

const photos = defineCollection({
  loader: file('./src/content/photos/photos.yaml'),
  schema: ({ image }) =>
    z.strictObject({
      id: z.string(),
      order: z.int(),
      src: image(),
      alt: z.string(),
      caption: z.string(),
    }),
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '*.md' }),
  schema: z.strictObject({
    title: z.string(),
    description: z.string().min(50).max(165),
    updated: z.coerce.date(),
  }),
});

export const collections = {
  news,
  events,
  board,
  campuses,
  faculty,
  partners,
  guide,
  photos,
  pages,
};
