import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
  DEGREES,
  GUIDE_ICONS,
  NEWS_ICONS,
  PARTNER_CATEGORIES,
  PHOTO_KINDS,
  REGIMES,
  SHIFTS,
} from './lib/catalog.ts';
import { localized } from './lib/localized.ts';

const summary = z.string().min(50).max(200);

/** Facts shared by every language. The name of the folder is the id and the address. */
const facts = (folder: string, name: string) =>
  glob({
    base: `./src/content/${folder}`,
    pattern: `*/${name}`,
    generateId: ({ entry }) => entry.replace(`/${name}`, ''),
  });

/** One Markdown file per language, beside the facts. */
const texts = (folder: string) =>
  glob({ base: `./src/content/${folder}`, pattern: '*/{pt,en}.md' });

const news = defineCollection({
  loader: facts('news', 'news.yaml'),
  schema: ({ image }) =>
    z.strictObject({
      published: z.coerce.date(),
      /** When it happened, as year and month. It also sets the order. */
      month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
      /** Leave empty when the news matters to every campus. */
      campus: reference('campuses').optional(),
      source: z.strictObject({ name: z.string(), url: z.url() }).optional(),
      icon: z.enum(NEWS_ICONS).default('news'),
      cover: z
        .strictObject({ src: image(), alt: localized, credit: z.string().optional() })
        .optional(),
      draft: z.boolean().default(false),
    }),
});

const newsTexts = defineCollection({
  loader: texts('news'),
  schema: z.strictObject({ title: z.string().max(70), summary }),
});

const events = defineCollection({
  loader: facts('events', 'event.yaml'),
  schema: ({ image }) =>
    z.strictObject({
      start: z.coerce.date(),
      end: z.coerce.date(),
      campus: reference('campuses').optional(),
      venue: z.strictObject({ name: z.string(), address: z.string(), city: z.string() }),
      organizers: z.array(z.string()).min(1),
      url: z.url().optional(),
      cover: z.strictObject({ src: image(), alt: localized }),
    }),
});

const eventTexts = defineCollection({
  loader: texts('events'),
  schema: z.strictObject({ title: z.string().max(70), summary }),
});

const board = defineCollection({
  loader: glob({ base: './src/content/board', pattern: '*.yaml' }),
  schema: ({ image }) =>
    z.strictObject({
      name: z.string(),
      order: z.int(),
      role: localized,
      description: localized,
      photo: image(),
      linkedin: z.url().optional(),
    }),
});

const campuses = defineCollection({
  loader: facts('campuses', 'campus.yaml'),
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

const campusTexts = defineCollection({ loader: texts('campuses'), schema: z.strictObject({}) });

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
      category: z.enum(PARTNER_CATEGORIES),
      description: localized,
      logo: image(),
      url: z.url(),
    }),
});

const guide = defineCollection({
  loader: facts('guide', 'chapter.yaml'),
  schema: z.strictObject({
    order: z.int(),
    icon: z.enum(GUIDE_ICONS),
    /** Table built from src/data and shown after the text. */
    block: z.enum(['grading', 'complementary']).optional(),
  }),
});

const guideTexts = defineCollection({
  loader: texts('guide'),
  schema: z.strictObject({ title: z.string() }),
});

const photos = defineCollection({
  loader: file('./src/content/photos/photos.yaml'),
  schema: ({ image }) =>
    z.strictObject({
      id: z.string(),
      order: z.int(),
      kind: z.enum(PHOTO_KINDS),
      src: image(),
      alt: localized,
      caption: localized,
    }),
});

const pages = defineCollection({
  loader: texts('pages'),
  schema: z.strictObject({
    title: z.string(),
    description: z.string().min(50).max(165),
    updated: z.coerce.date(),
  }),
});

export const collections = {
  news,
  newsTexts,
  events,
  eventTexts,
  board,
  campuses,
  campusTexts,
  faculty,
  partners,
  guide,
  guideTexts,
  photos,
  pages,
};
