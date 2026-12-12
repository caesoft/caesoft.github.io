# Edit texts and links

| What | Where |
|---|---|
| Titles, buttons and short texts | `src/i18n/pt-BR.json` |
| Social networks, e-mail, phone and board term | `src/data/site.yaml` |
| Freshman guide | `src/content/guide/` |
| Address, contact and structure of a campus | `src/content/campuses/` |
| Links of the resources page | `src/data/resources.yaml` |
| Partners | `src/content/partners/` |
| About, privacy and terms | `src/content/pages/` |

- Parts between braces, such as `{year}`, are filled by the site. Keep them.
- When you change a file in `src/content/pages`, update its `updated` date.
- File names in `src/content/guide`, `news`, `events`, `campuses` and `pages` are part of the address. Do not rename them after publishing.
- To add a partner, copy an existing `.yaml` and add a square logo.
- Open shared documents in a private window before linking them. If they ask for a login, visitors will not be able to open them either.

## Google Search Console

Paste the token of the "HTML tag" option into `googleSiteVerification`, in `src/data/site.yaml`. After the deploy, submit `/sitemap-index.xml` under **Sitemaps**.
