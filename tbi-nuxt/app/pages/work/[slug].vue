<script setup lang="ts">
import { SITE } from '#shared/data/site';
import { PROJECTS, getProject } from '#shared/data/projects';

const route = useRoute();
const project = getProject(String(route.params.slug));
if (!project) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true });
}

const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
const nextIdx = (idx + 1) % PROJECTS.length;
const next = PROJECTS[nextIdx]!;
const { bg, fg } = project.brand;

const expeditionNo = String(idx + 1).padStart(2, '0');
const nextNo = String(nextIdx + 1).padStart(2, '0');

type ProjectLink = { href: string; label: string; download?: boolean };
const links: ProjectLink[] = [];
if (project.externalLink) links.push({ href: project.externalLink, label: 'Live Website' });
if (project.appLink) links.push({ href: project.appLink, label: 'Google Play' });
if (project.iosLink) links.push({ href: project.iosLink, label: 'App Store' });
if (project.apkLink) links.push({ href: project.apkLink, label: 'Download APK', download: true });

// Field notes — the same facts as before, kept honest (nothing invented),
// relabelled to read like a colophon rather than an app-store info bar.
const fieldNotes = [
  { label: 'Launch', value: project.date },
  { label: 'Type', value: project.caseStudy?.projectType },
  { label: 'Our role', value: project.caseStudy?.role },
  { label: 'Platform', value: project.tags.join(' · ') },
  { label: 'Field', value: project.appMeta?.category },
  { label: 'Studio', value: project.appMeta?.developer ?? 'The Brilliant Ideas' },
  { label: 'Language', value: project.appMeta?.language === 'EN' ? 'English' : project.appMeta?.language },
  { label: 'Weight', value: project.appMeta?.size },
  { label: 'Rating', value: project.appMeta?.ageRating },
].filter((f): f is { label: string; value: string } => Boolean(f.value));

const heroShots = project.gallery.slice(0, 3);
const heroIcon = project.frameIcon ?? project.appMeta?.icon;

// the soft handcrafted wash laid over each brand-coloured panel, so the
// solid fills read as painted paper rather than flat digital blocks
const wash = (colour: string) =>
  `radial-gradient(62% 58% at 13% 10%, ${colour}12, transparent 52%), radial-gradient(140% 132% at 50% 0%, transparent 60%, rgba(9,14,20,0.18) 100%)`;

const acts = project.caseStudy
  ? [
      { n: '01', h: 'The problem', ne: 'समस्या', body: project.caseStudy.challenge },
      { n: '02', h: 'The route we took', ne: 'बाटो', body: project.caseStudy.approach },
      { n: '03', h: 'What shipped', ne: 'नतिजा', body: project.caseStudy.outcome },
    ]
  : [];

const url = usePageSeo(`/work/${project.slug}`, {
  title: `${project.title}: ${project.tagline}`,
  description: project.description,
  ogTitle: `${project.title} | The Brilliant Ideas`,
  ogDescription: project.description,
  ogType: 'article',
  ogImage: { url: `${SITE.url}${project.image}`, alt: project.title },
});

useJsonLd(
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
      { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE.url}/work` },
      { '@type': 'ListItem', position: 3, name: project.title, item: url },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    image: `${SITE.url}${project.image}`,
    dateCreated: String(project.year),
    creator: { '@id': `${SITE.url}/#organization` },
    ...(project.externalLink ? { url: project.externalLink } : {}),
  },
);
</script>

<template>
  <Navbar theme="dark" />

  <main>
    <!-- ——— Hero — the project's own brand world, painted onto paper ——— -->
    <section
      class="relative flex min-h-[min(92vh,940px)] items-center overflow-hidden"
      :style="{ background: bg }"
    >
      <!-- watercolor wash + faint grain — handcrafted, not a flat fill -->
      <span aria-hidden="true" class="pointer-events-none absolute inset-0" :style="{ background: wash(fg) }" />
      <span aria-hidden="true" class="card-grain pointer-events-none absolute inset-0" />
      <!-- giant watermark title bleeding off the canvas -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-[0.18em] left-0 select-none whitespace-nowrap font-display text-[19vw] font-black uppercase leading-none tracking-tight"
        :style="{ '-webkit-text-stroke': `1px ${fg}`, color: 'transparent', opacity: 0.13 }"
      >
        {{ project.title }}
      </div>

      <div class="container-site relative grid w-full items-center gap-14 pb-28 pt-32 sm:pt-36 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        <Reveal>
          <nav aria-label="Breadcrumb">
            <NuxtLink
              to="/work"
              class="text-sm font-semibold transition-opacity hover:opacity-100"
              :style="{ color: fg, opacity: 0.6 }"
            >
              ← The Expedition Log
            </NuxtLink>
          </nav>

          <!-- editorial masthead line: EXPEDITION 01 — APRIL 2023 -->
          <p
            class="mt-9 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em]"
            :style="{ color: fg, opacity: 0.72 }"
          >
            Expedition {{ expeditionNo }}
            <span aria-hidden="true" class="h-px w-8" :style="{ background: `${fg}66` }" />
            {{ project.date }}
          </p>
          <TrailFlags class="mt-4 h-4 w-[68px]" :color="fg" />

          <NuxtImg
            v-if="heroIcon"
            :src="heroIcon"
            :alt="`${project.title} logo`"
            width="824"
            height="824"
            loading="eager"
            sizes="80px"
            class="mt-7 h-16 w-16 object-contain sm:h-20 sm:w-20"
          />

          <h1
            class="mt-5 font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl"
            :style="{ color: fg }"
          >
            {{ project.title }}
          </h1>
          <p class="mt-5 font-display text-xl italic sm:text-2xl" :style="{ color: fg, opacity: 0.85 }">
            {{ project.tagline }}
          </p>

          <div class="mt-7 flex flex-wrap gap-2">
            <span
              v-for="tag in project.tags"
              :key="tag"
              class="rounded-full border px-3.5 py-1.5 text-xs font-semibold"
              :style="{ borderColor: `${fg}40`, color: fg, backgroundColor: `${fg}12` }"
            >
              {{ tag }}
            </span>
          </div>

          <div class="mt-9 flex flex-wrap items-center gap-3">
            <template v-for="(link, i) in links" :key="link.label">
              <a
                v-if="link.download"
                :href="link.href"
                download
                class="rounded-full border px-6 py-3 text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
                :style="{ borderColor: `${fg}59`, color: fg }"
              >
                {{ link.label }}
              </a>
              <a
                v-else
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                class="rounded-full border px-6 py-3 text-sm font-bold transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
                :style="i === 0 ? { background: fg, color: bg, borderColor: fg } : { borderColor: `${fg}59`, color: fg }"
              >
                {{ link.label }}
              </a>
            </template>
            <span
              v-if="links.length === 0"
              class="rounded-full border px-5 py-2.5 text-sm font-semibold"
              :style="{ borderColor: `${fg}40`, color: fg, opacity: 0.8 }"
            >
              In the making — coming soon
            </span>
          </div>
        </Reveal>

        <!-- the work itself: fanned screens (apps) or a tilted canvas (web) -->
        <Reveal :delay="150">
          <div v-if="project.frame === 'window'" class="relative mx-auto flex w-full max-w-[560px] items-center justify-center pt-4">
            <div
              aria-hidden="true"
              class="pointer-events-none absolute bottom-2 left-1/2 h-12 w-[68%] -translate-x-1/2 rounded-[50%] bg-black/30 blur-2xl"
            />
            <TiltCard :max="5" :scale="1.01" class="relative z-10 w-[36%] shrink-0 -rotate-[10deg] translate-y-8 -mr-[9%]">
              <NuxtImg
                :src="heroShots[0]"
                :alt="`${project.title} screen 1`"
                width="1320"
                height="2868"
                preload
                loading="eager"
                class="w-full rounded-[1.4rem] shadow-[0_24px_60px_rgba(0,0,0,0.4)] ring-1 ring-white/15"
                sizes="220px"
              />
            </TiltCard>
            <TiltCard :max="5" :scale="1.02" class="relative z-20 w-[44%] shrink-0">
              <NuxtImg
                :src="heroShots[1] ?? heroShots[0]"
                :alt="`${project.title} screen 2`"
                width="1320"
                height="2868"
                preload
                loading="eager"
                class="w-full rounded-[1.6rem] shadow-[0_40px_96px_rgba(0,0,0,0.52)] ring-1 ring-white/25"
                sizes="280px"
              />
            </TiltCard>
            <TiltCard :max="5" :scale="1.01" class="relative z-10 w-[36%] shrink-0 rotate-[10deg] translate-y-8 -ml-[9%]">
              <NuxtImg
                :src="heroShots[2] ?? heroShots[0]"
                :alt="`${project.title} screen 3`"
                width="1320"
                height="2868"
                preload
                loading="eager"
                class="w-full rounded-[1.4rem] shadow-[0_24px_60px_rgba(0,0,0,0.4)] ring-1 ring-white/15"
                sizes="220px"
              />
            </TiltCard>
          </div>
          <div v-else class="relative mx-auto w-full max-w-[600px]">
            <div
              aria-hidden="true"
              class="pointer-events-none absolute -bottom-5 left-1/2 h-12 w-[82%] -translate-x-1/2 rounded-[50%] bg-black/25 blur-2xl"
            />
            <TiltCard :max="4" :scale="1.01" class="relative rotate-1">
              <div
                class="rounded-2xl p-2 shadow-[0_40px_96px_rgba(0,0,0,0.46)] ring-1 ring-white/15"
                :style="{ background: `${fg}14` }"
              >
                <div class="flex items-center gap-1.5 px-3 py-2.5">
                  <span class="h-2.5 w-2.5 rounded-full" :style="{ background: `${fg}4D` }" />
                  <span class="h-2.5 w-2.5 rounded-full" :style="{ background: `${fg}33` }" />
                  <span class="h-2.5 w-2.5 rounded-full" :style="{ background: `${fg}26` }" />
                </div>
                <div class="relative aspect-[16/10] overflow-hidden rounded-xl">
                  <NuxtImg
                    :src="project.image"
                    :alt="`${project.title} website`"
                    preload
                    loading="eager"
                    class="absolute inset-0 h-full w-full object-cover object-top"
                    sizes="xs:90vw lg:600px"
                  />
                </div>
              </div>
            </TiltCard>
          </div>
        </Reveal>
      </div>
    </section>

    <!-- ——— Chapter divider — a quiet breath between the cover and the story ——— -->
    <section class="bg-paper">
      <!-- overlaps 1px DOWN into the paper (not up) so the paper mountains fully
           cover the hero's wash-darkened bottom edge — otherwise it peeks as a line -->
      <ArtRidge fill="#FBF9F5" class="relative z-10 h-14 -translate-y-[calc(100%-1px)] sm:h-20" />
      <Reveal class="container-site flex flex-col items-center pt-6 text-center sm:pt-10">
        <TrailFlags class="h-5 w-24" color="#A62B44" />
        <p class="mt-5 max-w-xl font-display text-xl italic leading-relaxed text-ink-soft sm:text-2xl">
          &ldquo;{{ project.tagline }}&rdquo;
        </p>
        <span class="font-devanagari mt-4 text-sm text-ink-faint" lang="ne">
          कथा — the story
        </span>
      </Reveal>
    </section>

    <!-- ——— The story + field notes ——— -->
    <section class="bg-paper py-16 sm:py-24">
      <div class="container-site grid gap-14 lg:grid-cols-[1.55fr_1fr] lg:gap-24">
        <Reveal as="article">
          <p class="chapter">
            The Story
            <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
              · कथा
            </span>
          </p>
          <h2 class="mt-5 max-w-2xl font-display text-3xl font-black leading-[1.12] text-ink sm:text-[2.6rem]">
            {{ project.description }}
          </h2>
          <div class="mt-8 max-w-2xl text-lg leading-[1.85] text-ink-soft">
            <p class="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-6xl first-letter:font-black first-letter:leading-[0.72] first-letter:text-laligurans">
              {{ project.longDescription }}
            </p>
          </div>
          <div v-if="links.length > 0" class="mt-10 flex flex-wrap gap-3">
            <template v-for="(link, i) in links" :key="link.label">
              <a v-if="link.download" :href="link.href" download class="btn-outline">
                {{ link.label }}
              </a>
              <a
                v-else
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
                :class="i === 0 ? 'btn-primary' : 'btn-outline'"
              >
                {{ link.label }}
              </a>
            </template>
          </div>
        </Reveal>

        <Reveal :delay="120">
          <aside class="lg:sticky lg:top-28">
            <div class="rounded-2xl border border-ink/10 bg-paper-warm p-7 shadow-[0_1px_2px_rgba(34,48,58,0.04)] sm:p-8">
              <div class="flex items-center gap-3">
                <p class="text-xs font-semibold uppercase tracking-[0.28em] text-ink-faint">Field Notes</p>
                <TrailFlags class="h-3.5 w-14" color="#8B897F" />
              </div>
              <dl class="mt-6 border-t border-ink/15">
                <div
                  v-for="fact in fieldNotes"
                  :key="fact.label"
                  class="flex items-baseline justify-between gap-6 border-b border-ink/10 py-3.5"
                >
                  <dt class="shrink-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                    {{ fact.label }}
                  </dt>
                  <dd class="text-right font-display text-base font-bold text-ink">{{ fact.value }}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>

    <!-- ——— The expedition log — problem, route taken, what was planted ———
         Only rendered where real narrative exists in shared/data/projects.ts;
         nothing here is generated from the shape of the data. -->
    <section v-if="project.caseStudy" class="bg-paper-warm pb-16 sm:pb-24">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-12">
        <Reveal class="text-center">
          <p class="chapter justify-center">
            The Expedition Log
            <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
              · अभियान
            </span>
          </p>
          <h2 class="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
            How this one was climbed
          </h2>
        </Reveal>

        <div class="mx-auto mt-12 max-w-3xl space-y-12">
          <Reveal v-for="(act, i) in acts" :key="act.n" as="article" :delay="i * 80">
            <div class="flex items-baseline gap-4">
              <span aria-hidden="true" class="font-display text-lg font-bold text-ink-faint">
                {{ act.n }}
              </span>
              <h3 class="font-display text-2xl font-black text-ink sm:text-[1.75rem]">
                {{ act.h }}
                <span class="ml-3 font-devanagari text-base font-medium text-ink-faint" lang="ne">
                  {{ act.ne }}
                </span>
              </h3>
            </div>
            <div class="mt-4 space-y-4 sm:pl-10">
              <p v-for="(para, j) in act.body" :key="j" class="text-lg leading-[1.8] text-ink-soft">
                {{ para }}
              </p>
            </div>
          </Reveal>
        </div>

        <!-- What we built, itemised -->
        <div class="mt-16">
          <Reveal class="text-center">
            <h3 class="text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint">
              Worth naming
            </h3>
          </Reveal>
          <div class="mx-auto mt-8 grid max-w-5xl gap-5 sm:grid-cols-2">
            <Reveal v-for="(item, i) in project.caseStudy.highlights" :key="item.title" :delay="i * 60" as="article" class="card-note rounded-2xl p-6">
              <h4 class="font-display text-lg font-bold text-ink">{{ item.title }}</h4>
              <p class="mt-2 leading-relaxed text-ink-soft">{{ item.text }}</p>
            </Reveal>
          </div>
        </div>

        <!-- The kit carried -->
        <Reveal class="mx-auto mt-14 max-w-3xl border-t border-ink/10 pt-8 text-center">
          <h3 class="text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint">
            Built with
          </h3>
          <ul class="mt-5 flex flex-wrap justify-center gap-2.5">
            <li
              v-for="tech in project.caseStudy.stack"
              :key="tech"
              class="rounded-full border border-ink/15 px-4 py-1.5 text-sm font-semibold text-ink-soft"
            >
              {{ tech }}
            </li>
          </ul>
        </Reveal>
      </div>
    </section>

    <!-- ——— Plates — the screens as printed editorial photographs ——— -->
    <section class="pb-16 sm:pb-24" :class="project.caseStudy ? 'bg-paper' : 'bg-paper-warm'">
      <ArtRidge
        :fill="project.caseStudy ? '#FBF9F5' : '#F4EEE3'"
        class="-mt-px h-14 -translate-y-full sm:h-20"
      />
      <!-- dhaka weave running edge to edge — fabric trim on the gallery -->
      <div
        aria-hidden="true"
        class="h-8 w-full sm:h-10"
        :style="{
          backgroundImage: 'url(/image-story/dhaka-band.webp)',
          backgroundRepeat: 'repeat-x',
          backgroundSize: 'auto 100%',
        }"
      />
      <div class="container-site pt-14">
        <Reveal class="flex items-end justify-between gap-6">
          <div>
            <p class="chapter">
              In Pictures
              <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                · तस्बिरहरू
              </span>
            </p>
            <h2 class="mt-4 font-display text-3xl font-black text-ink sm:text-4xl">From the field</h2>
          </div>
          <p class="font-display text-sm font-bold tracking-[0.2em] text-ink-faint">
            01 — {{ String(project.gallery.length).padStart(2, '0') }}
          </p>
        </Reveal>
      </div>
      <Reveal class="mt-10">
        <div class="flex snap-x items-start gap-7 overflow-x-auto px-5 pb-10 pt-4 sm:gap-10 sm:px-10 lg:px-16 [scrollbar-width:thin]">
          <figure
            v-for="(src, i) in project.gallery"
            :key="src"
            class="shrink-0 snap-center"
            :class="{ 'sm:mt-16': i % 2 === 1 }"
            :style="{ transform: `rotate(${i % 2 === 1 ? -0.8 : 0.8}deg)` }"
          >
            <div class="rounded-[1.1rem] border border-ink/10 bg-paper p-2.5 shadow-[0_22px_54px_-26px_rgba(34,48,58,0.5)] transition-transform duration-500 ease-out hover:-translate-y-2 motion-reduce:hover:translate-y-0">
              <NuxtImg
                :src="src"
                :alt="`${project.title} screenshot ${i + 1}`"
                width="1320"
                height="2868"
                loading="lazy"
                class="h-[360px] w-auto rounded-[0.7rem] sm:h-[480px]"
                sizes="400px"
              />
            </div>
            <figcaption class="mt-4 text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-ink-faint">
              Plate {{ String(i + 1).padStart(2, '0') }}
            </figcaption>
          </figure>
        </div>
      </Reveal>
    </section>

    <!-- ——— Cinema — the promo film ——— -->
    <section v-if="project.video" class="bg-himal-night py-16 sm:py-24">
      <div class="container-site">
        <Reveal>
          <p class="text-xs font-semibold uppercase tracking-[0.3em] text-paper/50">The Showreel</p>
          <h2 class="mt-3 font-display text-3xl font-black text-paper sm:text-4xl">Watch it move</h2>
        </Reveal>
        <Reveal :delay="120" class="mt-10 flex justify-center">
          <video
            controls
            preload="metadata"
            class="max-h-[75vh] w-auto rounded-2xl shadow-[0_40px_100px_rgba(0,0,0,0.5)] ring-1 ring-white/10"
          >
            <source :src="project.video" type="video/mp4">
            Your browser does not support the video tag.
          </video>
        </Reveal>
      </div>
    </section>

    <!-- ——— Next expedition — turning the page of the journal ——— -->
    <NuxtLink
      :to="`/work/${next.slug}`"
      class="group relative block overflow-hidden"
      :style="{ background: next.brand.bg }"
    >
      <span aria-hidden="true" class="pointer-events-none absolute inset-0" :style="{ background: wash(next.brand.fg) }" />
      <span aria-hidden="true" class="card-grain pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-[0.2em] right-0 select-none whitespace-nowrap font-display text-[14vw] font-black uppercase leading-none tracking-tight"
        :style="{ '-webkit-text-stroke': `1px ${next.brand.fg}`, color: 'transparent', opacity: 0.12 }"
      >
        {{ next.title }}
      </div>
      <div class="container-site relative flex items-center justify-between gap-8 py-20 sm:py-28">
        <div>
          <p
            class="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em]"
            :style="{ color: next.brand.fg, opacity: 0.7 }"
          >
            Next Expedition
            <span aria-hidden="true" class="h-px w-8" :style="{ background: `${next.brand.fg}66` }" />
            {{ nextNo }}
          </p>
          <TrailFlags class="mt-4 h-4 w-[68px]" :color="next.brand.fg" />
          <h2
            class="mt-5 font-display text-4xl font-black leading-[0.98] tracking-tight transition-transform duration-500 group-hover:translate-x-3 motion-reduce:group-hover:translate-x-0 sm:text-6xl lg:text-7xl"
            :style="{ color: next.brand.fg }"
          >
            {{ next.title }}
          </h2>
          <p class="mt-4 font-display text-lg italic sm:text-xl" :style="{ color: next.brand.fg, opacity: 0.75 }">
            {{ next.tagline }}
          </p>
        </div>
        <span
          aria-hidden="true"
          class="hidden shrink-0 font-display text-6xl font-black transition-transform duration-500 group-hover:translate-x-4 motion-reduce:group-hover:translate-x-0 sm:block lg:text-8xl"
          :style="{ color: next.brand.fg }"
        >
          →
        </span>
      </div>
    </NuxtLink>

    <!-- ——— The closing — crafted in Nepal, an invitation to begin ——— -->
    <section class="bg-paper-warm py-20 text-center sm:py-28">
      <div class="container-site">
        <Reveal>
          <FramedShot
            v-if="heroIcon"
            :src="project.frameShot ?? project.image"
            :icon="heroIcon"
            :alt="`${project.title} logo held inside a carved Newari window`"
            frame="window"
            class="mx-auto w-full max-w-[240px]"
          />
          <NuxtImg
            v-else
            src="/image-story/stupa-eyes.webp"
            alt="The painted eyes of Boudhanath stupa beneath prayer flags"
            width="1122"
            height="1402"
            sizes="280px"
            class="mx-auto h-auto w-full max-w-[280px]"
            :style="{
              '-webkit-mask-image': 'radial-gradient(ellipse 62% 60% at 50% 48%, black 45%, transparent 82%)',
              'mask-image': 'radial-gradient(ellipse 62% 60% at 50% 48%, black 45%, transparent 82%)',
            }"
          />
          <p class="mt-7 text-xs font-semibold uppercase tracking-[0.3em] text-ink-faint">
            Crafted with pride in Nepal
            <span class="font-devanagari ml-3 text-sm normal-case tracking-normal" lang="ne">
              नेपालमा निर्मित
            </span>
          </p>
          <h2 class="mx-auto mt-5 max-w-2xl font-display text-3xl font-black leading-[1.08] text-ink sm:text-[2.7rem]">
            Every great idea deserves
            <span class="block italic text-laligurans">a first step.</span>
          </h2>
          <p class="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
            Tell us where you want to go, and we&rsquo;ll help you find the route.
          </p>
          <NuxtLink to="/contact" class="btn-primary mt-8">
            Start the conversation
          </NuxtLink>
          <ArtPrayerFlagLine class="mx-auto mt-12 w-52" />
        </Reveal>
      </div>
    </section>
  </main>

  <Footer :closing="false" />
</template>
