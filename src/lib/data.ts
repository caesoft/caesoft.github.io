import { z } from 'astro/zod';
import { parse } from 'yaml';
import rawActivities from '../data/complementary-activities.yaml?raw';
import rawCourse from '../data/course.yaml?raw';
import rawCurriculum from '../data/curriculum.yaml?raw';
import rawResources from '../data/resources.yaml?raw';
import rawSite from '../data/site.yaml?raw';
import { RESOURCE_ICONS } from './catalog.ts';
import { localized } from './localized.ts';

const link = z.strictObject({ name: z.string(), url: z.url() });
const hours = z.int().nonnegative();

const siteSchema = z.strictObject({
  url: z.url(),
  timeZone: z.string(),
  name: z.string(),
  fullName: localized,
  definition: localized,
  boardTerm: localized,
  university: z.strictObject({ name: localized, shortName: z.string(), url: z.url() }),
  email: z.email(),
  phone: z.strictObject({ link: z.string().regex(/^\+\d{8,15}$/), label: z.string() }),
  address: z.strictObject({
    street: z.string(),
    city: z.string(),
    state: z.string(),
    postalCode: z.string(),
    country: z.string(),
  }),
  links: z.strictObject({ instagram: z.url(), linkedin: z.url(), github: z.url() }),
  credits: z.array(link),
  googleSiteVerification: z.string(),
  indexNowKey: z.string().regex(/^[\da-f]{32}$/),
});

const courseSchema = z.strictObject({
  source: link,
  appliesFrom: z.int(),
  facultySource: link,
  semesters: z.strictObject({ minimum: z.int(), maximum: z.int() }),
  classHours: z.strictObject({
    total: hours,
    subjects: hours,
    complementary: hours,
    thesis: hours,
    extension: hours,
    distance: hours,
  }),
  clockHours: z.strictObject({ total: hours, complementary: hours }),
  grading: z.strictObject({
    directApproval: z.number(),
    finalExamFrom: z.number(),
    finalApproval: z.number(),
    minimumAttendance: z.int(),
  }),
  previousCurriculum: z.strictObject({
    complementaryClassHours: hours,
    complementaryClockHours: hours,
    source: link,
  }),
  admission: z.strictObject({
    year: z.int(),
    source: link,
    site: z.url(),
    registrationClosedOn: z.coerce.date(),
  }),
});

const subjectSchema = z.strictObject({
  name: localized,
  hours,
  distance: hours,
  kind: z.enum(['subject', 'extension', 'thesis']).default('subject'),
});

const curriculumSchema = z.strictObject({
  semesters: z.array(z.array(subjectSchema)),
  electives: z.strictObject({ hours, names: z.array(localized) }),
});

const activitiesSchema = z.array(z.strictObject({ name: localized, each: hours, total: hours }));

const resourcesSchema = z.array(
  z.strictObject({
    title: localized,
    items: z.array(
      z.strictObject({
        name: localized,
        url: z.url(),
        icon: z.enum(RESOURCE_ICONS),
        text: localized,
      }),
    ),
  }),
);

export type Subject = z.infer<typeof subjectSchema>;

export const site = siteSchema.parse(parse(rawSite));
export const course = courseSchema.parse(parse(rawCourse));
export const curriculum = curriculumSchema.parse(parse(rawCurriculum));
export const complementaryActivities = activitiesSchema.parse(parse(rawActivities));
export const resources = resourcesSchema.parse(parse(rawResources));

export const sumHours = (subjects: Subject[]) =>
  subjects.reduce((total, subject) => total + subject.hours, 0);
