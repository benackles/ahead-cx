# Ahead — company website

Single-page site for **Ahead Customer Experience, LLC**. Concept A (Editorial).
Astro + Tailwind CSS v4, static output. **Local only** — no deployment, analytics, or CMS.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server at http://localhost:4321 |
| `npm run build` | Static build to `dist/` |
| `npm run preview` | Serve the built site |

## Structure

```
src/
  config.ts                 # contact email, LinkedIn URL, meta strings
  layouts/Base.astro        # <html>, meta, OG, font preloads, skip link
  pages/index.astro         # composes the sections
  components/               # Header Hero About Products ProductCard Statement
                            # Contact Footer Button SectionLabel StatusFlag Pillar
  styles/global.css         # @font-face, @theme tokens, base, utilities
public/fonts/               # self-hosted woff2 (OFL)
public/logos/               # Ahead lockups + mark, Pinched, BIRDIE Reserve
licenses/                   # OFL texts for Space Grotesk, Inter, Crimson Pro
```

## Deployment

Live at **https://ahead-cx.netlify.app** (Netlify project `ahead-cx`).

Continuous deployment is wired: a push to `main` on
[benackles/ahead-cx](https://github.com/benackles/ahead-cx) builds and goes live.
Build settings come from `netlify.toml` (`npm run build` to `dist`, Node 22).

The custom domain `ahead.cx` is **not** pointed at Netlify yet — `SITE_URL` in
`src/config.ts` already says `https://ahead.cx`, so the canonical and OG URLs will
be right once DNS moves, but today they point somewhere that isn't this site.

Note this repo is **nested inside** the `~/Sites` repo (remote `benackles/bug-repro`),
which only ever sees this folder as untracked. Nothing passes between the two.

## Design rules

Tokens live in `src/styles/global.css` under `@theme`, mirroring `src/ahead-tokens.json`.

- **Radius 0 everywhere. No shadows, no gradients.** Hairlines are 1px `sage-wash`.
- Kitchen Sage is an accent only: 4.48:1 on House Cream, so text in it must be 24px+.
  On this site it is used for the headline period, the focus ring, and hover states.
- Product colors (Pinched, BIRDIE) are **not** in the global theme — they are scoped
  to `ProductCard.astro` by design.
- Crimson Pro 600 is used in exactly one place: the Pinched card headline.
- Buttons are always `<a>`, `min-height: 48px`, `box-sizing: border-box`.

## Open items for Ben

Contact email and LinkedIn URL are now the real values in `src/config.ts`.

1. **BIRDIE link** — currently points to `#contact`, per the handoff. Revisit once
   BIRDIE has a site of its own.
2. **Design System brand-book README** still lists the old Pinched line
   ("Good food. Within reach."); should become "Good food at home, for everyone."

## Deliberate deviations from HANDOFF.md

- **Footer lockup.** HANDOFF §3 asks for the *reverse* lockup, but both mockups put
  the footer on House Cream with the *primary* lockup. The reverse mark is cream ink
  for dark grounds, so it would be invisible there. The mockups were followed.
  If the footer should instead be a dark band, swap to `ahead-lockup-reverse.svg`.
- **Sticky header.** The header is sticky so the anchor nav stays reachable on a long
  single-page site. `scroll-margin-top` matches the header height (72px / 89px).
  The mockups show a static header; drop `sticky top-0 z-10` in `Header.astro` to match.
