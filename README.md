# Photography portfolio

A single-page photography portfolio built on a Next.js + shadcn/ui template.
Refined and understated: an editorial layout, a monochrome stone palette, and
restrained typography (Fraunces for headings, Inter for body).

## Sections

- **Introduction** — who I am and what I shoot
- **Selected work** — a responsive photo grid
- **Pricing** — three starting points for commissions
- **Contact** — a prominent email link

## Running locally

```bash
pnpm install
pnpm dev      # start the development server
pnpm build    # production build
pnpm start    # serve the production build
```

## Replacing the placeholder photographs

Every image on the site is currently a generated SVG placeholder. To drop in
real work, replace the files in `public/photos/` and update the captions and
`alt` text in `lib/data/site.ts`.

| Placeholder     | Intended subject | Replace with  |
| --------------- | ---------------- | ------------- |
| `p-01.svg`      | Portrait         | `p-01.jpg`    |
| `p-02.svg`      | Landscape        | `p-02.jpg`    |
| `p-03.svg`      | Street           | `p-03.jpg`    |
| `p-04.svg`      | Architecture     | `p-04.jpg`    |
| `p-05.svg`      | Still life       | `p-05.jpg`    |
| `p-06.svg`      | Travel           | `p-06.jpg`    |
| `p-07.svg`      | Documentary      | `p-07.jpg`    |
| `p-08.svg`      | Detail           | `p-08.jpg`    |

For each replacement:

1. Export the photograph at the tile's aspect ratio (see the `aspect` field in
   `lib/data/site.ts`).
2. Drop it in `public/photos/` with the matching filename.
3. Update the `src`, `alt`, and `caption` for that entry in `lib/data/site.ts`.
4. Remove `unoptimized` from the gallery `Image` so Next.js optimizes the final
   images (it's only set while SVGs stand in).

Site copy — name, tagline, introduction, pricing, and email — also lives in
`lib/data/site.ts`, so it can be edited in one place.
