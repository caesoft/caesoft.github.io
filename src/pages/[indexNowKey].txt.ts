import type { APIRoute, GetStaticPaths } from 'astro';
import { site } from '../lib/data.ts';

/** IndexNow reads this file to check who owns the site. */
export const getStaticPaths = (() => [
  { params: { indexNowKey: site.indexNowKey } },
]) satisfies GetStaticPaths;

export const GET: APIRoute = () => new Response(site.indexNowKey);
