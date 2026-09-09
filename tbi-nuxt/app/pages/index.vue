<script setup lang="ts">
import { SITE } from '#shared/data/site';
import { PROJECTS } from '#shared/data/projects';
import { TESTIMONIALS } from '#shared/data/testimonials';

usePageSeo('/');

const CRAFTS = ['Web', 'Apps', 'Brand', 'UX', 'Growth', 'Software'];

// Nepal told in three acts — plains, heritage, heights — a scroll from the Terai to the roof of the world.
const NEPAL_SCENES = [
  {
    img: 'village-well', w: 1024, h: 1536, tag: 'तराई', region: 'The Terai',
    head: 'Where our roots run deep',
    copy: 'We were born in Biratnagar, on the warm plains of the Terai — a land of patient hands and certain seasons. Nothing here is hurried, and nothing worth building ever is.',
    alt: 'A watercolour of a village hand-pump and clay water pot on the Terai plains',
  },
  {
    img: 'sal-forest-path', w: 1024, h: 1536, tag: 'वन', region: 'The Forests',
    head: 'Where the trail slows you down',
    copy: 'Beyond the fields, the sal forests run deep and green. A good path asks for patience and rewards it — the same quiet bargain we make with every project.',
    alt: 'A watercolour of a sunlit path through a Terai sal forest',
  },
  {
    img: 'janaki-mandir', w: 1024, h: 1536, tag: 'सम्पदा', region: 'The Heritage',
    head: 'Where craft became devotion',
    copy: 'In our temple towns, every window is carved by hand and every wall tells a story. We grew up believing ordinary things deserve extraordinary care.',
    alt: 'A watercolour of the ornate Janaki Mandir temple in Janakpur',
  },
  {
    img: 'red-panda', w: 1536, h: 1024, tag: 'हिमाल', region: 'The Heights',
    head: 'Where the land touches the sky',
    copy: 'From the red-panda forests of the east to the highest points on earth, Nepal never stops reaching upward. That restlessness — to climb a little higher — is in everything we make.',
    alt: 'A watercolour of a red panda asleep on a rhododendron branch',
  },
];

const [flagship, ...others] = PROJECTS;
const featured = others.slice(0, 4);

const SERVICE_LINKS = [
  { to: '/services/web-design-development', label: 'web design & development' },
  { to: '/services/mobile-apps', label: 'mobile app development' },
  { to: '/services/branding-identity', label: 'branding' },
  { to: '/services/ui-ux-design', label: 'UI/UX design' },
  { to: '/services/digital-marketing', label: 'SEO & digital marketing' },
];
</script>

<template>
  <Navbar />

  <main class="overflow-hidden bg-paper">
    <!-- crawlable summary — the visuals carry the page -->
    <p class="sr-only">{{ SITE.description }}</p>

    <!-- ═══════ HERO — the branch descends from the top, over the words ═══════ -->
    <!-- the illustration is anchored to the TOP of the screen, so its top flowers
         are always visible (never cropped); it's large, a little left of centre,
         and hangs down over the words that sit in the lower half. -->
    <section class="relative h-[100svh] overflow-hidden">
      <div class="pointer-events-none absolute left-1/2 top-0 z-0 -translate-x-[85%] sm:-translate-x-[115%] lg:-translate-x-[143%]">
        <ParallaxLayer :speed="0.05" class="flex justify-center">
          <div class="origin-top animate-pendulum motion-reduce:animate-none">
            <!-- the classes cap the RENDERED height (52vh/62vh/70vh, w-auto), so
                 the true width is ~250-455px, not 96vw; oversized sizes was
                 tripling the LCP download on mobile -->
            <NuxtImg
              src="/image-story/hero-lantern.webp"
              alt="An ink-wash laligurans branch in full bloom with a carved wooden pagoda lantern hanging from it"
              width="850"
              height="1500"
              :preload="{ fetchPriority: 'high' }"
              loading="eager"
              fetchpriority="high"
              quality="60"
              sizes="240px sm:370px lg:460px"
              class="h-[min(52vh,440px)] w-auto sm:h-[min(62vh,640px)] lg:h-[min(70vh,800px)]"
            />
          </div>
        </ParallaxLayer>
      </div>

      <div class="container-site relative z-10 flex h-full flex-col justify-end pb-[12vh] sm:pb-[15vh] lg:justify-center lg:pb-0">
        <div class="mx-auto w-full max-w-3xl text-center lg:translate-x-20 xl:translate-x-28">
          <div class="hero-rise">
            <p class="font-devanagari text-base font-medium text-laligurans sm:text-lg" lang="ne">
              नमस्ते
            </p>
            <p class="mt-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-ink-faint sm:text-xs sm:tracking-[0.3em]">
              The Brilliant Ideas · Digital Agency · Nepal
            </p>
          </div>
          <div class="hero-rise" style="animation-delay: 120ms">
            <h1 class="mt-3 font-display text-4xl font-black leading-[1.03] text-ink sm:text-6xl lg:text-7xl xl:text-8xl">
              Brilliant ideas,
              <span class="italic text-laligurans">quietly crafted.</span>
            </h1>
          </div>
          <div class="hero-rise" style="animation-delay: 240ms">
            <p class="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-ink-soft sm:text-xl">
              Websites, apps, and brands, built with Himalayan patience and care.
            </p>
          </div>
          <div class="hero-rise" style="animation-delay: 360ms">
            <div class="mt-6 flex flex-wrap justify-center gap-3 sm:gap-4">
              <NuxtLink to="/contact" class="btn-primary">
                Start a project
              </NuxtLink>
              <NuxtLink to="/work" class="btn-outline">
                See our work
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══════ THE JOURNEY — the silk road ═══════ -->
    <section class="relative mx-auto max-w-[1728px] overflow-hidden py-24 sm:py-32 lg:py-0">
      <div class="container-site grid items-center gap-10 lg:min-h-[82vh] lg:grid-cols-2 lg:gap-6">
        <Reveal class="pointer-events-none flex justify-center lg:absolute lg:inset-y-0 lg:left-0 lg:z-0 lg:items-center lg:justify-start">
          <ParallaxLayer :speed="0.03">
            <NuxtImg
              src="/image-story/mountain-path.webp"
              alt="A watercolor of a stone Himalayan footpath winding past a small stupa and prayer flags toward a misty snow peak"
              width="1122"
              height="1402"
              sizes="xs:70vw lg:840px"
              class="h-auto w-[86vw] max-w-[430px] sm:h-[80vh] sm:max-h-[780px] sm:w-auto sm:max-w-none lg:h-[98vh] lg:max-h-[1040px]"
            />
          </ParallaxLayer>
        </Reveal>

        <div class="relative z-10 text-center lg:col-start-2 lg:pr-8 lg:text-left">
          <Reveal>
            <h2 class="font-display text-4xl font-black leading-[1.06] text-ink sm:text-5xl xl:text-6xl">
              Every project
              <span class="block">is a journey.</span>
            </h2>
          </Reveal>
          <Reveal :delay="150">
            <ul class="mt-9 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink-soft sm:flex-nowrap sm:gap-x-3 sm:whitespace-nowrap sm:text-sm sm:tracking-[0.16em] lg:justify-start">
              <li v-for="(craft, i) in CRAFTS" :key="craft" class="flex items-center gap-2.5 sm:gap-3">
                <span v-if="i > 0" class="text-laligurans">·</span>
                {{ craft }}
              </li>
            </ul>
          </Reveal>
          <Reveal :delay="300">
            <NuxtLink
              to="/services"
              class="mt-9 inline-flex items-center gap-2 border-b border-ink/25 pb-1 font-semibold text-ink transition-colors hover:border-laligurans hover:text-laligurans"
            >
              What we do
              <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </NuxtLink>
          </Reveal>
        </div>
      </div>
    </section>

    <!-- ═══════ THE CRAFT — the temple roof ═══════ -->
    <section class="relative mx-auto max-w-[1728px] overflow-hidden py-24 sm:py-32 lg:py-0">
      <div class="container-site grid items-center gap-10 lg:min-h-[82vh] lg:grid-cols-2 lg:gap-6">
        <div class="relative z-10 text-center lg:col-start-1 lg:pr-8 lg:text-left">
          <Reveal>
            <h2 class="font-display text-4xl font-black leading-[1.06] text-ink sm:text-5xl xl:text-6xl">
              Crafted
              <span class="block italic text-laligurans">with devotion.</span>
            </h2>
          </Reveal>
          <Reveal :delay="150">
            <p class="mx-auto mt-7 max-w-sm text-lg leading-relaxed text-ink-soft lg:mx-0">
              Down to the smallest bell.
            </p>
          </Reveal>
        </div>
        <Reveal :delay="100" class="pointer-events-none flex justify-center lg:absolute lg:inset-y-0 lg:right-0 lg:z-0 lg:items-center lg:justify-end">
          <ParallaxLayer :speed="0.03">
            <NuxtImg
              src="/image-story/prayer-wheel.webp"
              alt="A watercolor of a brass Nepali prayer wheel in a carved wooden shrine, strung with weathered prayer flags"
              width="1122"
              height="1402"
              sizes="xs:70vw lg:810px"
              class="h-auto w-[84vw] max-w-[420px] sm:h-[76vh] sm:max-h-[740px] sm:w-auto sm:max-w-none lg:h-[96vh] lg:max-h-[1010px]"
            />
          </ParallaxLayer>
        </Reveal>
      </div>
    </section>

    <!-- ═══════ WHAT WE DO — the plain-spoken paragraph ═══════ -->
    <!-- one honest, crawlable section that says in plain words what the
         storytelling above implies — and hands search engines the trail
         map to every service page -->
    <section class="py-16 sm:py-20">
      <div class="container-site">
        <Reveal class="mx-auto max-w-3xl text-center">
          <p class="chapter justify-center">
            What We Do
            <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
              · हाम्रो काम
            </span>
          </p>
          <h2 class="mt-4 font-display text-3xl font-black leading-[1.1] text-ink sm:text-4xl">
            A full-service digital agency in Nepal
          </h2>
          <p class="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
            From our studios in Biratnagar and Kathmandu, we handle the whole journey:
            <template v-for="(s, i) in SERVICE_LINKS" :key="s.to">
              <NuxtLink :to="s.to" class="font-semibold text-ink underline decoration-laligurans/40 underline-offset-4 transition-colors hover:text-laligurans">{{ s.label }}</NuxtLink>{{ i < SERVICE_LINKS.length - 1 ? ', ' : ', and ' }}
            </template>
            <NuxtLink to="/services/software-development" class="font-semibold text-ink underline decoration-laligurans/40 underline-offset-4 transition-colors hover:text-laligurans">custom software development</NuxtLink>.
            One team, one roof, from first sketch to summit.
          </p>
        </Reveal>
      </div>
    </section>

    <!-- ═══════ SELECTED WORK ═══════ -->
    <section class="py-20 sm:py-28">
      <div class="container-site">
        <Reveal class="flex items-end justify-between">
          <h2 class="font-display text-3xl font-black text-ink sm:text-5xl">Selected work</h2>
          <NuxtLink
            to="/work"
            class="hidden shrink-0 items-center gap-2 font-semibold text-sunrise-deep hover:underline sm:inline-flex"
          >
            All projects
            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </NuxtLink>
        </Reveal>

        <!-- flagship — the work we lead with -->
        <Reveal v-if="flagship" class="mt-12" as="article">
          <NuxtLink
            :to="`/work/${flagship.slug}`"
            class="group relative block overflow-hidden rounded-[2rem] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_36px_80px_-32px_rgba(34,48,58,0.4)] motion-reduce:hover:translate-y-0"
            :style="{ background: flagship.brand.bg, boxShadow: '0 18px 50px -30px rgba(34,48,58,0.35)' }"
          >
            <CardChrome
              :title="flagship.title"
              :fg="flagship.brand.fg"
              watermark-class="text-[6rem] sm:text-[10rem]"
            />
            <div class="relative grid items-center gap-10 p-7 sm:p-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
              <div>
                <p
                  class="text-xs font-semibold uppercase tracking-[0.28em]"
                  :style="{ color: flagship.brand.fg, opacity: 0.62 }"
                >
                  Expedition 01 · {{ flagship.date }}
                </p>
                <TrailFlags class="mt-3 h-4 w-[68px]" :color="flagship.brand.fg" />
                <NuxtImg
                  v-if="flagship.frameIcon"
                  :src="flagship.frameIcon"
                  alt=""
                  aria-hidden="true"
                  width="824"
                  height="824"
                  sizes="56px"
                  class="mt-6 h-12 w-12 object-contain sm:h-14 sm:w-14"
                />
                <h3
                  class="mt-5 font-display text-[2rem] font-black leading-[1.0] tracking-tight sm:text-[3.3rem]"
                  :style="{ color: flagship.brand.fg }"
                >
                  {{ flagship.title }}
                </h3>
                <p
                  class="mt-4 font-display text-lg italic sm:text-xl"
                  :style="{ color: flagship.brand.fg, opacity: 0.85 }"
                >
                  {{ flagship.tagline }}
                </p>
                <p class="mt-4 max-w-md leading-relaxed" :style="{ color: flagship.brand.fg, opacity: 0.75 }">
                  {{ flagship.description }}
                </p>
                <span
                  class="mt-7 inline-flex items-center gap-2 font-semibold"
                  :style="{ color: flagship.brand.fg }"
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
              <ProjectVisual :project="flagship" class="max-w-[460px]" />
            </div>
          </NuxtLink>
        </Reveal>

        <!-- the rest of the summits -->
        <div class="mt-8 grid gap-8 sm:grid-cols-2">
          <Reveal v-for="(project, i) in featured" :key="project.slug" :delay="(i % 2) * 120" as="article">
            <TiltCard :max="3" :scale="1.005" class="h-full">
              <NuxtLink
                :to="`/work/${project.slug}`"
                class="group relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-shadow duration-300 hover:shadow-[0_30px_66px_-30px_rgba(34,48,58,0.36)] sm:p-8"
                :style="{ background: project.brand.bg, boxShadow: '0 14px 40px -28px rgba(34,48,58,0.32)' }"
              >
                <CardChrome
                  :title="project.title"
                  :fg="project.brand.fg"
                  watermark-class="text-[4.5rem] sm:text-[6rem]"
                  frame-class="inset-2.5 rounded-[1.15rem]"
                />
                <div class="relative flex items-center justify-between gap-4">
                  <p
                    class="text-[0.7rem] font-semibold uppercase tracking-[0.24em]"
                    :style="{ color: project.brand.fg, opacity: 0.6 }"
                  >
                    Expedition {{ String(i + 2).padStart(2, '0') }}
                  </p>
                  <span class="text-sm font-semibold" :style="{ color: project.brand.fg, opacity: 0.5 }">
                    {{ project.year }}
                  </span>
                </div>
                <h3
                  class="relative mt-3 font-display text-[1.7rem] font-bold leading-[1.02] tracking-tight"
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
                  <ProjectVisual :project="project" class="max-w-[380px]" />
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

        <Reveal class="mt-10 text-center sm:hidden">
          <NuxtLink to="/work" class="btn-outline">
            All projects
          </NuxtLink>
        </Reveal>
      </div>
    </section>

    <!-- ═══════ WHAT CLIENTS SAY ═══════ -->
    <section class="py-20 sm:py-28">
      <div class="container-site">
        <div class="grid items-center gap-6 sm:grid-cols-[auto_1fr] sm:gap-10 lg:gap-16">
          <Reveal class="flex justify-center sm:justify-start">
            <NuxtImg
              src="/image-story/namaste.webp"
              alt=""
              aria-hidden="true"
              width="620"
              height="778"
              sizes="180px lg:220px"
              loading="lazy"
              class="h-44 w-auto sm:h-52 lg:h-60"
            />
          </Reveal>
          <Reveal :delay="120" class="text-center sm:text-left">
            <p class="chapter justify-center sm:justify-start">
              Voices from the Trail
              <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                · यात्राका स्वर
              </span>
            </p>
            <h2 class="mt-3 font-display text-3xl font-black text-ink sm:text-5xl">
              Kind words from fellow travelers
            </h2>
            <p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-soft sm:mx-0">
              Stories gathered along the way, from the people who walked this journey with us.
            </p>
          </Reveal>
        </div>

        <Reveal class="mt-12">
          <TestimonialCarousel :items="TESTIMONIALS" />
        </Reveal>
      </div>
    </section>

    <!-- ═══════ FROM EVERY CORNER OF NEPAL — plains to peaks ═══════ -->
    <section class="overflow-hidden py-20 sm:py-28">
      <div class="container-site">
        <Reveal class="mx-auto max-w-2xl text-center">
          <p class="chapter justify-center">
            Our Homeland
            <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
              · हाम्रो नेपाल
            </span>
          </p>
          <h2 class="mt-3 font-display text-4xl font-black text-ink sm:text-5xl">
            From the plains to the peaks
          </h2>
          <p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
            Nepal rises from steaming jungle to the roof of the world — and every altitude of it
            shapes how we work.
          </p>
        </Reveal>

        <div class="mt-12 space-y-14 sm:space-y-20">
          <Reveal
            v-for="(scene, i) in NEPAL_SCENES"
            :key="scene.img"
            as="article"
            class="grid items-center gap-8 sm:grid-cols-2 sm:gap-12"
          >
            <div class="flex justify-center" :class="i % 2 === 1 ? 'sm:order-2 sm:justify-start' : 'sm:justify-end'">
              <NuxtImg
                :src="`/image-story/${scene.img}.webp`"
                :alt="scene.alt"
                :width="scene.w"
                :height="scene.h"
                sizes="xs:80vw lg:44vw"
                loading="lazy"
                class="h-auto w-full max-w-[340px] object-contain sm:max-w-[420px] lg:max-w-[480px]"
              />
            </div>
            <div class="text-center sm:text-left" :class="{ 'sm:order-1 sm:text-right': i % 2 === 1 }">
              <p class="text-xs font-bold uppercase tracking-[0.2em] text-laligurans">
                {{ scene.region }}
                <span class="ml-1.5 font-devanagari text-sm normal-case tracking-normal text-ink-faint" lang="ne">
                  {{ scene.tag }}
                </span>
              </p>
              <h3 class="mt-2 font-display text-2xl font-bold text-ink sm:text-3xl">{{ scene.head }}</h3>
              <p class="mx-auto mt-4 max-w-md leading-relaxed text-ink-soft" :class="i % 2 === 1 ? 'sm:ml-auto sm:mr-0' : 'sm:mx-0'">
                {{ scene.copy }}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal class="container-site mt-14 text-center sm:mt-20">
        <p class="mx-auto max-w-xl font-display text-xl italic leading-snug text-ink-soft sm:text-2xl">
          Every corner of it, in everything we build.
        </p>
      </Reveal>
    </section>

    <!-- ═══════ BEGIN ═══════ -->
    <section class="pb-24 pt-8 sm:pb-28 sm:pt-12">
      <div class="container-site text-center">
        <Reveal class="mb-6 flex justify-center sm:mb-8">
          <NuxtImg
            src="/image-story/begin-story.webp"
            alt="A lone trekker beneath a line of prayer flags, watching the sun rise over the Himalaya"
            width="1090"
            height="832"
            sizes="xs:92vw md:768px"
            class="h-auto w-full max-w-3xl"
          />
        </Reveal>
        <Reveal>
          <h2 class="mx-auto max-w-3xl font-display text-4xl font-black leading-[1.06] text-ink sm:text-6xl">
            Let&rsquo;s begin
            <span class="block italic text-laligurans">your story.</span>
          </h2>
        </Reveal>
        <Reveal :delay="200">
          <div class="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <NuxtLink to="/contact" class="btn-primary">
              Start the conversation
            </NuxtLink>
            <a :href="`mailto:${SITE.email}`" class="font-semibold text-ink-soft transition-colors [overflow-wrap:anywhere] hover:text-laligurans">
              {{ SITE.email }}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  </main>

  <Footer :closing="false" sky="paper" />
</template>
