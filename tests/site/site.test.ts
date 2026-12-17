import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { useTexts } from '../../src/i18n/index.ts';
import { isExternalUrl } from '../../src/lib/external-links.ts';
import { HASH_LINKS } from '../../src/lib/hash-links.ts';
import { DIST, isServed, ORIGIN, pages, redirects } from './pages.ts';

const each = pages.map((page) => [page.path, page.root] as const);
type Root = (typeof each)[number][1];

const attribute = (root: Root, selector: string, name: string) =>
  root.querySelector(selector)?.getAttribute(name) ?? '';

const jsonLd = (root: Root) =>
  JSON.parse(root.querySelector('script[type="application/ld+json"]')?.text ?? '{}')['@graph'];

const ofType = (root: Root, type: string) =>
  jsonLd(root).find((item: { '@type': string }) => item['@type'] === type);

const pageAt = (path: string) => {
  const page = pages.find((candidate) => candidate.path === path);
  if (!page) throw new Error(`Missing page ${path}`);
  return page.root;
};

describe.each(each)('%s', (path, root) => {
  it('declares its own address as canonical', () => {
    expect(attribute(root, 'link[rel=canonical]', 'href')).toBe(new URL(path, ORIGIN).href);
  });

  it('links both languages to pages that exist', () => {
    const alternates = root.querySelectorAll('link[rel=alternate][hreflang]');
    expect(alternates.map((link) => link.getAttribute('hreflang'))).toEqual([
      'pt-BR',
      'en',
      'x-default',
    ]);
    expect(alternates.filter((link) => !isServed(link.getAttribute('href') ?? ''))).toEqual([]);
  });

  it('has one main heading, a title and a description that fits a search result', () => {
    const description = attribute(root, 'meta[name=description]', 'content');
    expect(root.querySelectorAll('h1')).toHaveLength(1);
    expect(root.querySelector('title')?.text.length).toBeLessThanOrEqual(80);
    expect(description.length).toBeGreaterThanOrEqual(50);
    expect(description.length).toBeLessThanOrEqual(200);
  });

  it('has a social image that exists', () => {
    const image = attribute(root, 'meta[property="og:image"]', 'content');
    expect(image.startsWith(`${ORIGIN}/og/`)).toBe(true);
    expect(isServed(image)).toBe(true);
  });

  it('has no broken internal link, file or anchor', () => {
    const references = root
      .querySelectorAll('[href], [src]')
      .map((node) => node.getAttribute('href') ?? node.getAttribute('src') ?? '')
      .filter((url) => url.startsWith('/') || url.startsWith(ORIGIN));
    const anchors = references
      .filter((url) => url.includes('#'))
      .map((url) => url.split('#') as [string, string]);
    expect(references.filter((url) => !isServed(url))).toEqual([]);
    expect(anchors.filter(([page, id]) => !pageAt(page).getElementById(id))).toEqual([]);
  });

  it('opens external links in a new tab with safety attributes and a screen-reader notice', () => {
    const locale = path === '/en' || path.startsWith('/en/') ? 'en' : 'pt';
    const newTab = useTexts(locale).nav.newTab;
    for (const link of root.querySelectorAll('a[href]')) {
      const href = link.getAttribute('href') ?? '';
      if (isExternalUrl(href, ORIGIN)) {
        expect(link.getAttribute('target')).toBe('_blank');
        const rel = (link.getAttribute('rel') ?? '').split(/\s+/);
        expect(rel).toContain('noopener');
        expect(rel).toContain('noreferrer');
        const ariaLabel = link.getAttribute('aria-label') ?? '';
        const srOnlyText = link
          .querySelectorAll('.sr-only')
          .map((el) => el.text)
          .join(' ');
        expect(ariaLabel.includes(newTab) || srOnlyText.includes(newTab)).toBe(true);
      } else {
        expect(link.getAttribute('target')).not.toBe('_blank');
      }
    }
  });

  it('describes the organization in structured data', () => {
    expect(ofType(root, 'Organization')).toMatchObject({
      url: `${ORIGIN}/`,
      name: expect.any(String),
    });
  });
});

describe('structured data', () => {
  it.each(each.filter(([path]) => /\/(noticias|news)\//.test(path)))(
    '%s has the fields Google requires for news',
    (_, root) => {
      const article = ofType(root, 'NewsArticle');
      expect(article).toMatchObject({
        headline: expect.any(String),
        datePublished: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T/),
      });
      expect(isServed(article.image[0])).toBe(true);
    },
  );

  it.each(each.filter(([path]) => /\/(acoes|events)\//.test(path)))(
    '%s has the fields Google requires for events',
    (_, root) => {
      expect(ofType(root, 'Event')).toMatchObject({
        name: expect.any(String),
        startDate: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T/),
        location: expect.any(Object),
      });
    },
  );
});

describe('whole site', () => {
  it('has a different title on every page', () => {
    const titles = each.map(([, root]) => root.querySelector('title')?.text);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('lists exactly the indexable pages in the sitemap', () => {
    const sitemap = readFileSync(`${DIST}/sitemap-0.xml`, 'utf8');
    const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
    expect(listed.sort()).toEqual(pages.map(({ path }) => new URL(path, ORIGIN).href).sort());
  });

  it.each([
    ['rss.xml', '/noticias/'],
    ['en/rss.xml', '/en/news/'],
  ])('lists every news item in %s', (file, folder) => {
    const feed = readFileSync(`${DIST}/${file}`, 'utf8');
    const listed = [...feed.matchAll(/<item>.*?<link>([^<]+)<\/link>/gs)].map(([, url]) => url);
    const news = pages.filter(({ path }) => path.startsWith(folder));
    expect(listed.sort()).toEqual(news.map(({ path }) => new URL(path, ORIGIN).href).sort());
  });

  it('sends every redirect to a page that exists', () => {
    expect(redirects.map(({ path }) => path).sort()).toEqual(['/loja']);
    expect(Object.values(HASH_LINKS).filter((target) => !isServed(target))).toEqual([]);
  });

  it('lets every crawler in and points to the sitemap', () => {
    const robots = readFileSync(`${DIST}/robots.txt`, 'utf8');
    expect(robots).not.toContain('Disallow');
    expect(robots).toContain(`Sitemap: ${ORIGIN}/sitemap-index.xml`);
  });
});
