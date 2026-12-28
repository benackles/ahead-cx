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
public/logos/               # Ahead lockups + mark, Pinched, Birdie Reserve
licenses/                   # OFL texts for Space Grotesk, Inter, Crimson Pro
```

## Deployment

Live at **https://ahead-cx.netlify.app** (Netlify project `ahead-cx`).

Continuous deployment is wired: a push to `main` on
[benackles/ahead-cx](https://github.com/benackles/ahead-cx) builds and goes live.
Build settings come from `netlify.toml` (`npm run build` to `dist`, Node 22).

### Custom domain

`ahead.cx` is registered at Namecheap and uses Namecheap BasicDNS
(`dns1`/`dns2.registrar-servers.com`). **Google Workspace email is live on the
domain** (`MX 1 smtp.google.com`, plus a Google SPF record), so the nameservers
stay at Namecheap and Netlify DNS is deliberately not used — moving nameservers
would take the MX records with them and break mail.

On Netlify the domains are already set: `ahead.cx` is the primary custom domain
and `www.ahead.cx` is an alias, so Netlify redirects `www` to the apex on its own.

What remains is one DNS change at Namecheap, replacing the parking records:

| Type  | Host | Value                              |
| ----- | ---- | ---------------------------------- |
| ALIAS | `@`  | `apex-loadbalancer.netlify.com`    |
| CNAME | `www`| `ahead-cx.netlify.app`             |

Namecheap BasicDNS supports `ALIAS` at the apex, which is preferable because it
follows Netlify's load balancer. Where only an `A` record is possible, use
`75.2.60.5`. Delete the parking records (`A @ 162.255.119.220` and
`CNAME www parkingpage.namecheap.com`). **Leave the `MX` and SPF `TXT` records
untouched.**

Once DNS resolves, Netlify issues the Let's Encrypt certificate automatically;
then turn on "Force HTTPS". `SITE_URL` in `src/config.ts` already says
`https://ahead.cx`, so the canonical and OG URLs become correct at that point —
until then they point somewhere that isn't this site.

Note this repo is **nested inside** the `~/Sites` repo (remote `benackles/bug-repro`),
which only ever sees this folder as untracked. Nothing passes between the two.

## Design rules

Tokens live in `src/styles/global.css` under `@theme`, mirroring `src/ahead-tokens.json`.

- **Radius 0 everywhere. No shadows, no gradients.** Hairlines are 1px `sage-wash`.
- Kitchen Sage is an accent only: 4.48:1 on House Cream, so text in it must be 24px+.
  On this site it is used for the headline period, the focus ring, and hover states.
- Product colors (Pinched, Birdie) are **not** in the global theme — they are scoped
  to `ProductCard.astro` by design.
- Crimson Pro 600 is used in exactly one place: the Pinched card headline.
- Buttons are always `<a>`, `min-height: 48px`, `box-sizing: border-box`.

## Code conventions

- **Comments in `.astro` templates use `{/* ... */}`, never `<!-- ... -->`.** Astro
  copies HTML comments into the built page, so they ship to every visitor; the `{/* */}`
  form is stripped at build. Keep `//` comments in the frontmatter, which never ships.
  Before converting an existing comment, check its body contains no `*/` — that ends
  the block early and breaks the build.

## Open items for Ben

Contact email and LinkedIn URL are now the real values in `src/config.ts`.

1. **Birdie CTA** — still points at `#contact`. The agreed target is
   `https://www.birdiereserve.com/demo` (external, new tab), held back because that
   host has no DNS yet: neither the apex nor `www` has an A or CNAME record, so the
   link would fail to resolve rather than 404. Switch it once the host is up.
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
