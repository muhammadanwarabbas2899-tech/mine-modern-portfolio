# Project Record

## Scope
Personal portfolio for Anwar Abbas — multi-page, responsive, original visual identity.

## Status board

| Area | State |
|---|---|
| 6 pages + 4 project detail pages | Implemented |
| 3D hero with WebGL detection + static fallback | Implemented |
| Reduced-motion handling | Implemented |
| Contact form validation + failure handling | Implemented (backend endpoint unconfigured) |
| SEO metadata, sitemap, robots, JSON-LD | Implemented |
| Unit/component tests (28) | Tested — passing |
| Type check (`tsc -b`) | Tested — passing |
| Production build (`vite build`) | Tested — passing |
| Live deployment | **Not deployed** |
| Contact email delivery | **Not connected** (needs provider env vars) |

## Environment
- Node v22.24.0, npm 10.9.9, git 2.50.1
- Vite 5.4.10, React 18.3.1, TypeScript 5.6.3, Tailwind 3.4.14, three 0.169.0, @react-three/fiber 8.17.10, @react-three/drei 9.114.3, framer-motion 11.11.9, react-router-dom 6.27.0, vitest 2.1.9

## Build output
- `dist` 1.3M total
- `three` chunk ~1.02 MB raw / 287 kB gzip (lazy, hero only)
- `motion` chunk 120 kB / 39 kB gzip
- Route chunks: Home 12.7 kB, Contact 7.7 kB, ProjectDetail 5.0 kB, About 4.4 kB, Projects 3.0 kB, Expertise 2.7 kB
- CSS 24 kB / 5.2 kB gzip

## Tests performed
`npx tsc -b` → exit 0.
`npx vitest run` → 4 files, 28 tests passed.
`npx vite build` → exit 0.
Node syntax check on `functions/api/contact.js` → ok.

## Issues found during review and fixed
1. Unused variables (`delta`, `setFailed`, map index) failed `tsc -b` → removed the param, wired `setFailed` to a real `SceneBoundary` error boundary, dropped the index.
2. No SPA fallback → direct URL access would 404 on static hosting → added `public/_redirects`.
3. No security/caching headers → added `public/_headers`.
4. No structured data → added `Person` JSON-LD to `index.html`.
5. Contact form had no delivery path → added `functions/api/contact.js` that fails loudly (503) rather than silently succeeding.
6. `functions/api/` directory was missing when the file was first written → created it.

## Outstanding dependencies
- Deployment target + real domain (canonical URLs currently point at the `https://anwarabbas.dev/` placeholder).
- Contact delivery provider credentials (`CONTACT_PROVIDER`, `RESEND_API_KEY`, `CONTACT_FROM`).
- Real project screenshots, if and when Anwar captures them — artwork is currently labelled concept illustration.
- Live browser verification (rendering, WebGL, animation) was not run in this sandbox; verification is limited to type check, build, and unit/component tests in jsdom.

## Post-push verification
- Live links checked with HTTP status: Sixora site 200, Dawn Public School 200.
- The Sixora GitHub URL given in the brief (`muhammadanwarabbas-tech/team-portfolio`) returned 404; the repo exists at `muhammadanwarabbas2899-tech/team-portfolio` (private). Case study link corrected and the test updated.
