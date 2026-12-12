# Edit texts and links

| What | Where |
|---|---|
| Titles, buttons and short texts | `src/i18n/pt.json` and `src/i18n/en.json` |
| Social networks, e-mail, phone and board term | `src/data/site.yaml` |
| Freshman guide | `src/content/guide/` |
| Address, contact and structure of a campus | `src/content/campuses/` |
| Links of the resources page | `src/data/resources.yaml` |
| Partners | `src/content/partners/` |
| About, privacy and terms | `src/content/pages/` |

- Always change both languages. `npm test` fails when a text is missing in one of them.
- Parts between braces, such as `{year}`, are filled by the site. Keep them.
- When you change a file in `src/content/pages`, update its `updated` date.
- Folder names in `src/content/guide`, `news`, `events` and `campuses` are part of the address. Do not rename them after publishing.
- To add a partner, copy an existing `.yaml` and add a square logo. The categories are in `src/lib/catalog.ts`.
- Open shared documents in a private window before linking them. If they ask for a login, visitors will not be able to open them either.

- Each link of the resources page has an `icon`, from the list in `src/lib/catalog.ts`.

## Search engines

Every deploy tells Bing and the other engines of [IndexNow](https://www.indexnow.org) which pages to visit. Google needs a step by hand, once.

Add the site to [Search Console](https://search.google.com/search-console) as a URL prefix and paste the token of the "HTML tag" option into `googleSiteVerification`, in `src/data/site.yaml`. After the deploy, submit `/sitemap-index.xml` under **Sitemaps**.
