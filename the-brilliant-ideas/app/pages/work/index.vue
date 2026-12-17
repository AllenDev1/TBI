<script setup lang="ts">
import { pageUrl } from '#shared/data/site';
import { PROJECTS } from '#shared/data/projects';

// Expedition numbers follow PROJECTS order (user-mandated), across both tiers.
const numbered = PROJECTS.map((project, i) => ({ project, no: String(i + 1).padStart(2, '0') }));
const feature = numbered.filter(({ project }) => project.tier === 'feature');
const more = numbered.filter(({ project }) => project.tier === 'more');

const url = usePageSeo('/work', {
  title: 'Our Work: Projects & Case Studies',
  description:
    'Explore projects by The Brilliant Ideas: Nepaler, NepEdu, MyHRHouse, PixeryHub, The Brilliant Chess, and more. Websites, mobile apps, and SaaS built in Nepal.',
  ogTitle: 'Our Work | The Brilliant Ideas',
  ogDescription: 'Websites, mobile apps, and digital products built in Nepal by The Brilliant Ideas.',
  ogType: 'website',
});

useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: pageUrl('/') },
    { '@type': 'ListItem', position: 2, name: 'Work', item: url },
  ],
});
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
              The Expedition Log
              <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                · अभियान
              </span>
            </p>
            <h1 class="mx-auto mt-4 max-w-3xl font-display text-4xl font-black text-ink sm:text-6xl lg:mx-0">
              Every project is a peak
              <span class="block italic text-laligurans">we&rsquo;ve climbed.</span>
            </h1>
            <p class="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft lg:mx-0">
              Apps, platforms, and products, each one a journey with its own story. Here are
              some of the summits so far.
            </p>
          </Reveal>
        </div>
        <Reveal :delay="150" class="flex justify-center lg:justify-end">
          <NuxtImg
            src="/image-story/summit-flags.webp"
            alt="A watercolour of a lone climber on a Himalayan summit beneath a line of prayer flags, a stupa, pagoda, and waterfall in the valley below"
            width="768"
            height="930"
            preload
            loading="eager"
            sizes="xs:90vw sm:480px"
            class="h-auto w-full max-w-[480px]"
          />
        </Reveal>
      </div>
    </section>

    <!-- The mosaic — edge to edge, square brand tiles hung like plates on a
         gallery wall; each one a doorway into that project's own world -->
    <section class="bg-paper-warm pb-16 sm:pb-24">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <h2 class="sr-only">Featured projects</h2>
      <div class="grid gap-1.5 px-1.5 pt-6 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal
          v-for="({ project, no }, i) in feature"
          :key="project.slug"
          as="article"
          :delay="(i % 3) * 90"
        >
          <NuxtLink
            :to="`/work/${project.slug}`"
            class="group relative flex aspect-square flex-col overflow-hidden"
            :style="{ background: project.brand.bg }"
          >
            <CardChrome
              :title="project.title"
              :fg="project.brand.fg"
              watermark-class="text-[6.5rem] sm:text-[8rem]"
              frame-class="inset-3 rounded-[1.25rem] sm:inset-4"
            />

            <!-- masthead: number and date, the mark in the corner -->
            <div class="relative flex items-start justify-between p-7 sm:p-8">
              <p
                class="text-[11px] font-semibold uppercase tracking-[0.3em]"
                :style="{ color: project.brand.fg, opacity: 0.62 }"
              >
                {{ no }} · {{ project.date }}
              </p>
              <NuxtImg
                v-if="project.frameIcon"
                :src="project.frameIcon"
                alt=""
                aria-hidden="true"
                width="824"
                sizes="48px"
                class="h-10 w-10 object-contain sm:h-11 sm:w-11"
              />
            </div>

            <!-- the work itself, centred on its own ground. The fan stands about
                 as tall as it is wide, so it is sized from the free height
                 between masthead and name, never from the tile's width. -->
            <div class="relative flex min-h-0 flex-1 items-center justify-center">
              <div class="flex aspect-[0.9] h-full max-w-full items-center">
                <ProjectVisual
                  :project="project"
                  :priority="i < 3"
                  class="w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                />
              </div>
            </div>

            <!-- the name, and the way in -->
            <div class="relative flex items-end justify-between gap-6 p-7 sm:p-8">
              <div>
                <h3
                  class="font-display text-[1.9rem] font-black leading-none tracking-tight sm:text-[2.2rem]"
                  :style="{ color: project.brand.fg }"
                >
                  {{ project.title }}
                </h3>
                <p class="mt-2 font-display text-[0.95rem] italic" :style="{ color: project.brand.fg, opacity: 0.78 }">
                  {{ project.tagline }}
                </p>
              </div>
              <span
                aria-hidden="true"
                class="grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-[transform,background-color] duration-300 ease-out group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                :style="{ borderColor: `${project.brand.fg}4D`, color: project.brand.fg }"
              >
                <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </div>
          </NuxtLink>
        </Reveal>
      </div>

      <!-- More from the log — quieter tiles for the projects still gathering imagery -->
      <div v-if="more.length" class="container-site pt-20 sm:pt-24">
        <Reveal>
          <p class="chapter">
            More from the log
            <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
              · थप काम
            </span>
          </p>
        </Reveal>
        <div class="mt-8 grid gap-5 sm:grid-cols-3">
          <Reveal v-for="({ project, no }, i) in more" :key="project.slug" as="article" :delay="i * 80">
            <NuxtLink
              :to="`/work/${project.slug}`"
              class="group relative flex aspect-[4/5] flex-col overflow-hidden rounded-[1.5rem] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_30px_70px_-34px_rgba(34,48,58,0.45)] motion-reduce:hover:translate-y-0"
              :style="{ background: project.brand.bg, boxShadow: '0 14px 40px -30px rgba(34,48,58,0.34)' }"
            >
              <CardChrome
                :title="project.title"
                :fg="project.brand.fg"
                watermark-class="text-[5rem]"
                frame-class="inset-2.5 rounded-[1.15rem]"
              />
              <p
                class="relative p-6 text-[11px] font-semibold uppercase tracking-[0.3em]"
                :style="{ color: project.brand.fg, opacity: 0.62 }"
              >
                {{ no }} · {{ project.date }}
              </p>
              <div class="relative flex min-h-0 flex-1 items-center justify-center px-6">
                <div v-if="project.frame === 'window'" class="flex aspect-[0.9] h-full max-w-full items-center">
                  <ProjectVisual :project="project" class="w-full" />
                </div>
                <ProjectVisual v-else :project="project" class="w-[88%]" />
              </div>
              <div class="relative p-6">
                <h3 class="font-display text-2xl font-black leading-none" :style="{ color: project.brand.fg }">
                  {{ project.title }}
                </h3>
                <p class="mt-2 font-display text-sm italic" :style="{ color: project.brand.fg, opacity: 0.78 }">
                  {{ project.tagline }}
                </p>
              </div>
            </NuxtLink>
          </Reveal>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="bg-paper-warm py-20 text-center">
      <div class="container-site">
        <Reveal>
          <ArtPrayerFlagLine class="mx-auto w-56" />
          <h2 class="mx-auto mt-6 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
            Your project could be the next entry in this log
          </h2>
          <NuxtLink to="/contact" class="btn-primary mt-8">
            Start Your Project
          </NuxtLink>
        </Reveal>
      </div>
    </section>
  </main>

  <Footer :closing="false" />
</template>
