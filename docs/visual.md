# Visual guide

Show first, explain later. Every page opens with a short title and something to look at: a photo, the map, a big number or an icon.

## Colors

| Name | Value | Use |
|---|---|---|
| Night | `#0C091F` | Background |
| Panel | `#171232` | Highlighted blocks |
| Indigo | `#593EFF` | Brand, the map and the brace |
| Lilac | `#B0A5FF` | Links and secondary blocks |
| Green | `#0DEF7C` | Main button, pins and current state |
| Coral | `#FF7A8A` | Warnings |
| Ice | `#ECF2F9` | Text |

Colors are flat. There are no gradients, shadows or background patterns. Indigo does not have enough contrast for small text on the dark background: use lilac instead. Text over green, lilac, coral and ice is night. Text over indigo is ice.

## Type

- Headings: Sora.
- Body text: Inter.

## Shapes

- **One square corner.** In the logo, the box around "CAE" has a square top left corner and the others are round. Blocks, buttons and photos repeat it.
- **The brace groups.** The `Brace` component links a list to what it adds up to, such as the subjects of a semester and their total. It is not decoration.
- **Icons** come from [Lucide](https://lucide.dev/icons). Content files pick one by name, from the list in `src/lib/catalog.ts`. The header of a page without a map or a photo has a large one.

## Logo

- `wordmark.svg` in the header and in materials.
- `symbol.svg`, with the braces and the gear, where the name is already close.
- Both use the color of the text around them. Do not change their proportions.
