<script setup lang="ts">
import { pageUrl } from '#shared/data/site';
import { TEAM, MASCOT } from '#shared/data/team';

const url = usePageSeo('/about', {
  title: 'About Us: Our Story & Team',
  description:
    'Meet The Brilliant Ideas, a digital agency from Biratnagar and Kathmandu, Nepal. Our story, our values, and the team of designers, developers, and strategists behind our work.',
  ogTitle: 'About The Brilliant Ideas, Digital Agency Team in Nepal',
  ogDescription:
    'Our story, our values, and the team of designers, developers, and strategists behind The Brilliant Ideas.',
  ogType: 'website',
});

useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: pageUrl('/') },
    { '@type': 'ListItem', position: 2, name: 'About', item: url },
  ],
});

const VALUES = [
  {
    title: 'Steady as the Rhino',
    subtitle: 'Reliability',
    image: '/image-story/img5.webp', w: 1122, h: 1402,
    description:
      'The one-horned rhino of Chitwan moves with unstoppable purpose. So do we: deadlines kept, promises delivered, no surprises.',
  },
  {
    title: 'Bright as the Laligurans',
    subtitle: 'Creativity',
    image: '/image-story/laligurans-bloom.webp', w: 1122, h: 1402,
    description:
      'In spring, whole hillsides bloom red with rhododendron. Our work is made to stand out the same way, impossible to miss.',
  },
  {
    title: 'Bold as the Danphe',
    subtitle: 'Innovation',
    image: '/image-story/danphe-nepal.webp', w: 1114, h: 1412,
    description:
      'The Himalayan monal wears every colour without fear. We embrace new technologies and daring ideas just as freely.',
  },
  {
    title: 'Honest as the Mountains',
    subtitle: 'Integrity',
    image: '/image-story/mountain-lake.webp', w: 1254, h: 1254,
    description:
      'The Himalayas do not pretend. We are transparent about scope, cost, and timelines, with our clients and with each other.',
  },
];

// The craft lineage we come from — each artisan is a principle we build by.
const MAKERS = [
  { img: 'newari-woodcarver', n: '01', title: 'The Woodcarver', ne: 'काष्ठकला', copy: 'A single lattice window can take a year, every joint cut by hand. We sweat our details the same way — down to the easing of a button.', w: 1024, h: 1536, alt: 'A watercolour of a Newari woodcarver chiselling an intricate lattice window' },
  { img: 'potter', n: '02', title: 'The Potter', ne: 'माटोकला', copy: 'Clay finds its form on a wheel that refuses to be hurried. Good software is thrown the same way: centred, tested, and true.', w: 1122, h: 1402, alt: 'A watercolour of a Nepali potter shaping a clay pot on the wheel' },
  { img: 'loom-weaver', n: '03', title: 'The Weaver', ne: 'बुनाइ', copy: 'A dhaka pattern is counted thread by thread; one wrong colour shows for a lifetime. We hold every interface to that same standard.', w: 1122, h: 1402, alt: 'A watercolour of a Nepali weaver at a wooden loom working a dhaka textile' },
  { img: 'basket-weaver', n: '04', title: 'The Basketmaker', ne: 'बाँसकला', copy: 'A doko carries a whole harvest because every strand is placed with intent. We build systems to hold real weight, strand by strand.', w: 1122, h: 1402, alt: 'A watercolour of a craftsman weaving a bamboo doko basket' },
  { img: 'thangka-painter', n: '05', title: 'The Thangka Painter', ne: 'पौभा', copy: 'A thangka is painted grain by grain, sometimes over months, so it can be read for centuries. We design for the long view — built to last, not just to launch.', w: 1122, h: 1402, alt: 'A watercolour of a Nepali thangka painter working on a Buddhist scroll' },
  { img: 'mithila-artist', n: '06', title: 'The Mithila Painter', ne: 'मिथिला कला', copy: 'For centuries our walls have been painted with bold, fearless lines. We tell your story with the same colour and confidence.', w: 1060, h: 1484, alt: 'A watercolour of a woman painting traditional Mithila folk art' },
];

const SOCIAL_ICONS: Record<string, { label: string; path: string }> = {
  linkedin: { label: 'LinkedIn', path: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z' },
  github: { label: 'GitHub', path: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' },
  instagram: { label: 'Instagram', path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
  twitter: { label: 'X', path: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' },
  facebook: { label: 'Facebook', path: 'M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z' },
};
// render order matches the original: linkedin, github, instagram, twitter, facebook
const SOCIAL_ORDER = ['linkedin', 'github', 'instagram', 'twitter', 'facebook'] as const;
</script>

<template>
  <Navbar />

  <main class="pt-28 sm:pt-32">
    <!-- Header -->
    <section class="container-site pb-16 text-center sm:pb-20">
      <Reveal>
        <p class="chapter justify-center">
          Our Story
          <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
            · हाम्रो कथा
          </span>
        </p>
        <h1 class="mx-auto mt-4 max-w-3xl font-display text-4xl font-black text-ink sm:text-6xl">
          A small team from Nepal with mountain-sized ambition
        </h1>
        <p class="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
          The Brilliant Ideas began with a simple belief: world-class digital work can come
          from anywhere, even from the foothills of the Himalayas. Especially from there.
        </p>
      </Reveal>
    </section>

    <!-- Story -->
    <section class="bg-paper-warm pb-20">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site grid items-center gap-12 pt-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <h2 class="font-display text-3xl font-black text-ink sm:text-4xl">
            From Biratnagar to the world
          </h2>
          <div class="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
            <p>
              We started in Biratnagar, in Hattkhola, Milanchok, and grew a second basecamp in
              Kathmandu. From these two cities we serve clients across Nepal and beyond.
            </p>
            <p>
              We specialise in web development, mobile apps, branding, and custom software. Our
              team combines technical depth with creative instinct to build products that are
              not just functional, but memorable.
            </p>
            <p>
              Whether you are a startup taking your first step or an established business ready
              to scale, we treat your idea like our own, because partnerships, like
              friendships forged on a trail, last longest when both sides carry the load.
            </p>
          </div>
        </Reveal>
        <Reveal :delay="150">
          <NuxtImg
            src="/image-story/guanyin-hand.webp"
            alt="A serene figure cradled within a hand forming a mudra, a fine ink engraving of stillness and craft"
            width="736"
            height="1217"
            sizes="xs:100vw sm:420px"
            class="mx-auto h-auto w-full max-w-[420px]"
          />
        </Reveal>
      </div>
    </section>

    <!-- A nation of makers — the craft heritage we come from -->
    <section class="bg-paper pb-20">
      <ArtRidge fill="#FBF9F5" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-14">
        <Reveal class="mx-auto max-w-2xl text-center">
          <p class="chapter justify-center">
            Craft In Our Blood
            <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
              · हाम्रो सीप
            </span>
          </p>
          <h2 class="mt-4 font-display text-3xl font-black text-ink sm:text-4xl">
            We come from a nation of makers
          </h2>
          <p class="mx-auto mt-4 text-lg leading-relaxed text-ink-soft">
            Long before anyone here wrote a line of code, our valleys and plains were already
            shaping wood, clay, and cane by hand. We build software the same way.
          </p>
        </Reveal>

        <div class="mt-12 space-y-14 sm:space-y-20">
          <Reveal
            v-for="(maker, i) in MAKERS"
            :key="maker.img"
            as="article"
            class="grid items-center gap-8 sm:grid-cols-2 sm:gap-12"
          >
            <div class="flex justify-center" :class="i % 2 === 1 ? 'sm:order-2 sm:justify-start' : 'sm:justify-end'">
              <NuxtImg
                :src="`/image-story/${maker.img}.webp`"
                :alt="maker.alt"
                :width="maker.w"
                :height="maker.h"
                sizes="xs:80vw lg:44vw"
                loading="lazy"
                class="h-auto w-full max-w-[340px] object-contain sm:max-w-[420px] lg:max-w-[480px]"
              />
            </div>
            <div class="text-center sm:text-left" :class="{ 'sm:order-1 sm:text-right': i % 2 === 1 }">
              <p class="text-xs font-bold uppercase tracking-[0.2em] text-laligurans">
                {{ maker.n }}
                <span class="ml-2 font-devanagari text-sm normal-case tracking-normal text-ink-faint" lang="ne">
                  {{ maker.ne }}
                </span>
              </p>
              <h3 class="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">{{ maker.title }}</h3>
              <p class="mx-auto mt-4 max-w-md leading-relaxed text-ink-soft" :class="i % 2 === 1 ? 'sm:ml-auto sm:mr-0' : 'sm:mx-0'">
                {{ maker.copy }}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal as="article" class="mt-14 grid items-center gap-8 sm:mt-20 sm:grid-cols-2 sm:gap-12">
          <div class="flex items-end justify-center gap-4 sm:justify-end sm:gap-6">
            <NuxtImg
              src="/image-story/bamboo-basket.webp"
              alt="A watercolour of a handwoven bamboo basket"
              width="1400"
              height="934"
              sizes="xs:44vw sm:22vw"
              loading="lazy"
              class="h-auto w-1/2 max-w-[220px] object-contain"
            />
            <NuxtImg
              src="/image-story/terracotta-cloth.webp"
              alt="A watercolour of a terracotta water pot beside folded dhaka cloth"
              width="1024"
              height="1536"
              sizes="xs:40vw sm:20vw"
              loading="lazy"
              class="h-auto w-[44%] max-w-[190px] object-contain"
            />
          </div>
          <div class="text-center sm:text-left">
            <p class="text-xs font-bold uppercase tracking-[0.2em] text-laligurans">Even the everyday</p>
            <h3 class="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">Beauty in useful things</h3>
            <p class="mx-auto mt-4 max-w-md leading-relaxed text-ink-soft sm:mx-0">
              Not all craft hangs in a temple. A clay pot, a woven basket — made plainly, made to
              last. We give the ordinary screens the same care as the grand ones.
            </p>
          </div>
        </Reveal>

        <Reveal class="mx-auto mt-16 max-w-xl text-center sm:mt-20">
          <p class="font-display text-2xl italic leading-snug text-ink sm:text-3xl">
            The tools have changed. The patience hasn&rsquo;t.
          </p>
        </Reveal>
      </div>
    </section>

    <!-- Values -->
    <section class="bg-paper pb-20">
      <ArtRidge fill="#FBF9F5" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-14">
        <Reveal class="max-w-2xl">
          <p class="chapter">
            What We Live By
            <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
              · हाम्रा मूल्य
            </span>
          </p>
          <h2 class="mt-4 font-display text-3xl font-black text-ink sm:text-4xl">
            Values borrowed from the land itself
          </h2>
        </Reveal>
        <div class="mt-12 space-y-14 sm:space-y-20">
          <Reveal
            v-for="(value, i) in VALUES"
            :key="value.title"
            as="article"
            class="grid items-center gap-8 sm:grid-cols-2 sm:gap-12"
          >
            <div class="flex justify-center" :class="i % 2 === 1 ? 'sm:order-2 sm:justify-start' : 'sm:justify-end'">
              <NuxtImg
                :src="value.image"
                :alt="value.title"
                :width="value.w"
                :height="value.h"
                sizes="xs:80vw lg:44vw"
                class="h-auto w-full max-w-[340px] object-contain sm:max-w-[420px] lg:max-w-[480px]"
              />
            </div>
            <div class="text-center sm:text-left" :class="{ 'sm:order-1 sm:text-right': i % 2 === 1 }">
              <p class="text-xs font-bold uppercase tracking-[0.2em] text-laligurans">
                {{ value.subtitle }}
              </p>
              <h3 class="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">
                {{ value.title }}
              </h3>
              <p class="mx-auto mt-4 max-w-md leading-relaxed text-ink-soft" :class="i % 2 === 1 ? 'sm:ml-auto sm:mr-0' : 'sm:mx-0'">
                {{ value.description }}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="bg-paper-warm pb-20">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-14">
        <div class="grid items-center gap-8 lg:grid-cols-[1fr_1fr]">
          <Reveal class="max-w-2xl">
            <p class="chapter">
              The Basecamp Crew
              <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                · हाम्रो टोली
              </span>
            </p>
            <h2 class="mt-4 font-display text-3xl font-black text-ink sm:text-4xl">
              Meet the team
            </h2>
            <p class="mt-4 text-lg leading-relaxed text-ink-soft">
              The designers, developers, and strategists who carry every project to its summit.
            </p>
          </Reveal>
          <Reveal :delay="120" class="flex justify-center lg:justify-end">
            <NuxtImg
              src="/image-story/basecamp.webp"
              alt="A small crew resting at a Himalayan basecamp with tents, a campfire, and prayer flags beneath misty peaks"
              width="1122"
              height="1402"
              sizes="xs:100vw sm:448px"
              class="h-auto w-full max-w-md"
            />
          </Reveal>
        </div>

        <div class="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal v-for="(member, i) in TEAM" :key="member.name" :delay="(i % 3) * 90" as="figure" class="h-full">
            <TiltCard :max="8" class="h-full">
              <div class="group h-full overflow-hidden rounded-3xl border border-ink/10 bg-paper transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(34,48,58,0.10)]">
                <div class="relative aspect-[4/3.4] overflow-hidden">
                  <NuxtImg
                    :src="member.image"
                    :alt="`${member.name}, ${member.role} at The Brilliant Ideas`"
                    class="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="xs:100vw sm:50vw lg:33vw"
                  />
                </div>
                <figcaption class="p-6">
                  <h3 class="font-display text-xl font-bold text-ink">{{ member.name }}</h3>
                  <p class="mt-0.5 text-sm font-semibold text-sunrise-deep">{{ member.role }}</p>
                  <p class="mt-2.5 text-sm leading-relaxed text-ink-soft">{{ member.bio }}</p>
                  <div v-if="member.social" class="mt-4 flex gap-3">
                    <template v-for="key in SOCIAL_ORDER" :key="key">
                      <a
                        v-if="member.social[key]"
                        :href="member.social[key]"
                        target="_blank"
                        rel="noopener noreferrer"
                        :aria-label="`${member.name} on ${SOCIAL_ICONS[key]!.label}`"
                        class="text-ink-faint transition-colors hover:text-sunrise-deep"
                      >
                        <svg class="h-[18px] w-[18px]" fill="currentColor" viewBox="0 0 24 24"><path :d="SOCIAL_ICONS[key]!.path" /></svg>
                      </a>
                    </template>
                  </div>
                </figcaption>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        <!-- Scooby, the mascot -->
        <Reveal class="mt-12">
          <div class="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-3xl border border-ink/10 bg-paper p-8 text-center sm:flex-row sm:text-left">
            <div class="relative h-36 w-36 flex-shrink-0 overflow-hidden rounded-3xl">
              <NuxtImg
                :src="MASCOT.image"
                :alt="`${MASCOT.name}, our ${MASCOT.role}`"
                class="absolute inset-0 h-full w-full object-cover object-top"
                sizes="144px"
              />
            </div>
            <div>
              <h3 class="font-display text-2xl font-bold text-ink">{{ MASCOT.name }} 🐾</h3>
              <p class="mt-0.5 font-semibold text-sunrise-deep">{{ MASCOT.role }}</p>
              <p class="mt-2 leading-relaxed text-ink-soft">{{ MASCOT.bio }}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>

    <!-- CTA -->
    <section class="relative overflow-hidden bg-paper-warm py-20">
      <ArtLaligurans class="absolute -right-8 bottom-0 w-40 -scale-x-100 opacity-60 sm:w-52" />
      <div class="container-site relative z-10 text-center">
        <Reveal>
          <ArtPrayerFlagLine class="mx-auto w-56" />
          <h2 class="mx-auto mt-6 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
            Want to walk the trail with us?
          </h2>
          <div class="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <NuxtLink to="/contact" class="btn-primary">Get In Touch</NuxtLink>
            <NuxtLink to="/work" class="btn-outline">View Our Work</NuxtLink>
          </div>
        </Reveal>
      </div>
    </section>
  </main>

  <Footer :closing="false" />
</template>
