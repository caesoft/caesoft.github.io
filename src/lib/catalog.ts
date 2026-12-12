/** Names accepted in the content files. src/components/Icon.astro draws each one. */
export const NEWS_ICONS = ['news', 'trophy', 'app', 'notice', 'calendar'] as const;

export const NEWS_COLORS: Record<(typeof NEWS_ICONS)[number], string> = {
  news: 'bg-indigo text-ice',
  trophy: 'bg-green text-night',
  app: 'bg-lilac text-night',
  notice: 'bg-coral text-night',
  calendar: 'bg-ice text-night',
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

export const RESOURCE_ICONS = ['school', 'library', 'code'] as const;

/** Codes used in the content files. Their names are in src/i18n. */
export const SHIFTS = ['morning', 'afternoon', 'evening', 'full-day'] as const;
export const REGIMES = ['modular', 'regular'] as const;
export const DEGREES = ['doctorate', 'master', 'specialization'] as const;
