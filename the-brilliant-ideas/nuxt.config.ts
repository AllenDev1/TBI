import { PROJECTS } from './shared/data/projects';
import { SERVICE_DETAILS } from './shared/data/service-details';
import { POSTS } from './shared/data/blog';

// The July redesign deleted a 15-post blog whose URLs Google still offers.
// Four of those posts live on under shared/data/blog.ts with their original
// slugs; the rest 301 to the service page that covers the same ground, so
// the equity lands somewhere relevant instead of on a 404.
const GONE_POSTS: Record<string, string> = {
  'web-development-trends-2026-nepal': 'web-design-development',
  'nextjs-vs-react-comparison-2026': 'web-design-development',
  'mobile-app-development-best-practices': 'mobile-apps',
  'progressive-web-apps-future': 'mobile-apps',
  'brand-identity-design-nepal': 'branding-identity',
  'color-psychology-branding': 'branding-identity',
  'ui-ux-design-principles-2026': 'ui-ux-design',
  'typography-web-design-guide': 'ui-ux-design',
  'social-media-marketing-strategies-nepal': 'digital-marketing',
  'content-marketing-strategies-2026': 'digital-marketing',
  'instagram-marketing-small-business': 'digital-marketing',
  'digital-transformation-nepali-businesses': 'software-development',
};

export default defineNuxtConfig({
  compatibilityDate: '2026-09-01',
  devtools: { enabled: true },

  modules: ['@nuxtjs/tailwindcss', '@nuxt/image', '@nuxt/fonts', '@nuxt/scripts'],

  // main.css carries the @tailwind directives plus the site's component layer,
  // so it is the module's entry stylesheet rather than a second global import.
  tailwindcss: { cssPath: '~/assets/css/main.css' },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', href: '/favicon.ico' },
        { rel: 'shortcut icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
      meta: [{ name: 'format-detection', content: 'telephone=no, address=no, email=no' }],
    },
  },

  // Both values are public by design. Override with NUXT_PUBLIC_API_BASE /
  // NUXT_PUBLIC_RECAPTCHA_SITE_KEY if the form ever points elsewhere.
  runtimeConfig: {
    public: {
      apiBase: 'https://api.pixeryhub.com/api/v1',
      recaptchaSiteKey: '6LctrgEsAAAAAKzHMJib7r8fgm7aSzWU2Bxx-lQp',
    },
  },

  image: {
    // 75 everywhere by default; the large soft watercolour washes pass
    // quality="60" per image (visually identical, much smaller)
    quality: 75,
    format: ['webp'],
    // Tailwind's breakpoints plus an explicit `xs`. A `sizes` entry with no
    // prefix is treated as a 1px-wide screen, which would put a 1w candidate
    // in every srcset, so the smallest entry is always written as `xs:…`.
    screens: { xs: 320, sm: 640, md: 768, lg: 1024, xl: 1280, xxl: 1536 },
  },

  fonts: {
    families: [
      { name: 'Fraunces', provider: 'google', weights: [400, 700, 900], styles: ['normal', 'italic'] },
      { name: 'Inter', provider: 'google', weights: [400, 600, 700], styles: ['normal'] },
      // For the small Devanagari accent words (नमस्ते, कथा …) — a serif that
      // sits naturally beside Fraunces.
      { name: 'Noto Serif Devanagari', provider: 'google', weights: [500, 700], styles: ['normal'], subsets: ['devanagari'] },
    ],
  },

  // Google Analytics + Microsoft Clarity, loaded after hydration so ~160 KiB
  // of gtag.js stays off the critical path; pageview still fires once idle.
  scripts: {
    registry: {
      googleAnalytics: { id: 'G-BSN1533EQ4' },
      clarity: { id: 'vj5zjfq98f' },
    },
  },

  routeRules: {
    // Every page is static content: prerender the whole site at build time.
    '/**': { prerender: true },
    // Redirects must NOT be prerendered: a static index.html at the old URL
    // would win over the _redirects rule on Netlify and serve a 200 instead.
    ...Object.fromEntries(
      Object.entries(GONE_POSTS).map(([slug, service]) => [
        `/blog/${slug}`,
        { prerender: false, redirect: { to: `/services/${service}/`, statusCode: 301 } },
      ]),
    ),
    // JESTHA rebranded to Nepaler in 2026. /work/jestha is an indexed URL, so
    // the case study moved rather than disappeared.
    '/work/jestha': { prerender: false, redirect: { to: '/work/nepaler/', statusCode: 301 } },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      ignore: [
        // The crawler also follows <link rel="preload"> hrefs. On Netlify those
        // point at the Image CDN, which only exists at the edge, not at build time.
        '/.netlify/',
        // Pages live at `/path/`. Nuxt also queues the bare `/path` form, which
        // renders into the same `path/index.html` a second time (and races on
        // the payload cache on Windows), so only slashed or file paths prerender.
        (route: string) => {
          const path = route.split('?')[0]!;
          return path !== '/' && !path.endsWith('/') && !/\.\w+$/.test(path);
        },
      ],
      // crawlLinks finds the dynamic routes on its own; listing them is a
      // belt-and-braces guarantee that a page with no inbound link still ships.
      routes: [
        '/',
        ...['about', 'services', 'work', 'contact', 'blog', 'privacy', 'terms', 'biratnagar'].map((p) => `/${p}/`),
        '/404.html',
        '/sitemap.xml',
        '/robots.txt',
        ...SERVICE_DETAILS.map((s) => `/services/${s.slug}/`),
        ...PROJECTS.map((p) => `/work/${p.slug}/`),
        ...POSTS.map((p) => `/blog/${p.slug}/`),
      ],
    },
  },

  // Pages are served at `/path/` (see pageUrl in shared/data/site.ts), so
  // internal links carry the slash too instead of linking to a 301.
  experimental: {
    defaults: { nuxtLink: { trailingSlash: 'append' } },
  },

  typescript: { strict: true },
});
