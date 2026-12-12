/** Tells the search engines that support IndexNow, such as Bing, which pages to visit. */
import { readFile } from 'node:fs/promises';
import { parse as parseXml } from 'node-html-parser';
import { parse as parseYaml } from 'yaml';

const TIMEOUT = 15_000;
const { url, indexNowKey } = parseYaml(await readFile('src/data/site.yaml', 'utf8'));

const sitemap = await fetch(new URL('/sitemap-0.xml', url), {
  signal: AbortSignal.timeout(TIMEOUT),
});
if (!sitemap.ok) throw new Error(`Sitemap answered ${sitemap.status}`);
const urlList = parseXml(await sitemap.text())
  .querySelectorAll('loc')
  .map(({ text }) => text);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(url).host, key: indexNowKey, urlList }),
  signal: AbortSignal.timeout(TIMEOUT),
});
if (!response.ok) throw new Error(`IndexNow answered ${response.status}: ${await response.text()}`);
console.log(`${urlList.length} pages sent to IndexNow.`);
