<script setup lang="ts">
import { SITE, pageUrl } from '#shared/data/site';

const url = usePageSeo('/contact', {
  title: 'Contact Us: Start Your Project',
  description:
    'Get in touch with The Brilliant Ideas, a digital agency in Biratnagar and Kathmandu, Nepal. Email info@thebrilliantideas.com to start your project.',
  ogTitle: 'Contact The Brilliant Ideas',
  ogDescription: 'Start your project with The Brilliant Ideas. Offices in Biratnagar and Kathmandu, Nepal.',
  ogType: 'website',
});

useJsonLd(
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: pageUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Contact', item: url },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How quickly do you respond to inquiries?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We reply to every message within one business day, usually much faster.',
        },
      },
      {
        '@type': 'Question',
        name: 'Where is The Brilliant Ideas located?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We have offices in Biratnagar (Hattkhola, Milanchok) and Kathmandu (Battishputtali, Rammandir Marga), Nepal. We work with clients across Nepal and internationally.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you work with international clients?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. We work remotely with clients around the world, alongside our clients in Nepal.',
        },
      },
    ],
  },
);
</script>

<template>
  <Navbar />

  <main class="relative overflow-x-clip pt-28 sm:pt-32">
    <!-- Nepal skyline — a faint horizon drifting in from the right corner -->
    <NuxtImg
      src="/image-story/nepal-skyline.webp"
      alt=""
      aria-hidden="true"
      width="2000"
      height="363"
      sizes="xs:70vw sm:70vw md:70vw lg:70vw xl:880px"
      loading="eager"
      class="pointer-events-none absolute right-0 top-36 z-0 w-[78vw] max-w-[880px] select-none opacity-[0.09] sm:top-32"
    />

    <!-- Header -->
    <section class="container-site relative z-10 pb-24 text-center sm:pb-28">
      <Reveal>
        <p class="font-devanagari text-2xl font-medium text-laligurans" lang="ne">
          नमस्ते
        </p>
        <p class="chapter mt-3 justify-center">
          Begin Your Chapter
          <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
            · नयाँ अध्याय
          </span>
        </p>
        <h1 class="mx-auto mt-4 max-w-3xl font-display text-4xl font-black text-ink sm:text-6xl">
          Every journey starts with hello
        </h1>
        <p class="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
          Tell us about your idea. Whether it&rsquo;s a rough sketch or a full plan, we&rsquo;ll
          help you find the path forward, with no obligation and no jargon.
        </p>
      </Reveal>
    </section>

    <!-- Form + info -->
    <section class="bg-paper-warm pb-24">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site grid gap-10 pt-14 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
        <!-- the form -->
        <Reveal>
          <div class="rounded-3xl border border-ink/10 bg-paper p-7 sm:p-10">
            <h2 class="font-display text-2xl font-bold text-ink">Send us a message</h2>
            <p class="mt-1.5 text-ink-soft">We reply within one business day.</p>
            <div class="mt-7">
              <ContactForm />
            </div>
          </div>
        </Reveal>

        <!-- contact details — one calm panel -->
        <Reveal :delay="140">
          <div class="lg:sticky lg:top-28">
            <NuxtImg
              src="/image-story/lantern-doorway.webp"
              alt="A brass lantern glowing beside an open, carved wooden doorway at dusk, an invitation inward"
              width="1122"
              height="1402"
              sizes="320px"
              class="mx-auto h-auto w-full max-w-[280px] sm:max-w-[320px]"
            />
            <div class="mt-6 rounded-3xl border border-ink/10 bg-paper p-8">
              <div>
                <p class="text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint">
                  Write to us
                </p>
                <a
                  :href="`mailto:${SITE.email}`"
                  class="mt-2 inline-block font-display text-lg font-bold text-ink transition-colors [overflow-wrap:anywhere] hover:text-madder sm:text-xl"
                >
                  {{ SITE.email }}
                </a>
              </div>

              <div class="mt-7 border-t border-ink/10 pt-7">
                <p class="text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint">
                  Our basecamps
                </p>
                <ul class="mt-4 space-y-4">
                  <li v-for="office in SITE.offices" :key="office.city">
                    <p class="font-display font-bold text-ink">{{ office.city }}</p>
                    <p class="text-sm leading-relaxed text-ink-soft">
                      {{ office.address }}, {{ office.country }}
                    </p>
                  </li>
                </ul>
              </div>

              <div class="mt-7 border-t border-ink/10 pt-7">
                <p class="text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint">
                  Office hours
                </p>
                <p class="mt-3 text-sm leading-relaxed text-ink-soft">
                  Sunday to Friday · 10:00&nbsp;AM to 6:00&nbsp;PM (NPT)
                  <br>
                  The mountains rest on Saturdays, and so do we.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  </main>

  <Footer :closing="false" />
</template>
