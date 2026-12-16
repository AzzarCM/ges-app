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
src/lib/site.js             SITE_URL + per-page SEO titles/descriptions (PAGE_META)
src/components/ui/          shadcn components (button, carousel)
```

### Routes

| Path | Page | Notes |
|---|---|---|
| `/` | — | client-side `<Navigate to="/home">` |
| `/home` | `Home.jsx` | |
| `/services` | `Services.jsx` | sections have anchors `#ingenieria`, `#suministros`, `#mantenimiento`, `#energias-renovables`, `#mediciones`, `#construccion` (linked from the navbar menu) |
| `/proyects` | `Proyects.jsx` | (sic: misspelled slug, kept because it may already be indexed) |
| `/about` | `About.jsx` | `#team` anchor |
| `/contact` | `Contact.jsx` | |
| `*` | `Page404.jsx` | `noindex`; Netlify still returns HTTP 200 for it |

`EnergyEffiency.jsx` and `Maintainance.jsx` exist but are not routed (placeholders).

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
  `aria-hidden` photo grid on the home page, duplicated marquee logos).
- Business details (address, phones, hours) appear in both `Contact.jsx` and the JSON-LD in
  `index.html`; keep them consistent (and consistent with the Google Business Profile).
- Social profiles (WhatsApp, LinkedIn, Instagram, Facebook) are linked in `Footer.jsx` and listed in the
  JSON-LD `sameAs` in `index.html`; update both. Use clean profile URLs: no tracking parameters, and not
  Facebook `/share/` short links, which redirect and can expire.
- Don't add hidden text or links (e.g. white-on-white); search engines can treat it as spam.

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
  footer `#111827`. The logo is `src/app/assets/svg/global.svg`; `public/favicon.svg` is the same file
  cropped to the "G" plug symbol.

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
- Services page loads two images hotlinked from third-party sites (cuervaenergia.com,
  comercializadorainvertek.cl). Replace them with own photos.
- Several project carousels repeat the same photo 2–4 times (`Proyects.jsx`).
- The partner labelled "Insigne" in `Partners.jsx` shows a "QualiCons" logo; confirm with the business.
- The JS bundle is about 670 kB (Vite warns about it); the routes could be code-split with `React.lazy`.
