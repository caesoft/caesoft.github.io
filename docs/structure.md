# Structure

```
src/
  content/
    news/          one Markdown file per news item
    events/        one Markdown file per event
    photos/        photos and their list, photos.yaml
    board/         one .yaml and one photo per person
    campuses/      one file per campus
    faculty/       one file per person
    partners/      one .yaml and one logo per partner
    guide/         chapters of the freshman guide
    pages/         about, privacy and terms
  data/
    site.yaml      address, names, contacts and social networks
    course.yaml    hours, grading rules and admission
    curriculum.yaml  subjects and electives
    resources.yaml   links of the resources page
    complementary-activities.yaml
    region.json    outline of the map, as GeoJSON
  i18n/            interface texts
  pages/           one file per address
  components/      reusable parts
  layouts/Base.astro   common structure and metadata
  lib/             rules: grading, dates, map, addresses, structured data, social images
  styles/global.css    colors, fonts and base styles
  content.config.ts    schema of each type of content
scripts/           helper commands
tests/unit         rules of src/lib and curriculum totals
tests/site         the HTML in dist/
tests/e2e          navigation and accessibility in a browser
```

## Add a page

1. Add the address to `src/lib/routes.ts`.
2. Add the texts to `src/i18n/pt-BR.json`.
3. Create the file in `src/pages`, with `src/layouts/Base.astro`, a title, a description and `crumbs`.
4. Add the title of the social image to `src/pages/og/[...path].png.ts`.
5. Link to it from the header, the footer or another page.

Accessibility and link tests find new pages in `dist/` by themselves.
