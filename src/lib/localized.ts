import { z } from 'astro/zod';

/** A short text written in every language of the site. */
export const localized = z.strictObject({ pt: z.string().min(1), en: z.string().min(1) });
