# Documentation

| Document | Read it to |
|---|---|
| [Make it yours](make-it-yours.md) | Use this project for another student union |
| [Content rules](content-rules.md) | Know who the site is for and how to write for it |
| [Add news, events and photos](add-news.md) | Publish something new |
| [Update the board](update-board.md) | Add or remove people |
| [Update the course](update-course.md) | Change the curriculum, rules, seats or faculty |
| [Edit texts and links](edit-texts.md) | Change the guide, campuses, resources, partners or contacts |
| [Visual guide](visual.md) | Change the look or create a component |
| [Tech](tech.md) | Learn the tools, commands and technical decisions |
| [Structure](structure.md) | Find where each thing lives |

## Rules that matter most

1. Never invent a fact. Academic rules, dates, numbers and names need a source.
2. Every text exists in both languages.
3. The site serves every campus. What is true for only one goes on its page.
4. When a rule depends on the year of admission, show both cases.
5. Facts live in `src/data`, interface texts in `src/i18n` and longer texts in `src/content`. Do not repeat a number inside a component.
6. A published address does not change. If it must, add a redirect in `astro.config.ts`.
