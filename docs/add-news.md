# Add news, events and photos

## News

Create a file in `src/content/news`. Its name becomes the address: `hackathon-senai-2026.md` opens at `/noticias/hackathon-senai-2026`.

```markdown
---
title: Estudantes da UEPA vencem o Hackathon Senai 2026
summary: One sentence of 50 to 200 characters with the main point.
date: 2026-12-11
campus: ananindeua
icon: trophy
source:
  name: Agência Pará
  url: https://www.agenciapara.com.br/...
---

The text starts here.
```

| Field | Notes |
|---|---|
| `title` | Up to 70 characters |
| `campus` | File name in `src/content/campuses`. Leave out when the news matters to all of them |
| `icon` | Drawn on the card when there is no photo: `news`, `trophy`, `app`, `notice` or `calendar` |
| `source` | Only when the information comes from another publication |
| `draft: true` | Hides the news from the published site. `npm run dev` still shows it |

The list, the RSS feed, the sitemap and the social image are created on deploy.

### With a photo

This command shrinks the photo and removes the location saved by the phone:

```sh
npm run photo -- ~/Downloads/photo.jpg src/content/news/hackathon-senai-2026.jpg
```

Then add to the top of the file:

```yaml
cover:
  src: ./hackathon-senai-2026.jpg
  alt: Description of the photo for people who use a screen reader
```

## Event

Copy `src/content/events/flisol-ananindeua-2024.md`. An event needs a date, a place, the organizers and a cover photo.

## Photos

Prepare the photo in `src/content/photos` and add an item to `photos.yaml`:

```yaml
- id: academic-week-2027
  order: 11
  src: ./academic-week-2027.jpg
  alt: What the photo shows
  caption: Which event it was
```

The four lowest values of `order` also appear on the home page. Only publish photos of people who agreed.

## Check

```sh
npm run dev
npm run check
npm test
```
