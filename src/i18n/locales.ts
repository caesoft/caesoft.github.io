export const LOCALES = ['pt', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const HTML_LANG: Record<Locale, string> = { pt: 'pt-BR', en: 'en' };
