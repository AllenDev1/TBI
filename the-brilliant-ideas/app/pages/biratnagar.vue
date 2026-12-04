<script setup lang="ts">
import { SITE, pageUrl, SERVICES } from '#shared/data/site';
import { BIRATNAGAR as detail } from '#shared/data/locations';

const office = SITE.offices.find((o) => o.city === detail.city)!;

// every service, so the city page is also a hub into the service pages
const others = SERVICES.map((s) => ({ title: s.title, to: `/services/${s.slug}` }));

const url = usePageSeo('/biratnagar', {
  title: detail.seoTitle,
  description: detail.seoDescription,
  ogTitle: `${detail.seoTitle} | ${SITE.name}`,
  ogDescription: detail.seoDescription,
  ogType: 'website',
});

useJsonLd(
  {
    // The office as its own local business, tied back to the organisation,
    // so "… in Biratnagar" searches have a place with an address and a pin.
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${url}#office`,
    name: `${SITE.name}, ${office.city}`,
    description: detail.seoDescription,
    url,
    image: `${SITE.url}/og-image.jpg`,
    email: SITE.email,
    parentOrganization: { '@id': `${SITE.url}/#organization` },
    address: {
      '@type': 'PostalAddress',
      streetAddress: office.address,
      addressLocality: office.city,
      addressRegion: 'Koshi Province',
      addressCountry: 'NP',
    },
    geo: { '@type': 'GeoCoordinates', latitude: office.lat, longitude: office.lng },
    areaServed: detail.areaServed.map((name) => ({ '@type': 'Place', name })),
    knowsLanguage: ['en', 'ne'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: detail.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: pageUrl('/') },
      { '@type': 'ListItem', position: 2, name: detail.city, item: url },
    ],
  },
);
</script>

<template>
  <Navbar />

  <LandingPage
    :detail="detail"
    :crumb="{ label: 'Home', to: '/', current: detail.city }"
    :hero="{ image: detail.heroImage, alt: detail.heroAlt }"
    :others="others"
    others-heading="Everything we build in Biratnagar"
    deliverables-heading="What we build for Biratnagar businesses"
  />

  <Footer :closing="false" />
</template>
