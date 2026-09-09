<script setup lang="ts">
import { SITE } from '#shared/data/site';
import { PROJECTS } from '#shared/data/projects';

const url = usePageSeo('/work', {
  title: 'Our Work: Projects & Case Studies',
  description:
    'Explore projects by The Brilliant Ideas: The Brilliant Chess, PixeryHub, Nepaler, NepaliNest, and more. Websites, mobile apps, and products built in Nepal.',
  ogTitle: 'Our Work | The Brilliant Ideas',
  ogDescription: 'Websites, mobile apps, and digital products built in Nepal by The Brilliant Ideas.',
  ogType: 'website',
});

useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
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
            width="1114"
            height="1412"
            preload
            loading="eager"
            sizes="xs:90vw sm:480px"
            class="h-auto w-full max-w-[480px]"
          />
        </Reveal>
      </div>
    </section>

    <!-- Projects — each card is a doorway into that project's brand world -->
    <section class="bg-paper-warm pb-20">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site space-y-8 pt-14 sm:space-y-10">
        <Reveal v-for="(project, i) in PROJECTS" :key="project.slug" as="article">
          <NuxtLink
            :to="`/work/${project.slug}`"
            class="group relative block overflow-hidden rounded-[2rem] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_36px_82px_-34px_rgba(34,48,58,0.38)] motion-reduce:hover:translate-y-0"
            :style="{ background: project.brand.bg, boxShadow: '0 18px 52px -32px rgba(34,48,58,0.34)' }"
          >
            <CardChrome :title="project.title" :fg="project.brand.fg" watermark-class="text-[7rem] sm:text-[11rem]" />

            <div
              class="relative grid items-center gap-10 p-7 sm:p-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14"
              :class="{ 'lg:[&>*:first-child]:order-2': i % 2 === 1 }"
            >
              <div>
                <p
                  class="text-xs font-semibold uppercase tracking-[0.28em]"
                  :style="{ color: project.brand.fg, opacity: 0.6 }"
                >
                  Expedition {{ String(i + 1).padStart(2, '0') }} · {{ project.date }}
                </p>
                <TrailFlags class="mt-3 h-4 w-[68px]" :color="project.brand.fg" />
                <NuxtImg
                  v-if="project.frameIcon"
                  :src="project.frameIcon"
                  alt=""
                  aria-hidden="true"
                  width="824"
                  height="824"
                  sizes="56px"
                  class="mt-6 h-12 w-12 object-contain sm:h-14 sm:w-14"
                />
                <h2
                  class="mt-4 font-display text-[2rem] font-black leading-[1.0] tracking-tight sm:text-[3.3rem]"
                  :style="{ color: project.brand.fg }"
                >
                  {{ project.title }}
                </h2>
                <p class="mt-4 font-display text-lg italic sm:text-xl" :style="{ color: project.brand.fg, opacity: 0.85 }">
                  {{ project.tagline }}
                </p>
                <p class="mt-4 max-w-md leading-relaxed" :style="{ color: project.brand.fg, opacity: 0.75 }">
                  {{ project.description }}
                </p>
                <div class="mt-5 flex flex-wrap gap-2">
                  <span
                    v-for="tag in project.tags"
                    :key="tag"
                    class="rounded-full border px-3.5 py-1.5 text-xs font-semibold"
                    :style="{ borderColor: `${project.brand.fg}40`, color: project.brand.fg, backgroundColor: `${project.brand.fg}14` }"
                  >
                    {{ tag }}
                  </span>
                </div>
                <span
                  class="mt-7 inline-flex items-center gap-2 font-semibold"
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
                    class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5 motion-reduce:transition-none"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>

              <!-- the work itself: mini fan of screens, or a browser card -->
              <ProjectVisual
                :project="project"
                :priority="i === 0"
                :class="project.frame === 'window' ? 'max-w-[460px]' : 'max-w-[520px]'"
              />
            </div>
          </NuxtLink>
        </Reveal>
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
