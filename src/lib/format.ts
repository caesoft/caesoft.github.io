import { HTML_LANG, type Locale } from '../i18n/locales.ts';
import { site } from './data.ts';

/** Dates written without a time (YYYY-MM-DD) are stored as UTC midnight. */
export const formatDate = (date: Date, locale: Locale) =>
  new Intl.DateTimeFormat(HTML_LANG[locale], { dateStyle: 'long', timeZone: 'UTC' }).format(date);

/** Moments with a time, such as the start of an event. */
export const formatEventDate = (date: Date, locale: Locale) =>
  new Intl.DateTimeFormat(HTML_LANG[locale], {
    dateStyle: 'long',
    timeZone: site.timeZone,
  }).format(date);

/** A month written as YYYY-MM. */
export const formatMonth = (month: string, locale: Locale) =>
  new Intl.DateTimeFormat(HTML_LANG[locale], {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${month}-01`));

export const formatNumber = (value: number, locale: Locale) =>
  new Intl.NumberFormat(HTML_LANG[locale], { useGrouping: 'always' }).format(value);

export const formatGrade = (value: number, locale: Locale) =>
  new Intl.NumberFormat(HTML_LANG[locale], { minimumFractionDigits: 1 }).format(value);

export const formatList = (items: string[], locale: Locale) =>
  new Intl.ListFormat(HTML_LANG[locale]).format(items);
