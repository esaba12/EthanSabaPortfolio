# ethansaba.com

My personal site: engineering projects, writing, and a creative section for photography
and music.

**[www.ethansaba.com](https://www.ethansaba.com)**

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion, deployed on
Vercel.

The design is a blueprint/technical-drawing motif: a plotted grid, coordinate labels,
hairline rules, and hand-drawn wave underlines, with motion used for entrance staggering
and scroll rather than decoration.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
```

## Structure

| Path | What's there |
|---|---|
| `src/app/` | App Router pages: home, about, projects, creative, contact |
| `src/app/components/` | Layout and motif components (`BlueprintGrid`, `CoordinateLabel`, `WaveUnderline`, `PhotoCarousel`) |
| `src/app/lib/motion-utils.ts` | Shared Framer Motion variants, so timing stays consistent across pages |
| `src/content/` | Page content as JSON, kept out of the components |
| `public/creative/` | Photography |
| `scripts/` | Checks: copy (`check-copy.mjs`), page content (`check-content.mjs`), contact form (`check-contact.mjs`) |

## Checks

```bash
npm run test           # content (assets, callouts, timeline) and contact-form behaviour
npm run lint           # ESLint plus the copy check (no em dashes, no stock phrases)
npm run check:content  # just the content check
```

`check:content` reads the JSON that the pages render, so it fails on a missing image
or video path, a callout with only some of its coordinates, a project link that is not
an absolute https URL, or an about role whose dates fall outside the timeline.
