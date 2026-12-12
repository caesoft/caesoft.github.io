/** Names accepted in the content files. src/components/Icon.astro draws each icon. */
export const NEWS_ICONS = ['news', 'trophy', 'app', 'notice', 'calendar', 'talk'] as const;

export const NEWS_COLORS: Record<(typeof NEWS_ICONS)[number], string> = {
  news: 'bg-indigo text-ice',
  trophy: 'bg-green text-night',
  app: 'bg-lilac text-night',
  notice: 'bg-coral text-night',
  calendar: 'bg-ice text-night',
  talk: 'bg-indigo text-ice',
};

export const GUIDE_ICONS = [
  'start',
  'grades',
  'attendance',
  'hours',
  'internship',
  'thesis',
  'tips',
] as const;

export const RESOURCE_ICONS = [
  'portal',
  'document',
  'hours',
  'internship',
  'book',
  'tablet',
  'thesis',
  'article',
  'key',
  'code',
] as const;

/** The icons of src/content/photos share these names. */
export const PHOTO_KINDS = ['fair', 'class', 'meetup'] as const;

/** Codes used in the content files. Their names are in src/i18n. */
export const PARTNER_CATEGORIES = ['community', 'student-union', 'education', 'news'] as const;
export const SHIFTS = ['morning', 'afternoon', 'evening', 'full-day'] as const;
export const REGIMES = ['modular', 'regular'] as const;
export const DEGREES = ['doctorate', 'master', 'specialization'] as const;
