<script setup lang="ts">
import { SITE, pageUrl, SERVICES } from '#shared/data/site';

const url = usePageSeo('/services', {
  title: 'Services: Web, Apps, Branding & SEO',
  description:
    'Web design and development, mobile apps, branding, UI/UX, digital marketing, and custom software. Full-service digital agency services from Nepal by The Brilliant Ideas.',
  ogTitle: 'Services | The Brilliant Ideas',
  ogDescription:
    'Web design and development, mobile apps, branding, UI/UX, digital marketing, and custom software from Nepal.',
  ogType: 'website',
});

const PROCESS = [
  { step: 'Discovery', text: 'We listen first. Your goals, your users, your market. The map is drawn before the trek begins.' },
  { step: 'Strategy', text: 'We chart the route: scope, milestones, technology choices, and a plan you can hold us to.' },
  { step: 'Design', text: 'Wireframes become interfaces. Every screen is crafted, reviewed, and refined with you.' },
  { step: 'Development', text: 'Clean, modern code, built for speed, security, and search engines from day one.' },
  { step: 'Testing', text: 'Every path is walked before launch. Devices, browsers, edge cases. Nothing is left to luck.' },
  { step: 'Launch & Beyond', text: 'We plant the flag together, then stay on as your guide for growth and support.' },
];

useJsonLd(
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: SERVICES.map((service, i) => ({
      '@type': 'Service',
      position: i + 1,
      name: service.title,
      description: service.short,
      url: pageUrl(`/services/${service.slug}`),
      provider: { '@id': `${SITE.url}/#organization` },
      areaServed: 'Nepal',
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: pageUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Services', item: url },
    ],
  },
);
</script>

<template>
  <Navbar />

  <main class="pt-28 sm:pt-32">
    <!-- Header -->
    <section class="container-site pb-16 sm:pb-20">
      <div class="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <div class="text-center lg:text-left">
          <Reveal>
            <p class="chapter justify-center lg:justify-start">
              What We Do
              <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                · हाम्रो काम
              </span>
            </p>
            <h1 class="mx-auto mt-4 max-w-3xl font-display text-4xl font-black text-ink sm:text-6xl lg:mx-0">
              Ideas take
              <span class="block italic text-laligurans">flight here.</span>
            </h1>
            <p class="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft lg:mx-0">
              From the first sketch of a logo to a full software platform. Everything your
              business needs, under one roof in Nepal.
            </p>
          </Reveal>
        </div>
        <Reveal :delay="150" class="flex justify-center lg:justify-end">
          <NuxtImg
            src="/image-story/danphe-flight.webp"
            alt="A danphe, the Himalayan monal, in flight with its wings spread"
            width="1536"
            height="1024"
            preload
            loading="eager"
            sizes="xs:100vw sm:520px"
            class="h-auto w-full max-w-[520px]"
          />
        </Reveal>
      </div>
    </section>

    <!-- Services -->
    <section class="bg-paper-warm pb-20">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site space-y-16 pt-14 sm:space-y-24">
        <Reveal
          v-for="(service, i) in SERVICES"
          :key="service.slug"
          as="article"
          class="grid items-center gap-8 sm:grid-cols-2 sm:gap-14"
        >
          <div class="flex justify-center" :class="i % 2 === 1 ? 'sm:order-2 sm:justify-start' : 'sm:justify-end'">
            <div class="relative aspect-[4/5] w-full max-w-[280px] sm:max-w-[380px] lg:max-w-[440px]">
              <NuxtImg
                :src="service.image"
                :alt="service.alt"
                class="absolute inset-0 h-full w-full object-contain object-center"
                sizes="xs:80vw sm:40vw lg:440px"
              />
            </div>
          </div>
          <div class="text-center sm:text-left" :class="{ 'sm:order-1 sm:text-right': i % 2 === 1 }">
            <h2 class="font-display text-3xl font-bold text-ink sm:text-4xl">
              {{ service.title }}
            </h2>
            <p class="mx-auto mt-4 max-w-md text-lg leading-relaxed text-ink-soft" :class="i % 2 === 1 ? 'sm:ml-auto sm:mr-0' : 'sm:mx-0'">
              {{ service.short }}
            </p>
            <p class="mx-auto mt-4 max-w-md text-sm italic text-ink-faint" :class="i % 2 === 1 ? 'sm:ml-auto sm:mr-0' : 'sm:mx-0'">
              {{ service.story }}
            </p>
            <NuxtLink
              :to="`/services/${service.slug}`"
              class="mt-5 inline-flex items-center gap-1.5 font-semibold text-laligurans transition-colors hover:text-madder"
            >
              Explore this trail
              <span aria-hidden="true">→</span>
            </NuxtLink>
          </div>
        </Reveal>
      </div>
    </section>

    <!-- Process -->
    <section class="bg-paper pb-20">
      <ArtRidge fill="#FBF9F5" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-14">
        <div class="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal class="max-w-2xl">
            <p class="chapter">
              How We Work
              <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                · हाम्रो बाटो
              </span>
            </p>
            <h2 class="mt-4 font-display text-3xl font-black text-ink sm:text-4xl">
              The route we take, every time
            </h2>
            <p class="mt-4 text-lg leading-relaxed text-ink-soft">
              Like any good expedition, a project succeeds on preparation. This is the path we
              walk with every client.
            </p>
          </Reveal>
          <Reveal :delay="150" class="hidden justify-end lg:flex">
            <NuxtImg
              src="/image-story/craftsman-hands.webp"
              alt="The hands of a Newari woodcarver shaping an intricate lattice panel"
              width="1122"
              height="1402"
              sizes="300px"
              class="h-auto w-full max-w-[300px]"
              :style="{
                '-webkit-mask-image': 'radial-gradient(ellipse 66% 66% at 50% 50%, black 48%, transparent 84%)',
                'mask-image': 'radial-gradient(ellipse 66% 66% at 50% 50%, black 48%, transparent 84%)',
              }"
            />
          </Reveal>
        </div>

        <!-- The trek route — the silk trail runs down the centre,
             the milestones make camp on alternating sides. -->
        <ol class="mt-14 grid items-center gap-x-6 gap-y-10 md:grid-cols-[1fr_clamp(260px,32vw,440px)_1fr] md:gap-x-8 md:gap-y-4">
          <!-- the winding silk route -->
          <li
            class="hidden md:block md:h-full"
            :style="{ gridColumn: '2', gridRow: '1 / span 3' }"
            aria-hidden="true"
          >
            <NuxtImg
              src="/image-story/img1.webp"
              alt=""
              width="1023"
              height="1537"
              sizes="1px md:440px"
              class="h-full w-full object-cover object-center"
            />
          </li>

          <Reveal
            v-for="(phase, i) in PROCESS"
            :key="phase.step"
            :delay="i * 60"
            as="li"
            class="flex flex-col"
            :class="i % 2 === 0 ? 'md:col-start-1 md:items-end md:text-right' : 'md:col-start-3 md:items-start md:text-left'"
          >
            <span class="flex h-9 w-9 items-center justify-center rounded-full bg-madder font-display text-sm font-bold text-paper">
              {{ i + 1 }}
            </span>
            <h3 class="mt-3 font-display text-xl font-bold text-ink">{{ phase.step }}</h3>
            <p class="mt-1.5 max-w-xs leading-relaxed text-ink-soft">{{ phase.text }}</p>
          </Reveal>
        </ol>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-paper-warm py-20 text-center">
      <div class="container-site">
        <Reveal>
          <ArtPrayerFlagLine class="mx-auto w-56" />
          <h2 class="mx-auto mt-6 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
            Not sure which trail fits your idea?
          </h2>
          <p class="mx-auto mt-4 max-w-xl text-lg text-ink-soft">
            Tell us where you want to go, and we&rsquo;ll recommend the route, free of charge.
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
