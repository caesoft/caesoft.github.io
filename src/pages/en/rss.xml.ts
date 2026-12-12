import type { APIRoute } from 'astro';
import { newsFeed } from '../../lib/rss.ts';

export const GET: APIRoute = ({ site }) => newsFeed('en', site as URL);
