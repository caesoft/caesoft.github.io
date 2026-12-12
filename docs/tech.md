# Tech

| For | Tool |
|---|---|
| Static pages | [Astro](https://docs.astro.build) |
| Styles | [Tailwind CSS](https://tailwindcss.com/docs) 4, with colors in `src/styles/global.css` |
| Formatting and lint | [Biome](https://biomejs.dev) |
| Unit tests and checks on the built site | [Vitest](https://vitest.dev) |
| Browser and accessibility tests | [Playwright](https://playwright.dev) with axe |
| Performance | [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) |
| Links to other sites | [lychee](https://lychee.cli.rs) |

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Opens the site in development mode, drafts included |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves `dist/` |
| `npm run lint` | Checks formatting and common mistakes |
| `npm run format` | Fixes the formatting |
| `npm run check` | Checks types and content |
| `npm test` | Checks curriculum totals, exam grades, dates, translations, map and photos |
| `npm run test:site` | Checks links, titles, addresses and structured data in `dist/` |
| `npm run test:e2e` | Opens every page on a computer and a phone and looks for accessibility problems |
| `npm run lighthouse` | Measures five pages, three times each |
| `npm run links` | Visits links to other sites. Needs lychee installed |
| `npm run photo` | Prepares a photo for the site |
| `npm run notify` | Sends the published pages to the search engines that support IndexNow. The deploy runs it |

`test:site`, `test:e2e`, `lighthouse` and `links` read `dist/`, so run `npm run build` first.

## Decisions

- **The language is part of the address.** Portuguese at the root, English under `/en`. The table of addresses is `src/i18n/routes.ts`.
- **Little JavaScript.** Only the Google map and the hash links use it. Check whether HTML solves the problem before installing an interface library.
- **Content has a schema** in `src/content.config.ts` and `src/lib/data.ts`. A wrong field stops the build and the message names the file.
- **The campus map is drawn at build time** from GeoJSON, in `src/lib/region.ts`. It needs no map service.
- **Google Maps loads only after a click**, so visitors choose whether to send data to Google. A test makes sure of it.
- **Versions are pinned** in `package.json`. Dependabot proposes updates every month.
- **`overrides` in `package.json`** pins two indirect dependencies to versions without known vulnerabilities. Remove it once Astro uses them.

## CI and deploy

A pull request is blocked when Lighthouse gives less than 90 for performance or 95 for the other categories, and when axe finds any accessibility problem.

Every change to `main` goes through the same checks and is then published to GitHub Pages.

On Mondays, the `External links` workflow checks links to other sites. GitHub turns off scheduled workflows in repositories without activity for 60 days. To turn it on again, open the **Actions** tab and click **Enable workflow**.
