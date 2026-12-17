<script setup lang="ts">
import { SITE, pageUrl } from '#shared/data/site';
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

// Field notes: the same facts as before, kept honest (nothing invented). The
// role is told in full under "What we did", so it is not repeated here.
const fieldNotes = [
  { label: 'Launch', value: project.date },
  { label: 'Type', value: project.caseStudy?.projectType },
  { label: 'Platform', value: project.tags.join(' · ') },
  { label: 'Field', value: project.appMeta?.category },
  { label: 'Studio', value: project.appMeta?.developer ?? 'The Brilliant Ideas' },
  { label: 'Language', value: project.appMeta?.language === 'EN' ? 'English' : project.appMeta?.language },
  { label: 'Weight', value: project.appMeta?.size },
  { label: 'Rating', value: project.appMeta?.ageRating },
].filter((f): f is { label: string; value: string } => Boolean(f.value));

const heroIcon = project.frameIcon ?? project.appMeta?.icon;

// The pictures, in the order the page tells them: three phone screens fan out on
// the stage (app projects; web projects put the site itself there), the next two
// stand side by side, web screens get browser windows, the rest hang as plates.
const isApp = project.frame === 'window';
const stageShots = isApp ? project.gallery.slice(0, 3) : [];
const afterStage = project.gallery.slice(stageShots.length);
const pairShots = afterStage.length >= 2 ? afterStage.slice(0, 2) : [];
const plateShots = afterStage.slice(pairShots.length);
// a web project's stage already shows project.image, so don't hang it twice
const webShots = (project.webShots ?? []).filter((src) => isApp || src !== project.image);
const films = project.films ?? [];
const tabletShots = project.tabletShots ?? [];
const keyArt = project.keyArt ?? [];

// Paper and warm paper alternate down the page; each Ridge is painted in the
// colour of the section it opens.
const PAPER = '#FBF9F5';
const WARM = '#F4EEE3';
const platesBg = webShots.length ? PAPER : WARM;
const lastBg = plateShots.length ? platesBg : webShots.length ? WARM : PAPER;
const storyBg = lastBg === PAPER ? WARM : PAPER;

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

const metaDescription = project.seoDescription ?? project.description;

const url = usePageSeo(`/work/${project.slug}`, {
  title: `${project.title}: ${project.tagline}`,
  description: metaDescription,
  ogTitle: `${project.title} | The Brilliant Ideas`,
  ogDescription: metaDescription,
  ogType: 'article',
  ogImage: { url: `${SITE.url}${project.image}`, alt: project.title },
});

useJsonLd(
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: pageUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Work', item: pageUrl('/work') },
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
    <!-- ——— Cover — the project's own brand world, its name set large ——— -->
    <section
      class="relative flex min-h-[min(86vh,860px)] items-center overflow-hidden"
      :style="{ background: bg }"
    >
      <span aria-hidden="true" class="pointer-events-none absolute inset-0" :style="{ background: wash(fg) }" />
      <span aria-hidden="true" class="card-grain pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-[0.18em] left-0 select-none whitespace-nowrap font-display text-[19vw] font-black uppercase leading-none tracking-tight"
        :style="{ '-webkit-text-stroke': `1px ${fg}`, color: 'transparent', opacity: 0.13 }"
      >
        {{ project.title }}
      </div>

      <div class="container-site relative flex w-full flex-col items-center pb-32 pt-32 text-center sm:pt-36">
        <Reveal class="flex flex-col items-center">
          <nav aria-label="Breadcrumb">
            <NuxtLink
              to="/work"
              class="text-sm font-semibold transition-opacity hover:opacity-100"
              :style="{ color: fg, opacity: 0.6 }"
            >
              ← The Expedition Log
            </NuxtLink>
          </nav>

          <p
            class="mt-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em]"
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
            loading="eager"
            preload
            sizes="112px"
            class="mt-9 h-20 w-20 object-contain sm:h-24 sm:w-24"
          />

          <h1
            class="mt-6 max-w-5xl font-display text-6xl font-black leading-[0.92] tracking-tight sm:text-8xl lg:text-[7.25rem]"
            :style="{ color: fg }"
          >
            {{ project.title }}
          </h1>
          <p class="mt-6 max-w-2xl font-display text-xl italic sm:text-2xl" :style="{ color: fg, opacity: 0.85 }">
            {{ project.tagline }}
          </p>

          <div class="mt-7 flex flex-wrap justify-center gap-2">
            <span
              v-for="tag in project.tags"
              :key="tag"
              class="rounded-full border px-3.5 py-1.5 text-xs font-semibold"
              :style="{ borderColor: `${fg}40`, color: fg, backgroundColor: `${fg}12` }"
            >
              {{ tag }}
            </span>
          </div>

          <div class="mt-9 flex flex-wrap items-center justify-center gap-3">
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
              In the making: coming soon
            </span>
          </div>
        </Reveal>
      </div>
    </section>

    <!-- ——— Overview, the stage, the pair, what we did, the films ——— -->
    <section class="bg-paper pb-20 sm:pb-28">
      <!-- overlaps 1px DOWN into the paper (not up) so the paper mountains fully
           cover the hero's wash-darkened bottom edge — otherwise it peeks as a line -->
      <ArtRidge fill="#FBF9F5" class="relative z-10 h-14 -translate-y-[calc(100%-1px)] sm:h-20" />

      <!-- Overview: the label on the left, the one-line story on the right -->
      <div class="container-site">
        <div class="grid gap-6 lg:grid-cols-[240px_1fr] lg:gap-16">
          <Reveal>
            <p class="chapter">
              Overview
              <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                · परिचय
              </span>
            </p>
          </Reveal>
          <Reveal :delay="100">
            <p class="font-display text-2xl font-bold leading-[1.3] text-ink sm:text-[2rem]">
              {{ project.description }}
            </p>
          </Reveal>
        </div>

        <!-- field notes as an editorial hairline row -->
        <Reveal :delay="140">
          <dl class="mt-12 grid grid-cols-2 border-t border-ink/15 sm:grid-cols-3 lg:grid-cols-6">
            <div
              v-for="fact in fieldNotes"
              :key="fact.label"
              class="border-b border-ink/10 py-4 pr-5"
            >
              <dt class="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                {{ fact.label }}
              </dt>
              <dd class="mt-1.5 font-display text-base font-bold leading-snug text-ink">{{ fact.value }}</dd>
            </div>
          </dl>
        </Reveal>
      </div>

      <!-- The stage: the work itself on its own brand ground -->
      <div class="container-site mt-14 sm:mt-20">
        <Reveal>
          <div
            class="relative overflow-hidden rounded-[2rem] px-6 pb-14 pt-12 sm:px-12 sm:pb-20 sm:pt-16"
            :style="{ background: bg }"
          >
            <span aria-hidden="true" class="pointer-events-none absolute inset-0" :style="{ background: wash(fg) }" />
            <span aria-hidden="true" class="card-grain pointer-events-none absolute inset-0" />

            <div v-if="isApp" class="relative mx-auto flex w-[86%] max-w-[640px] items-center justify-center sm:w-full">
              <div
                aria-hidden="true"
                class="pointer-events-none absolute -bottom-4 left-1/2 h-12 w-[68%] -translate-x-1/2 rounded-[50%] bg-black/30 blur-2xl"
              />
              <TiltCard :max="5" :scale="1.01" class="relative z-10 -mr-[9%] w-[36%] shrink-0 -rotate-[10deg] translate-y-8">
                <NuxtImg
                  :src="stageShots[0]"
                  :alt="`${project.title} screen 1`"
                  width="1320"
                  class="w-full rounded-[1.4rem] shadow-[0_24px_60px_rgba(0,0,0,0.4)] ring-1 ring-white/15"
                  sizes="240px"
                />
              </TiltCard>
              <TiltCard :max="5" :scale="1.02" class="relative z-20 w-[44%] shrink-0">
                <NuxtImg
                  :src="stageShots[1] ?? stageShots[0]"
                  :alt="`${project.title} screen 2`"
                  width="1320"
                  class="w-full rounded-[1.6rem] shadow-[0_40px_96px_rgba(0,0,0,0.52)] ring-1 ring-white/25"
                  sizes="300px"
                />
              </TiltCard>
              <TiltCard :max="5" :scale="1.01" class="relative z-10 -ml-[9%] w-[36%] shrink-0 rotate-[10deg] translate-y-8">
                <NuxtImg
                  :src="stageShots[2] ?? stageShots[0]"
                  :alt="`${project.title} screen 3`"
                  width="1320"
                  class="w-full rounded-[1.4rem] shadow-[0_24px_60px_rgba(0,0,0,0.4)] ring-1 ring-white/15"
                  sizes="240px"
                />
              </TiltCard>
            </div>

            <div v-else class="relative mx-auto w-full max-w-[880px]">
              <div
                aria-hidden="true"
                class="pointer-events-none absolute -bottom-5 left-1/2 h-12 w-[82%] -translate-x-1/2 rounded-[50%] bg-black/25 blur-2xl"
              />
              <TiltCard :max="4" :scale="1.01" class="relative">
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
                      class="absolute inset-0 h-full w-full object-cover object-top"
                      sizes="xs:90vw lg:880px"
                    />
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>
        </Reveal>

        <!-- The pair: two screens standing side by side -->
        <div v-if="pairShots.length" class="mt-4 grid gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5">
          <Reveal v-for="(src, i) in pairShots" :key="src" :delay="i * 90">
            <div
              class="relative aspect-[4/5] overflow-hidden rounded-[1.75rem]"
              :style="{ background: i === 0 ? '#EBE2D2' : bg }"
            >
              <span
                v-if="i === 1"
                aria-hidden="true"
                class="pointer-events-none absolute inset-0"
                :style="{ background: wash(fg) }"
              />
              <NuxtImg
                :src="src"
                :alt="`${project.title} screen ${stageShots.length + i + 1}`"
                width="1320"
                loading="lazy"
                sizes="xs:70vw sm:320px"
                class="absolute inset-0 m-auto h-[84%] w-auto rounded-[1.3rem] shadow-[0_30px_70px_-24px_rgba(9,14,20,0.55)] transition-transform duration-500 ease-out hover:-translate-y-1.5 motion-reduce:hover:translate-y-0"
              />
            </div>
          </Reveal>
        </div>

        <!-- Key art: the finished brand artwork, shown wide -->
        <Reveal v-for="art in keyArt" :key="art.src" class="mt-4 sm:mt-5">
          <NuxtImg
            :src="art.src"
            :alt="art.alt"
            loading="lazy"
            sizes="xs:94vw lg:1104px"
            class="h-auto w-full rounded-[1.75rem] border border-ink/10"
          />
        </Reveal>
      </div>

      <!-- What we did: the role in a sentence, then the pieces worth naming -->
      <div v-if="project.caseStudy" class="container-site mt-20 sm:mt-28">
        <div class="grid gap-6 lg:grid-cols-[240px_1fr] lg:gap-16">
          <Reveal>
            <p class="chapter">
              What we did
              <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                · हाम्रो काम
              </span>
            </p>
          </Reveal>
          <Reveal :delay="100">
            <p class="font-display text-2xl font-bold leading-[1.3] text-ink sm:text-[2rem]">
              {{ project.caseStudy.role }}
            </p>
            <dl class="mt-10 grid gap-x-12 border-t border-ink/15 sm:grid-cols-2">
              <div
                v-for="item in project.caseStudy.highlights"
                :key="item.title"
                class="border-b border-ink/10 py-5"
              >
                <dt class="font-display text-lg font-bold text-ink">{{ item.title }}</dt>
                <dd class="mt-1.5 leading-relaxed text-ink-soft">{{ item.text }}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>

      <!-- The films: landscape on a wide screen, portrait on its brand ground -->
      <div v-if="films.length" class="container-site mt-20 space-y-14 sm:mt-28 sm:space-y-20">
        <Reveal>
          <p class="chapter">
            In motion
            <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
              · चलचित्र
            </span>
          </p>
        </Reveal>
        <Reveal v-for="(film, i) in films" :key="film.src" as="figure">
          <FilmSting
            v-if="film.kind === 'sting'"
            :src="film.src"
            :poster="film.poster"
            :title="`${project.title}: ${film.title}`"
            :ground="film.ground ?? PAPER"
          />
          <video
            v-else-if="film.orientation === 'landscape'"
            controls
            playsinline
            preload="none"
            :poster="film.poster"
            class="aspect-video w-full rounded-[1.75rem] bg-himal-night object-cover shadow-[0_40px_100px_-40px_rgba(9,14,20,0.6)]"
          >
            <source :src="film.src" type="video/mp4">
          </video>
          <div
            v-else
            class="relative overflow-hidden rounded-[2rem] px-6 py-12 sm:py-16"
            :style="{ background: bg }"
          >
            <span aria-hidden="true" class="pointer-events-none absolute inset-0" :style="{ background: wash(fg) }" />
            <span aria-hidden="true" class="card-grain pointer-events-none absolute inset-0" />
            <video
              controls
              playsinline
              preload="none"
              :poster="film.poster"
              class="relative mx-auto block aspect-[9/16] h-[min(72vh,680px)] max-w-full rounded-[1.4rem] bg-himal-night object-cover shadow-[0_40px_100px_rgba(0,0,0,0.5)] ring-1 ring-white/15"
            >
              <source :src="film.src" type="video/mp4">
            </video>
          </div>
          <figcaption class="mt-4 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-ink-faint">
            Film {{ String(i + 1).padStart(2, '0') }}
            <span aria-hidden="true" class="h-px w-8 bg-ink/20" />
            <span class="normal-case tracking-normal text-sm font-medium text-ink-soft">{{ film.title }}</span>
          </figcaption>
        </Reveal>
      </div>

      <!-- On the iPad: tablet screens in a dark tablet frame -->
      <div v-if="tabletShots.length" class="container-site mt-20 sm:mt-28">
        <Reveal>
          <p class="chapter">
            On the iPad
            <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
              · ठूलो पर्दा
            </span>
          </p>
        </Reveal>
        <div class="mt-10 grid gap-5 sm:grid-cols-3 sm:gap-6">
          <Reveal
            v-for="(src, i) in tabletShots"
            :key="src"
            :delay="i * 90"
            :class="{ 'sm:mt-12': i % 2 === 1 }"
          >
            <div class="rounded-[1.6rem] bg-himal-night p-2.5 shadow-[0_30px_70px_-30px_rgba(9,14,20,0.6)] transition-transform duration-500 ease-out hover:-translate-y-1.5 motion-reduce:hover:translate-y-0">
              <NuxtImg
                :src="src"
                :alt="`${project.title} on the iPad, screen ${i + 1}`"
                width="1400"
                loading="lazy"
                sizes="xs:90vw sm:340px"
                class="h-auto w-full rounded-[1.1rem]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    <!-- ——— On the web — landscape screens in browser windows ——— -->
    <section v-if="webShots.length" class="bg-paper-warm pb-20 sm:pb-28">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-14">
        <Reveal>
          <p class="chapter">
            On the web
            <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
              · वेबमा
            </span>
          </p>
        </Reveal>
        <div class="mt-10 grid gap-5 sm:grid-cols-2 sm:gap-6">
          <Reveal
            v-for="(src, i) in webShots"
            :key="src"
            :delay="(i % 2) * 90"
            :class="{ 'sm:col-span-2': i === 0 || (i === webShots.length - 1 && webShots.length % 2 === 0) }"
          >
            <div class="rounded-2xl border border-ink/10 bg-paper p-2 shadow-[0_26px_60px_-32px_rgba(34,48,58,0.5)]">
              <div class="flex items-center gap-1.5 px-3 py-2.5">
                <span class="h-2.5 w-2.5 rounded-full bg-ink/20" />
                <span class="h-2.5 w-2.5 rounded-full bg-ink/15" />
                <span class="h-2.5 w-2.5 rounded-full bg-ink/10" />
              </div>
              <NuxtImg
                :src="src"
                :alt="`${project.title} on the web, screen ${i + 1}`"
                loading="lazy"
                :sizes="i === 0 ? 'xs:94vw lg:1100px' : 'xs:94vw sm:50vw lg:540px'"
                class="h-auto w-full rounded-xl"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    <!-- ——— Plates — the remaining screens, hung as a contact sheet ——— -->
    <section v-if="plateShots.length" class="pb-20 sm:pb-28" :style="{ background: platesBg }">
      <ArtRidge :fill="platesBg" class="-mt-px h-14 -translate-y-full sm:h-20" />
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
            {{ String(plateShots.length).padStart(2, '0') }} plates
          </p>
        </Reveal>
        <div class="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          <Reveal
            v-for="(src, i) in plateShots"
            :key="src"
            as="figure"
            :delay="(i % 4) * 70"
            :class="{ 'lg:mt-14': i % 2 === 1 }"
          >
            <div class="rounded-[1.1rem] border border-ink/10 bg-paper p-2 shadow-[0_22px_54px_-26px_rgba(34,48,58,0.5)] transition-transform duration-500 ease-out hover:-translate-y-2 motion-reduce:hover:translate-y-0">
              <NuxtImg
                :src="src"
                :alt="`${project.title} screenshot ${stageShots.length + pairShots.length + i + 1}`"
                width="1320"
                loading="lazy"
                sizes="xs:46vw lg:280px"
                class="h-auto w-full rounded-[0.7rem]"
              />
            </div>
            <figcaption class="mt-3 text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-ink-faint">
              Plate {{ String(i + 1).padStart(2, '0') }}
            </figcaption>
          </Reveal>
        </div>
      </div>
    </section>

    <!-- ——— The story — the long description, then problem, route taken, and
         what shipped where a written case study exists in shared/data/projects.ts.
         Kept in full below the pictures: it is what search engines read. -->
    <section class="pb-20 sm:pb-28" :style="{ background: storyBg }">
      <ArtRidge :fill="storyBg" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-14">
        <div class="mx-auto max-w-3xl">
          <Reveal>
            <p class="chapter">
              The Story
              <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                · कथा
              </span>
            </p>
            <h2 class="mt-4 font-display text-3xl font-black text-ink sm:text-4xl">
              How this one was climbed
            </h2>
            <p class="mt-8 text-lg leading-[1.85] text-ink-soft first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-6xl first-letter:font-black first-letter:leading-[0.72] first-letter:text-laligurans">
              {{ project.longDescription }}
            </p>
          </Reveal>

          <div v-if="acts.length" class="mt-14 space-y-12">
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

          <!-- The kit carried -->
          <Reveal v-if="project.caseStudy" class="mt-14 border-t border-ink/10 pt-8 text-center">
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

          <div v-if="links.length > 0" class="mt-10 flex flex-wrap justify-center gap-3">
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
        </div>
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
