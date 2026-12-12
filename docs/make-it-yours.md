# Make it yours

This project was designed to be reused by other student unions. You need a GitHub account and about an afternoon.

## 1. Get the code

Create a repository from this one with **Fork** or **Use this template**. On GitHub Pages, a repository named `<owner>.github.io` is served at `https://<owner>.github.io`, which is what the site expects.

In **Settings > Pages**, choose **GitHub Actions** as the source.

## 2. Change the facts

| What | Where |
|---|---|
| Address of the site, time zone, names, contacts and social networks | `src/data/site.yaml` |
| Duration, hours and grading rules | `src/data/course.yaml` |
| Subjects of each semester | `src/data/curriculum.yaml` |
| Links for students | `src/data/resources.yaml` |
| Campuses, with address and coordinates | `src/content/campuses/` |
| Board, faculty, partners, news, events and photos | the other folders in `src/content/` |

A wrong or missing field stops the build, and the message names the file. `npm test` adds up the curriculum and compares it with the totals.

## 3. Change the map

`src/data/region.json` is a GeoJSON polygon with the outline of the region. Replace `coordinates` with the outline of your state, city or country. For Brazilian states, download it from the [IBGE API](https://servicodados.ibge.gov.br/api/docs/malhas). For other places, try [geoBoundaries](https://www.geoboundaries.org). Prefer a simplified outline: a few hundred points are enough.

Each campus has a `position` with longitude and latitude, in this order, and the site places the pins.

## 4. Translate

Interface texts are in `src/i18n/pt.json` and `src/i18n/en.json`. Short texts in YAML have a `pt` and an `en` version, and longer ones are in `pt.md` and `en.md`. Search them for the name of the university and the city.

To replace Portuguese with your language:

1. Rename `pt.json`, each `pt.md` and each `pt:` with the code of your language, such as `es`.
2. Change the code in `src/i18n/locales.ts`, `src/i18n/index.ts`, `src/i18n/routes.ts`, `src/lib/localized.ts`, `src/content.config.ts` and `astro.config.ts`. `npm run check` points to the places that are left.
3. Translate the addresses in `src/i18n/routes.ts` and rename the files in `src/pages/` to match.

Dates and numbers follow the language. `npm test` fails when a text exists in only one of them.

## 5. Change the look

Colors, fonts and shapes are at the top of `src/styles/global.css`. The logo files are `src/assets/brand/symbol.svg`, `src/assets/brand/wordmark.svg`, and the icons in `public/`. The [visual guide](visual.md) explains how they are used.

Remove the files listed in [NOTICE.md](../NOTICE.md): logos and photos are not covered by the licenses.

## 6. Before publishing

- Create your own `indexNowKey` in `src/data/site.yaml`, with `openssl rand -hex 16`.
- Change the redirects in `astro.config.ts` and `src/lib/hash-links.ts`, or remove them.
- Update `README.md`, `LICENSE`, `CODE_OF_CONDUCT.md`, `SECURITY.md` and `.github/CODEOWNERS` with your names and contacts.
- Run the checks listed in [CONTRIBUTING.md](../CONTRIBUTING.md).
- Keep the MIT notice of the original code. A link back is welcome.

Did you publish a site with this project? [Tell us](https://github.com/caesoft/caesoft.github.io/issues/new), we would love to see it.
