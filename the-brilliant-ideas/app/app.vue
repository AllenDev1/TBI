<script setup lang="ts">
import { SITE, pageUrl } from '#shared/data/site';

const DEFAULT_TITLE = 'The Brilliant Ideas: Web, App & Software Agency in Nepal';

useHead({
  titleTemplate: (title) => (title ? `${title} | ${SITE.name}` : DEFAULT_TITLE),
  bodyAttrs: { class: 'font-body' },
  // useSeoMeta types `googlebot` as a fixed union of single directives, so the
  // combined string goes in as a plain meta tag
  meta: [
    {
      name: 'googlebot',
      content: 'index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1',
    },
    {
      name: 'keywords',
      content: [
        'digital agency Nepal',
        'web design Nepal',
        'web development Nepal',
        'mobile app development Nepal',
        'software company Nepal',
        'branding agency Nepal',
        'UI/UX design Nepal',
        'SEO Nepal',
        'Biratnagar web design',
        'Kathmandu digital agency',
        'Nuxt development Nepal',
        'e-commerce development Nepal',
      ].join(', '),
    },
  ],
});

useSeoMeta({
  description: SITE.description,
  author: SITE.name,
  creator: SITE.name,
  publisher: SITE.name,
  robots: 'index, follow',
  ogType: 'website',
  ogLocale: 'en_US',
  ogUrl: pageUrl('/'),
  ogSiteName: SITE.name,
  ogTitle: DEFAULT_TITLE,
  ogDescription: SITE.description,
  ogImage: {
    url: `${SITE.url}/og-image.jpg`,
    width: 1200,
    height: 630,
    alt: 'The Brilliant Ideas, Digital Agency from Nepal',
  },
  twitterCard: 'summary_large_image',
  twitterTitle: DEFAULT_TITLE,
  twitterDescription: SITE.description,
  twitterCreator: '@Allendev01',
  twitterImage: `${SITE.url}/og-image.jpg`,
});

// ProfessionalService (a LocalBusiness subtype) alongside Organization gives
// Google the local-search signals a plain Organization lacks — geo, areaServed —
// which matter for "digital agency Biratnagar / Kathmandu" queries.
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  url: pageUrl('/'),
  logo: `${SITE.url}/logo.svg`,
  image: `${SITE.url}/og-image.jpg`,
  description: SITE.description,
  email: SITE.email,
  priceRange: '$$',
  areaServed: { '@type': 'Country', name: 'Nepal' },
  address: SITE.offices.map((office) => ({
    '@type': 'PostalAddress',
    addressLocality: office.city,
    streetAddress: office.address,
    addressCountry: 'NP',
  })),
  location: SITE.offices.map((office) => ({
    '@type': 'Place',
    name: `${SITE.name} — ${office.city}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: office.city,
      streetAddress: office.address,
      addressCountry: 'NP',
    },
    geo: { '@type': 'GeoCoordinates', latitude: office.lat, longitude: office.lng },
  })),
  contactPoint: {
    '@type': 'ContactPoint',
    email: SITE.email,
    contactType: 'customer service',
    availableLanguage: ['English', 'Nepali'],
  },
  // Twitter is left out: SITE.social.twitter is a personal account, and
  // sameAs should list only profiles that are the organization itself.
  sameAs: [SITE.social.linkedin, SITE.social.instagram, SITE.social.facebook],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  url: pageUrl('/'),
  name: SITE.name,
  publisher: { '@id': `${SITE.url}/#organization` },
};

useJsonLd(organizationSchema, websiteSchema);
</script>

<template>
  <NuxtPage />
  <ScrollTop />
</template>
