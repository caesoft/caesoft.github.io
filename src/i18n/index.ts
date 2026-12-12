import en from './en.json';
import type { Locale } from './locales.ts';
import pt from './pt.json';

export type Dictionary = typeof pt;

// The annotation makes the type check fail when a key exists in only one language.
const dictionaries: Record<Locale, Dictionary> = { pt, en };

export const useTexts = (locale: Locale): Dictionary => dictionaries[locale];

/** Replaces every {placeholder} in one pass, so a value is never read as a placeholder. */
export const fill = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = values[key];
    if (value === undefined) throw new Error(`Missing "${key}" in "${template}"`);
    return String(value);
  });
