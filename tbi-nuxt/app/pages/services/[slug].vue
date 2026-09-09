<script setup lang="ts">
import { SITE, SERVICES } from '#shared/data/site';
import { PROJECTS } from '#shared/data/projects';
import { getServiceDetail } from '#shared/data/service-details';

const route = useRoute();
const detail = getServiceDetail(String(route.params.slug));
if (!detail) {
  throw createError({ statusCode: 404, statusMessage: 'Service not found', fatal: true });
}

const service = SERVICES.find((s) => s.slug === detail.slug);
const related = detail.relatedProjects
  .map((slug) => PROJECTS.find((p) => p.slug === slug))
  .filter((p) => p !== undefined);
const others = SERVICES.filter((s) => s.slug !== detail.slug);

// every closing is two sentences: a quiet observation, then the invitation —
// split so the invitation gets the site's italic accent treatment
const closingBreak = detail.closing.indexOf('. ') + 1;
const closingLead = detail.closing.slice(0, closingBreak);
const closingAccent = detail.closing.slice(closingBreak + 1);

const expeditionNo = (slug: string) =>
  String(PROJECTS.findIndex((p) => p.slug === slug) + 1).padStart(2, '0');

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
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
      { '@type': 'ListItem', position: 3, name: service?.title ?? detail.seoTitle, item: url },
    ],
  },
);
</script>

<template>
  <Navbar />

  <main class="pt-28 sm:pt-32">
    <!-- ═══ Header ═══ -->
    <section class="container-site pb-16 sm:pb-20">
      <div class="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div class="text-center lg:text-left">
          <Reveal>
            <nav aria-label="Breadcrumb" class="chapter justify-center lg:justify-start">
              <NuxtLink to="/services" class="transition-colors hover:text-laligurans">
                Services
              </NuxtLink>
              <span aria-hidden="true">·</span>
              <span class="normal-case tracking-normal">{{ service?.title }}</span>
            </nav>
            <h1 class="mx-auto mt-4 max-w-3xl font-display text-4xl font-black leading-[1.05] text-ink sm:text-5xl lg:mx-0 lg:text-6xl">
              {{ detail.h1 }}
              <span class="block italic text-laligurans">{{ detail.h1Accent }}</span>
            </h1>
            <p class="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft lg:mx-0">
              {{ detail.intro[0] }}
            </p>
            <div class="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4 lg:justify-start">
              <NuxtLink to="/contact" class="btn-primary">
                Start a project
              </NuxtLink>
              <NuxtLink to="/work" class="btn-outline">
                See our work
              </NuxtLink>
            </div>
          </Reveal>
        </div>
        <Reveal v-if="service" :delay="150" class="flex justify-center lg:justify-end">
          <div class="relative aspect-[4/5] w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[420px]">
            <NuxtImg
              :src="detail.heroImage ?? service.image"
              :alt="detail.heroAlt ?? service.alt"
              preload
              loading="eager"
              class="absolute inset-0 h-full w-full object-contain object-center"
              sizes="xs:80vw sm:40vw lg:420px"
            />
          </div>
        </Reveal>
      </div>
    </section>

    <!-- ═══ The story — the rest of the intro ═══ -->
    <section class="bg-paper-warm pb-16 sm:pb-20">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-12">
        <Reveal class="mx-auto max-w-3xl space-y-5 text-center">
          <p v-for="(para, i) in detail.intro.slice(1)" :key="i" class="text-lg leading-relaxed text-ink-soft">
            {{ para }}
          </p>
        </Reveal>
      </div>

      <!-- What we deliver -->
      <div class="container-site pt-14 sm:pt-16">
        <Reveal class="text-center">
          <p class="chapter justify-center">What We Deliver</p>
          <h2 class="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
            Everything this trail includes
          </h2>
        </Reveal>
        <div class="mx-auto mt-10 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal v-for="(item, i) in detail.deliverables" :key="item.title" :delay="i * 60" as="article" class="card-note rounded-2xl p-6 text-left">
            <h3 class="font-display text-lg font-bold text-ink">{{ item.title }}</h3>
            <p class="mt-2 leading-relaxed text-ink-soft">{{ item.text }}</p>
          </Reveal>
        </div>
      </div>
    </section>

    <!-- ═══ Why us ═══ -->
    <section class="bg-paper pb-16 sm:pb-20">
      <ArtRidge fill="#FBF9F5" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-12">
        <Reveal class="text-center">
          <p class="chapter justify-center">Why The Brilliant Ideas</p>
          <h2 class="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
            Why climb with us
          </h2>
        </Reveal>
        <div class="mx-auto mt-10 grid max-w-4xl gap-x-10 gap-y-8 sm:grid-cols-2">
          <Reveal v-for="(item, i) in detail.whyUs" :key="item.title" :delay="i * 60" class="text-center sm:text-left">
            <h3 class="font-display text-xl font-bold text-ink">{{ item.title }}</h3>
            <p class="mt-2 leading-relaxed text-ink-soft">{{ item.text }}</p>
          </Reveal>
        </div>
      </div>
    </section>

    <!-- ═══ How it runs — the trail for this service specifically ═══ -->
    <section class="bg-paper-warm pb-16 sm:pb-20">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-12">
        <Reveal class="text-center">
          <p class="chapter justify-center">
            How It Runs
            <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
              · हाम्रो बाटो
            </span>
          </p>
          <h2 class="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
            From first call to launch
          </h2>
        </Reveal>
        <!-- the dotted trail runs down the left, each stage a camp along it -->
        <ol class="mx-auto mt-10 max-w-3xl space-y-8">
          <Reveal v-for="(phase, i) in detail.process" :key="phase.step" :delay="i * 60" as="li" class="relative flex gap-5">
            <div class="flex flex-col items-center">
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-madder font-display text-sm font-bold text-paper">
                {{ i + 1 }}
              </span>
              <span v-if="i < detail.process.length - 1" aria-hidden="true" class="trail-divider mt-2 h-full min-h-[1.5rem] flex-1" />
            </div>
            <div class="pb-1">
              <h3 class="font-display text-xl font-bold text-ink">{{ phase.step }}</h3>
              <p class="mt-1.5 leading-relaxed text-ink-soft">{{ phase.text }}</p>
            </div>
          </Reveal>
        </ol>
      </div>
    </section>

    <!-- ═══ Pricing — published deliberately; it is the first thing every
         enquiry asks and almost nobody in this market answers it ═══ -->
    <section class="bg-paper pb-16 sm:pb-20">
      <ArtRidge fill="#FBF9F5" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-12">
        <Reveal class="text-center">
          <p class="chapter justify-center">
            What It Costs
            <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
              · लागत
            </span>
          </p>
          <h2 class="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
            Straight answers on price
          </h2>
          <p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
            Most agencies here will not give you a number before a meeting. These are the
            bands we actually quote inside, so you can tell whether we are worth the meeting.
          </p>
        </Reveal>

        <div class="mx-auto mt-10 max-w-4xl space-y-4">
          <Reveal v-for="(band, i) in detail.pricing" :key="band.tier" :delay="i * 50" as="article">
            <div class="card-note rounded-2xl p-6">
              <div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 class="font-display text-xl font-bold text-ink">{{ band.tier }}</h3>
                <p class="font-display text-lg font-bold text-madder">{{ band.range }}</p>
              </div>
              <p class="mt-2 leading-relaxed text-ink-soft">{{ band.fits }}</p>
              <p class="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-ink-faint">
                {{ band.timeline }}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal class="mx-auto mt-8 max-w-3xl">
          <p class="text-center text-base italic leading-relaxed text-ink-faint">
            {{ detail.pricingNote }}
          </p>
        </Reveal>
      </div>
    </section>

    <!-- ═══ Related work ═══ -->
    <section v-if="related.length > 0" class="bg-paper-warm pb-16 sm:pb-20">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-12">
        <Reveal class="text-center">
          <p class="chapter justify-center">Proof of Work</p>
          <h2 class="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
            Expeditions we&rsquo;ve completed
          </h2>
        </Reveal>
        <!-- same expedition-journal tiles as the homepage & work list —
             brand ground, chrome, fanned shots — never raw screenshots -->
        <div class="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-3">
          <Reveal v-for="(project, i) in related" :key="project.slug" :delay="i * 100" as="article">
            <TiltCard :max="3" :scale="1.005" class="h-full">
              <NuxtLink
                :to="`/work/${project.slug}`"
                class="group relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-shadow duration-300 hover:shadow-[0_30px_66px_-30px_rgba(34,48,58,0.36)] sm:p-7"
                :style="{ background: project.brand.bg, boxShadow: '0 14px 40px -28px rgba(34,48,58,0.32)' }"
              >
                <CardChrome
                  :title="project.title"
                  :fg="project.brand.fg"
                  watermark-class="text-[3.6rem] sm:text-[4.5rem]"
                  frame-class="inset-2.5 rounded-[1.15rem]"
                />
                <div class="relative flex items-center justify-between gap-4">
                  <p
                    class="text-[0.7rem] font-semibold uppercase tracking-[0.24em]"
                    :style="{ color: project.brand.fg, opacity: 0.6 }"
                  >
                    Expedition {{ expeditionNo(project.slug) }}
                  </p>
                  <span class="text-sm font-semibold" :style="{ color: project.brand.fg, opacity: 0.5 }">
                    {{ project.year }}
                  </span>
                </div>
                <h3
                  class="relative mt-3 font-display text-[1.5rem] font-bold leading-[1.02] tracking-tight"
                  :style="{ color: project.brand.fg }"
                >
                  {{ project.title }}
                </h3>
                <p
                  class="relative mt-2 font-display italic"
                  :style="{ color: project.brand.fg, opacity: 0.8 }"
                >
                  {{ project.tagline }}
                </p>
                <div class="relative mt-8 flex flex-1 items-end">
                  <ProjectVisual :project="project" class="max-w-[300px]" />
                </div>
                <span
                  class="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold"
                  :style="{ color: project.brand.fg }"
                >
                  <span class="relative">
                    Explore the journey
                    <span
                      aria-hidden="true"
                      class="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                    />
                  </span>
                  <svg
                    class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </NuxtLink>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>

    <!-- ═══ FAQs ═══ -->
    <section class="bg-paper pb-16 sm:pb-20">
      <ArtRidge fill="#FBF9F5" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-12">
        <Reveal class="text-center">
          <p class="chapter justify-center">
            Questions
            <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
              · प्रश्नहरू
            </span>
          </p>
          <h2 class="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
            Asked around the campfire
          </h2>
        </Reveal>
        <div class="mx-auto mt-10 max-w-3xl space-y-4">
          <Reveal v-for="(faq, i) in detail.faqs" :key="faq.q" :delay="i * 50">
            <details class="card-note group rounded-2xl p-6">
              <summary class="cursor-pointer list-none font-display text-lg font-bold text-ink [&::-webkit-details-marker]:hidden">
                <span class="flex items-start justify-between gap-4">
                  {{ faq.q }}
                  <span
                    aria-hidden="true"
                    class="mt-1 text-laligurans transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </span>
              </summary>
              <p class="mt-3 leading-relaxed text-ink-soft">{{ faq.a }}</p>
            </details>
          </Reveal>
        </div>
      </div>
    </section>

    <!-- ═══ Other services ═══ -->
    <!-- generous bottom padding — the next section's ridge translates up
         into this space and must not crowd the links -->
    <section class="bg-paper pb-28 sm:pb-36">
      <div class="container-site">
        <Reveal class="mx-auto max-w-4xl border-t border-ink/10 pt-10 text-center">
          <h2 class="text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint">
            Other trails we guide
          </h2>
          <ul class="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-3">
            <li v-for="s in others" :key="s.slug">
              <NuxtLink
                :to="`/services/${s.slug}`"
                class="font-semibold text-ink-soft transition-colors hover:text-laligurans"
              >
                {{ s.title }}
              </NuxtLink>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>

    <!-- ═══ CTA ═══ -->
    <section class="bg-paper-warm pb-20 text-center">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-14">
        <Reveal>
          <ArtPrayerFlagLine class="mx-auto w-56" />
          <h2 class="mx-auto mt-6 max-w-2xl font-display text-3xl font-black leading-[1.1] text-ink sm:text-4xl">
            {{ closingLead }}
            <span class="block italic text-laligurans">{{ closingAccent }}</span>
          </h2>
          <p class="mx-auto mt-4 max-w-xl text-lg text-ink-soft">
            Tell us where you want to go, and we&rsquo;ll map the route, free of charge.
          </p>
          <NuxtLink to="/contact" class="btn-primary mt-8">
            Talk to Us
          </NuxtLink>
        </Reveal>
      </div>
    </section>
  </main>

  <Footer :closing="false" />
</template>
