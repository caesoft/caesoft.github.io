import { site } from './data.ts';

const LOCALE = site.locale;

/** Dates written without a time (YYYY-MM-DD) are stored as UTC midnight. */
export const formatDate = (date: Date) =>
  new Intl.DateTimeFormat(LOCALE, { dateStyle: 'long', timeZone: 'UTC' }).format(date);

/** Moments with a time, such as the start of an event. */
export const formatEventDate = (date: Date) =>
  new Intl.DateTimeFormat(LOCALE, { dateStyle: 'long', timeZone: site.timeZone }).format(date);

export const formatNumber = (value: number) =>
  new Intl.NumberFormat(LOCALE, { useGrouping: 'always' }).format(value);

export const formatGrade = (value: number) =>
  new Intl.NumberFormat(LOCALE, { minimumFractionDigits: 1 }).format(value);

export const formatList = (items: string[]) => new Intl.ListFormat(LOCALE).format(items);
