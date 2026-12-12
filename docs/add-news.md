# Add news, events and photos

## News

Each news item is a folder in `src/content/news`. The name of the folder becomes the address: `hackathon-senai-2026` opens at `/noticias/hackathon-senai-2026` and `/en/news/hackathon-senai-2026`. It has three files:

**`news.yaml`**

```yaml
published: 2026-12-11
month: 2026-05
campus: ananindeua
icon: trophy
source:
  name: Agência Pará
  url: https://www.agenciapara.com.br/...
cover:
  src: ./cover.jpg
  alt:
    pt: Descrição da foto para quem usa leitor de tela
    en: Description of the photo for people who use a screen reader
  credit: Name of the photographer or publication
```

**`pt.md`** and **`en.md`**

```markdown
---
title: UEPA students win the Senai Hackathon
summary: One sentence of 50 to 200 characters with the main point.
---

The text starts here.
```

| Field | Notes |
|---|---|
| `title` | Up to 70 characters |
| `month` | When it happened. It sets the order of the list |
| `published` | Day the page goes online, used by search engines and RSS |
| `campus` | Folder name in `src/content/campuses`. Leave out when the news matters to all of them |
| `icon` | `news`, `trophy`, `app`, `notice`, `calendar` or `talk`. It fills the card when there is no photo |
| `source` | Only when the information comes from another publication |
| `draft: true` | Hides the news from the published site. `npm run dev` still shows it |

This command shrinks the photo and removes the location saved by the phone:

```sh
npm run photo -- ~/Downloads/photo.jpg src/content/news/hackathon-senai-2026/cover.jpg
```

The six latest news appear on the home page. The list, the RSS feeds, the sitemap and the social images are created on deploy.

## Event

Copy the folder `src/content/events/flisol-ananindeua-2024`. An event needs a date, a place, the organizers and a cover photo.

## Photos

Prepare the photo in `src/content/photos` and add an item to `photos.yaml`:

```yaml
- id: academic-week-2027
  order: 11
  kind: meetup
  src: ./academic-week-2027.jpg
  alt: { pt: "O que a foto mostra", en: "What the photo shows" }
  caption: { pt: "Qual foi o evento", en: "Which event it was" }
```

`kind` sets the icon and the label: `fair`, `class` or `meetup`. The five lowest values of `order` also appear on the home page, and the first one is the largest. Only publish photos of people who agreed.

## Check

```sh
npm run dev
npm run check
npm test
```
