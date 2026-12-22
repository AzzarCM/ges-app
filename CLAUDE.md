# Global Electric Services (GES) — company website

Marketing site for **Global Electric Services S.A. de C.V.**, an electrical contractor in El Salvador
(engineering, supply, construction, O&M in medium/low voltage, emergency generators, measurements,
renewables, 24/7 emergency service). All visible content is in **Spanish**; keep new copy in Spanish.

- Live domain (canonical, no `www`): **https://globalelectricsv.com**
- Hosting: **Netlify** (SPA fallback in `public/_redirects`: `/* /index.html 200`)
- Repo: github.com/AzzarCM/ges-app, default branch `main`

## Commands

```bash
npm run dev       # Vite dev server
npm run build     # production build -> dist/
npm run preview   # serve dist/ locally (port 4173)
npm run lint      # ESLint (fails today on many pre-existing errors, see below)
```

There are no tests. Verify changes with `npm run build` plus a look at the page in `npm run preview`.

## Stack

- React 18.3 + Vite 7, plain JavaScript (`.jsx`), react-router-dom v6 (`BrowserRouter`)
- Tailwind CSS v4 via PostCSS (`postcss.config.js` + `@tailwindcss/postcss`, **not** the Vite plugin),
  with the legacy `tailwind.config.js` loaded through `@config` in `src/index.css`
- shadcn/ui (`components.json`, components in `src/components/ui/`), Headless UI (navbar menus),
  Heroicons, Font Awesome, embla carousel (project carousels), sweetalert2 (contact form dialogs)
- Font: Archivo variable, self-hosted (`@fontsource-variable/archivo`), for the whole site: normal width for text,
  expanded (`font-stretch: 115%`, classes `ges-h2` / `ges-display`) for headings. It is imported in `main.jsx`, not in
  `index.css`, because Tailwind's PostCSS plugin breaks the font file URLs.
- GSAP + ScrollTrigger + `@gsap/react`, always imported from `src/lib/gsap.js` (see "Visual design")
- EmailJS for the contact form, `@react-google-maps/api` for the map on the home page
- Path alias `@/` → `src/` (configured in `vite.config.js` and `jsconfig.json`)
- Some dependencies are installed but unused (bootstrap, scroll-carousel-react, hover-carousel,
  react-image-gallery, localforage, match-sorter, sort-by); `src/components/tool-ui/` is not imported anywhere.

## Environment variables (`.env`, git-ignored)

| Variable | Used in |
|---|---|
| `VITE_GOOGLE_API_KEY` | `src/app/components/GoogleMaps.jsx` (without it, the map shows a Google error popup) |
| `VITE_EMAILJS_S_ID`, `VITE_EMAILJS_T_ID`, `VITE_EMAILJS_P_ID` | `src/app/components/ContactForm.jsx` (service, template, public key) |

## Structure

```
index.html                  static <head>: lang, default meta/OG tags, favicons, JSON-LD business data
public/                     copied as-is: _redirects, robots.txt, sitemap.xml, og-image.jpg, favicons, logo-512.png
src/main.jsx                entry: BrowserRouter + ScrollToAnchor (smooth-scroll to #hash after navigation)
src/router/AppRouter.jsx    routes; Navbar is rendered here, each page renders its own <Footer/>
src/app/pages/              one component per route (Home, Services, Proyects, About, Contact, Page404)
src/app/components/         page sections (Navbar, Footer, HomeWelcome, Partners, ContactForm, Seo, ...)
src/app/assets/img|svg/     images, imported from components (Vite hashes them)
src/lib/gsap.js             GSAP with its plugins registered, and the MOTION_OK media query
src/lib/site.js             SITE_URL + per-page SEO titles/descriptions (PAGE_META)
src/lib/services.js         the 8 service lines (id/anchor, title, short label, summary): drives the services page,
                            the navbar menu and the home hero diagram
src/components/ui/          shadcn components (button, carousel)
```

### Routes

| Path | Page | Notes |
|---|---|---|
| `/` | — | client-side `<Navigate to="/home">` |
| `/home` | `Home.jsx` | |
| `/services` | `Services.jsx` | one section per service in `src/lib/services.js`, anchors `#ingenieria`, `#media-tension`, `#pruebas`, `#energias-renovables`, `#generacion-respaldo`, `#automatizacion`, `#mantenimiento`, `#proyectos-llave-en-mano`; old anchors `#mediciones`, `#suministros`, `#construccion` still land on the matching section (`legacyIds`) |
| `/proyects` | `Proyects.jsx` | (sic: misspelled slug, kept because it may already be indexed) |
| `/about` | `About.jsx` | `#team` anchor |
| `/contact` | `Contact.jsx` | |
| `*` | `Page404.jsx` | `noindex`; Netlify still returns HTTP 200 for it |

`EnergyEffiency.jsx` and `Maintainance.jsx` exist but are not routed (placeholders).

## Visual design

- **Idea:** the site is drawn as a single-line (unifilar) electrical diagram. Home hero (`HomeWelcome.jsx`): a busbar
  with one feeder and breaker per service. Services page: the bus runs down the page and is energized by the scroll,
  closing one breaker per service (`ges-line`, `ges-tap` in `custom_home.css`).
- **Colors:** only the brand amber, navy `#111827`, white and neutral grays. Amber is for surfaces, lines and buttons
  (with navy text); never amber text on white, it can't be read. Amber text is fine on navy.
- Shared classes live in `src/index.css`: `ges-h2`, `ges-display`, `ges-btn`, `ges-link`, `ges-input`, `ges-focus`
  (inside `ges-on-dark` on navy sections). Content is left-aligned in `max-w-7xl px-6 lg:px-8`; corners are 2px.
- **Motion:** only the hero sequence, the services bus, the photo-column drift on the home page and the banner parallax.
  Don't add fade-ins to every section. Put GSAP code in `useGSAP` + `gsap.matchMedia()` with `MOTION_OK`, so the
  page is complete without animation for visitors who prefer reduced motion.
- The navbar is sticky; `scroll-padding-top` in `index.css` keeps anchors from landing under it.

## SEO conventions — keep these when editing

- **Every routed page renders `<Seo {...PAGE_META.xxx} />`** (`src/app/components/Seo.jsx`), which sets
  `document.title`, meta description, robots, canonical and Open Graph/Twitter tags at runtime.
  Add a `PAGE_META` entry in `src/lib/site.js` for any new page.
- **Changing the domain or a route path** means updating all of these together: `SITE_URL`/`PAGE_META`
  in `src/lib/site.js`, `public/sitemap.xml`, `public/robots.txt`, the absolute URLs in `index.html`
  (OG image, JSON-LD), and adding a 301 in `public/_redirects` for the old path.
- **Exactly one `<h1>` per page.** Section titles are `<h2>`. Shared sections (Partners, MissionVision,
  EmergencyService, SucessStories) use `<h2>`, because they appear on pages that already have an h1.
- **Every `<img>` needs a descriptive Spanish `alt`** that says what the photo shows (place/client and
  equipment when known). Use `alt=""` only for purely decorative images (hero backgrounds, the
  `aria-hidden` photo grid on the home page, photos that repeat the text).
- Business details (address, phones, hours) appear in both `Contact.jsx` and the JSON-LD in
  `index.html`; keep them consistent (and consistent with the Google Business Profile).
- Social profiles (WhatsApp, LinkedIn, Instagram, Facebook) are linked in `Footer.jsx` and listed in the
  JSON-LD `sameAs` in `index.html`; update both. Use clean profile URLs: no tracking parameters, and not
  Facebook `/share/` short links, which redirect and can expire.
- Don't add hidden text or links (e.g. white-on-white); search engines can treat it as spam.

## Business content source

The company's **Catálogo GES 2026** (PDF, kept by the business, not in the repo) is the reference for what GES
offers: the 8 service lines and their contents (`src/lib/services.js` + `Services.jsx`), the clients in
`Partners.jsx` and the brands in `LogoClouds.jsx` follow it, in the same order. Scope to state in copy and
metadata: **El Salvador y Centroamérica**; clients: industria, comercio, servicios públicos y gobierno.
Several services-page photos were extracted from that PDF and are low resolution (mostly 360×480); replace
them with the original photos when available.

## Images

- Photos are stored as **WebP**, max 1600 px on the long side (quality about 78). Don't commit
  camera originals: a phone photo is 3–5 MB and the home page used to weigh 26 MB because of this.
- The home photo grid (`SucessStories.jsx`) uses `*-thumb.webp` versions (352×512, cropped) because it
  displays them at 176×256 px.
- Below-the-fold images get `loading="lazy" decoding="async"`. The top banner of each page gets
  `fetchPriority="high"` and must be an `<img>`, not a CSS `background-image`, so the browser
  finds it early (it's the LCP element).
- There's no image tool in the repo. Convert with `sharp` (Node) or `cwebp`, for example:
  `sharp(input).rotate().resize({width:1600,height:1600,fit:'inside',withoutEnlargement:true}).webp({quality:78})`.
- Brand colors: primary `global-main-color` `#fcc26c` (hover `global-main-color-dark` `#E1B169`),
  footer `#111827`. Logos (2026-12): `src/app/assets/svg/logo-horizontal.svg` (navbar; cropped to the
  artwork, white background removed), `logo-horizontal-blanco.svg` (same with white text, for the dark
  footer) and `logo-principal.svg` (square, not used in the pages;
  `public/logo-512.png` is rendered from it for the JSON-LD `logo`). `public/favicon.svg` is the older
  "G" plug symbol.

## Lint state

`npm run lint` fails on about 57 **pre-existing** errors (mostly `react/prop-types` in
`src/components/tool-ui/` and in components, plus unused `React` imports). The project doesn't use the
`prop-types` package. Don't let new code add errors. Where props validation would fire, the file opts
out with `/* eslint-disable react/prop-types */` (see `Seo.jsx`).

## Known issues / pending work

- **SEO step 3 (not done yet):** prerender routes to static HTML (the site is client-rendered, so
  non-JS crawlers and link previews only see `index.html` defaults); move to Spanish slugs
  (`/servicios`, `/proyectos`, `/nosotros`, `/contacto`) with 301s; serve home at `/` instead of
  redirecting to `/home`; return a real 404 status.
- Two projects have a single photo (Morazán, Honduras) and others are low resolution (`Proyects.jsx`); add more when available.
- The JS bundle is about 770 kB (Vite warns about it); the routes could be code-split with `React.lazy`.
