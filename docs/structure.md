# Structure

```
src/
  content/
    news/<address>/      news.yaml, pt.md, en.md and the cover
    events/<address>/    event.yaml, pt.md and en.md
    campuses/<address>/  campus.yaml, pt.md and en.md
    guide/<chapter>/     chapter.yaml, pt.md and en.md
    pages/<page>/        pt.md and en.md: about, privacy and terms
    photos/              photos and their list, photos.yaml
    board/               one .yaml and one photo per person
    faculty/             one file per person
    partners/            one .yaml and one logo per partner
  data/
    site.yaml            address, names, contacts and social networks
    course.yaml          hours, grading rules and admission
    curriculum.yaml      subjects and electives
    resources.yaml       links for students
    complementary-activities.yaml
    region.json          outline of the map, as GeoJSON
  i18n/                  interface texts and the table of addresses
  pages/                 one file per address, without logic
  views/                 the content of each page, used in both languages
  components/            reusable parts
  layouts/Base.astro     common structure and metadata
  lib/                   rules: grading, dates, map, structured data, social images
  styles/global.css      colors, fonts and base styles
  content.config.ts      schema of each type of content
scripts/                 helper commands
tests/unit               rules of src/lib, translations and curriculum totals
tests/site               the HTML in dist/
tests/e2e                navigation and accessibility in a browser
```

## How a page is built

`src/pages/recursos.astro` only sets the language and calls `src/views/Resources.astro`. The view gets the data from `src/lib`, the texts from `src/i18n`, and uses `src/layouts/Base.astro` for the title, the description and the metadata.

## Add a page

1. Add the address in both languages to `src/i18n/routes.ts`.
2. Add the texts to `src/i18n/pt.json` and `src/i18n/en.json`.
3. Create the view in `src/views` and the two files in `src/pages` and `src/pages/en`.
4. Add the title of the social image to `src/pages/og/[...path].png.ts`.
5. Link to it from the header, the footer or another page.

Accessibility and link tests find new pages in `dist/` by themselves.
