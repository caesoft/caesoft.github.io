# Make it yours

This project was designed to be reused by other student unions. You need a GitHub account and about an afternoon.

## 1. Get the code

Create a repository from this one with **Fork** or **Use this template**. On GitHub Pages, a repository named `<owner>.github.io` is served at `https://<owner>.github.io`, which is what the site expects.

In **Settings > Pages**, choose **GitHub Actions** as the source.

## 2. Change the facts

| What | Where |
|---|---|
| Address of the site, language, time zone, names, contacts and social networks | `src/data/site.yaml` |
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

1. Copy `src/i18n/pt-BR.json` with the code of your language, such as `es.json`.
2. Translate the values and keep the keys and the `{placeholders}`.
3. Point `src/i18n/index.ts` to the new file.
4. Set `locale` in `src/data/site.yaml`. Dates and numbers follow it.
5. Translate the Markdown in `src/content/`.

Addresses come from `src/lib/routes.ts` and from the file names in `src/pages/`. Change both together.

## 5. Change the look

Colors, fonts and shapes are at the top of `src/styles/global.css`. The logo files are `src/assets/brand/symbol.svg`, `src/assets/brand/wordmark.svg`, and the icons in `public/`. The [visual guide](visual.md) explains how they are used.

Remove the files listed in [NOTICE.md](../NOTICE.md): logos and photos are not covered by the licenses.

## 6. Before publishing

- Update `README.md`, `LICENSE`, `CODE_OF_CONDUCT.md`, `SECURITY.md` and `.github/CODEOWNERS` with your names and contacts.
- Run the checks listed in [CONTRIBUTING.md](../CONTRIBUTING.md).
- Keep the MIT notice of the original code. A link back is welcome.

Did you publish a site with this project? [Tell us](https://github.com/caesoft/caesoft.github.io/issues/new), we would love to see it.
