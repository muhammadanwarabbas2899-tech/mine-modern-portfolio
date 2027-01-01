# Anwar Abbas — Portfolio

A multi-page personal portfolio for **Anwar Abbas** — technology builder, founder of Sixora Technologies, from Dera Allah Yar, Balochistan.

Built from scratch: React 18 + TypeScript (strict) + Vite, Tailwind CSS design tokens, React Three Fiber for the hero composition, Framer Motion for the motion system, and React Router for routing.

## Pages

| Route | Purpose |
|---|---|
| `/` | Hero, selected projects, about, expertise, current experiments, journey, CTA |
| `/about` | Editorial introduction, background, education, ambitions |
| `/expertise` | Capabilities grouped by Development / AI & Automation / Creative Technology, each labelled by evidence level |
| `/projects` | Four projects with distinct artwork and honest status |
| `/projects/:slug` | Case study: problem, approach, progress, technologies, links |
| `/journey` | Timeline of verified milestones |
| `/contact` | Validated contact form |
| `*` | 404 |

## Local development

```bash
npm install
npm run dev          # http://localhost:5173
npm run type-check   # tsc --noEmit
npm test             # vitest run
npm run build        # tsc -b && vite build
npm run preview      # serve the production build
```

## Architecture

```
src/
  components/
    layout/      Nav, Footer, Layout (shell + skip link + scroll reset)
    three/       HeroScene (R3F composition), HeroVisual (lazy mount + WebGL/fallback switch)
    ui/          Reveal, Marquee, ArrowLink, SectionHeading, ProjectArt
  data/          Typed content: profile, projects, expertise, journey
  lib/           site constants, contactValidation (pure), useReducedMotion, useMediaQuery
  pages/         Home, About, Expertise, Projects, ProjectDetail, Journey, Contact, NotFound
  styles/        Tailwind layers + design tokens
  test/          Vitest setup and tests
functions/api/   Cloudflare Pages Function: POST /api/contact
public/          favicon, og image, robots.txt, sitemap.xml, _redirects, _headers
docs/            PROJECT_RECORD.md
```

Design tokens live in `tailwind.config.ts` (colours, type scale) and `src/styles/index.css` (`display-xl`, `eyebrow`, `rule`, `.container-x`).

## The 3D hero

- `HeroScene.tsx` — original composition: five bevelled monoliths as a broken colonnade, pointer parallax weighted by depth, scroll-driven group rotation, fog + cinematic lighting.
- Mounted only after a real WebGL capability check, and only when `prefers-reduced-motion` is not set.
- `SceneBoundary` catches runtime/context failures and swaps in `HeroFallback` — a static SVG composition, so the page is complete without WebGL.
- Mobile uses a reduced quality tier (no reflector, lower DPR clamp).
- `three`/R3F/Drei is a separate build chunk and is loaded through `React.lazy`.

## Contact form integration

Client-side validation lives in `src/lib/contactValidation.ts` (pure, unit-tested). The form POSTs to `/api/contact`, implemented as a Cloudflare Pages Function in `functions/api/contact.js`.

The endpoint is **not wired to a live provider yet**. Configure it with environment variables (never commit them):

| Variable | Value |
|---|---|
| `CONTACT_PROVIDER` | `resend` |
| `RESEND_API_KEY` | provider API key |
| `CONTACT_TO` | destination address (defaults to `sixoratechnologies@gmail.com`) |
| `CONTACT_FROM` | verified sender address |

Until that is configured the endpoint returns `503`, and the UI reports a genuine failure with a mailto fallback. It never claims a message was sent.

## Production domain

Canonical URLs, Open Graph URLs and `sitemap.xml` currently use the placeholder production domain `https://anwarabbas.dev/`. When the real domain is known, update:

- `src/lib/site.ts` → `SITE_URL`
- `index.html` → `canonical`, `og:url`
- `public/sitemap.xml`, `public/robots.txt`

## Deployment

The build output is `dist/` — a static SPA. `public/_redirects` provides the SPA fallback (`/* /index.html 200`) so direct URL access works on any static host (Cloudflare Pages, Netlify, GitHub Pages with a 404 fallback).

## Honest reporting

No fake clients, testimonials, statistics, awards, or proficiency percentages. Project artwork is original geometric illustration, clearly labelled as concept artwork rather than screenshots. Project status and links are real; NotReal-AI and NOVA have no links because they have no public deployment.
