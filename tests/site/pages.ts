import { existsSync, globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import { parse as parseYaml } from 'yaml';

export const ORIGIN: string = parseYaml(readFileSync('src/data/site.yaml', 'utf8')).url;
export const DIST = 'dist';

const toPath = (file: string) => `/${file.replace(/\.html$/, '')}`.replace(/^\/index$/, '/');

const documents = globSync('**/*.html', { cwd: DIST }).map((file) => ({
  path: toPath(file),
  root: parse(readFileSync(join(DIST, file), 'utf8')),
}));

const isRedirect = ({ root }: (typeof documents)[number]) =>
  root.querySelector('meta[http-equiv="refresh"]') !== null;

export const redirects = documents.filter(isRedirect);
export const pages = documents.filter((page) => !isRedirect(page) && page.path !== '/404');

/** GitHub Pages serves /about from about.html. */
export function isServed(url: string): boolean {
  const path = decodeURI(new URL(url, ORIGIN).pathname);
  if (path === '/') return true;
  return existsSync(join(DIST, path)) && path.includes('.')
    ? true
    : existsSync(join(DIST, `${path}.html`));
}
