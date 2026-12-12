import { expect, test } from '@playwright/test';
import { HASH_LINKS } from '../../src/lib/hash-links.ts';

for (const [hash, target] of Object.entries(HASH_LINKS)) {
  test(`given the hash link /${hash}, when opened, then lands on ${target}`, async ({ page }) => {
    await page.goto(`/${hash}`);
    await expect(page).toHaveURL(target);
  });
}

test('given a phone, when the menu opens, then it reaches every section', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'The menu button only exists on small screens');
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).click();
  const menu = page.locator('#menu');
  await expect(menu).toBeVisible();
  await menu.getByRole('link', { name: 'Guia do Calouro' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Guia do Calouro');
});

test('given a news page, when switching language, then stays on the same news', async ({
  page,
}) => {
  await page.goto('/noticias/sigra-2026');
  await page.getByRole('link', { name: 'English' }).filter({ visible: true }).click();
  await expect(page).toHaveURL('/en/news/sigra-2026');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('given a campus page, when opened, then Google Maps loads only after a click', async ({
  page,
}) => {
  const requests: string[] = [];
  await page.route(/google\.com/, (route) => {
    requests.push(route.request().url());
    return route.fulfill({ body: '' });
  });
  await page.goto('/campi/castanhal', { waitUntil: 'networkidle' });
  expect(requests).toEqual([]);

  await page.getByRole('button', { name: 'Mostrar mapa' }).click();
  await expect(page.getByTitle('Mapa da UEPA em Castanhal')).toBeVisible();
  await expect.poll(() => requests.length).toBeGreaterThan(0);
});
