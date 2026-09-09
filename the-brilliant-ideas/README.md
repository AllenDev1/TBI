# The Brilliant Ideas

The marketing site for [thebrilliantideas.com](https://thebrilliantideas.com), a digital agency in Biratnagar and Kathmandu, Nepal. Built with **Nuxt 4**, fully prerendered, deployed on Netlify.

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Nuxt 4 (Vue 3.5, Nitro, Vite) |
| Styling | Tailwind CSS 3 via `@nuxtjs/tailwindcss`, custom design tokens in `tailwind.config.ts` |
| Images | `@nuxt/image` with Nuxt-style responsive `sizes`; Netlify Image CDN in production, IPX in dev |
| Fonts | `@nuxt/fonts` self-hosting Fraunces, Inter and Noto Serif Devanagari |
| Analytics | `@nuxt/scripts` registry (Google Analytics, Microsoft Clarity), loaded after hydration |
| Smooth scroll | Lenis, as a client-only plugin (`app/plugins/lenis.client.ts`) |
| SEO | `useSeoMeta`/`useHead`, JSON-LD per page, Nitro routes for `sitemap.xml` and `robots.txt` |

## Layout

```
app/
  app.vue              site-wide <head>: title template, defaults, Organization + WebSite schema
  error.vue            404 / error page
  pages/               file-based routes (about, services/[slug], work/[slug], blog/[slug] …)
  components/          auto-imported; art/ → <ArtRidge>, card/ → <CardChrome>, blog/ → <BlogBlock>
  composables/         usePageSeo (canonical + og:url + per-page meta), useJsonLd
  plugins/             lenis.client.ts
  utils/               formatDate
  assets/css/main.css  Tailwind entry + the site's component layer
shared/data/           typed content: site, services, projects, blog posts, team, testimonials
server/routes/         sitemap.xml.ts, robots.txt.ts
nuxt.config.ts         modules, runtime config, route rules (prerender + 301s), fonts, scripts
```

Content is code: every page renders from the typed objects in `shared/data`, which the Nitro sitemap route reads as well, so a new project or post is one entry in one file.

## Develop

```bash
npm install          # .npmrc sets legacy-peer-deps (npm 10.9 arborist bug)
npm run dev          # http://localhost:3000
npm run typecheck    # vue-tsc across app, server and shared
npm run build        # production build + prerender of every route
npm run preview      # serve the build locally
```

The contact form posts to an external API and uses reCAPTCHA v2. Both public values default in `nuxt.config.ts`; override with `NUXT_PUBLIC_API_BASE` / `NUXT_PUBLIC_RECAPTCHA_SITE_KEY` (see `.env.example`).

## Deploy

Netlify builds from this directory (`netlify.toml` lives here; the site's base directory is `the-brilliant-ideas`). Nitro detects Netlify, prerenders all 25 pages plus `404.html`, emits the SSR function for anything not prerendered, and writes the legacy-URL 301s from `routeRules` into `_redirects`.

The previous Next.js implementation is kept in `../the-brilliant-ideas-next` for reference and is not deployed.
