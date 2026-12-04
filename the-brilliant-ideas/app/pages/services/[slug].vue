<script setup lang="ts">
import { SITE, pageUrl, SERVICES } from '#shared/data/site';
import { getServiceDetail } from '#shared/data/service-details';

const route = useRoute();
const detail = getServiceDetail(String(route.params.slug));
if (!detail) {
  throw createError({ statusCode: 404, statusMessage: 'Service not found', fatal: true });
}

const service = SERVICES.find((s) => s.slug === detail.slug);
const others = SERVICES.filter((s) => s.slug !== detail.slug).map((s) => ({
  title: s.title,
  to: `/services/${s.slug}`,
}));

const url = usePageSeo(`/services/${detail.slug}`, {
  title: detail.seoTitle,
  description: detail.seoDescription,
  ogTitle: `${detail.seoTitle} | ${SITE.name}`,
  ogDescription: detail.seoDescription,
  ogType: 'website',
});

useJsonLd(
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: detail.seoTitle,
    description: detail.seoDescription,
    url,
    provider: { '@id': `${SITE.url}/#organization` },
    areaServed: 'Nepal',
    serviceType: service?.title,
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
      { '@type': 'ListItem', position: 2, name: 'Services', item: pageUrl('/services') },
      { '@type': 'ListItem', position: 3, name: service?.title ?? detail.seoTitle, item: url },
    ],
  },
);
</script>

<template>
  <Navbar />

  <LandingPage
    :detail="detail"
    :crumb="{ label: 'Services', to: '/services', current: service?.title ?? detail.h1 }"
    :hero="{ image: detail.heroImage ?? service?.image ?? '', alt: detail.heroAlt ?? service?.alt ?? '' }"
    :others="others"
  />

  <Footer :closing="false" />
</template>
