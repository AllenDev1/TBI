<script setup lang="ts">
import { SITE, pageUrl } from '#shared/data/site';
import { POSTS_BY_DATE } from '#shared/data/blog';

const DESCRIPTION = 'Practical, long-form writing on web development, SEO, pricing, and e-commerce in Nepal.';

const url = usePageSeo('/blog', {
  title: 'Journal: Notes on Web, SEO & Building in Nepal',
  description:
    'Practical writing on web development, SEO, pricing, and e-commerce in Nepal, from the team at The Brilliant Ideas. Long-form guides rather than short posts.',
  ogTitle: 'Journal | The Brilliant Ideas',
  ogDescription: DESCRIPTION,
  ogType: 'website',
});

useJsonLd(
  {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${url}#blog`,
    url,
    name: `${SITE.name} Journal`,
    description: DESCRIPTION,
    publisher: { '@id': `${SITE.url}/#organization` },
    blogPost: POSTS_BY_DATE.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.seoTitle,
      description: post.excerpt,
      url: pageUrl(`/blog/${post.slug}`),
      datePublished: post.published,
      dateModified: post.updated,
      author: { '@id': `${SITE.url}/#organization` },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: pageUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Journal', item: url },
    ],
  },
);

const [lead, ...rest] = POSTS_BY_DATE;
</script>

<template>
  <Navbar />

  <main class="pt-28 sm:pt-32">
    <!-- ═══ Header ═══ -->
    <section class="container-site pb-16 sm:pb-20">
      <div class="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <div class="text-center lg:text-left">
          <Reveal>
            <p class="chapter justify-center lg:justify-start">
              The Field Journal
              <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                · कथा
              </span>
            </p>
            <h1 class="mx-auto mt-4 max-w-3xl font-display text-4xl font-black leading-[1.05] text-ink sm:text-6xl lg:mx-0">
              What we learned
              <span class="block italic text-laligurans">on the way up.</span>
            </h1>
            <p class="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft lg:mx-0">
              Notes from the trail: what a website actually costs in Nepal, how search really
              works here, and the things we wish someone had told us earlier. Long guides
              rather than short posts, and no advice we would not follow ourselves.
            </p>
          </Reveal>
        </div>
        <Reveal :delay="150" class="flex justify-center lg:justify-end">
          <NuxtImg
            src="/image-story/begin-story.webp"
            alt="A watercolour of an open handmade journal resting on a stone beside a trail, a lantern and prayer flags behind it"
            width="1090"
            height="832"
            preload
            loading="eager"
            sizes="xs:80vw sm:420px"
            class="h-auto w-full max-w-[420px]"
          />
        </Reveal>
      </div>
    </section>

    <!-- ═══ The lead piece — one story given room, as on the work page ═══ -->
    <section v-if="lead" class="bg-paper-warm pb-16 sm:pb-20">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-12">
        <Reveal as="article">
          <TiltCard :max="2" :scale="1.004">
            <NuxtLink
              :to="`/blog/${lead.slug}`"
              class="card-note group grid gap-8 overflow-hidden rounded-3xl p-6 sm:p-9 lg:grid-cols-[1fr_0.8fr] lg:items-center"
            >
              <div>
                <p class="chapter">
                  Latest
                  <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                    · {{ lead.ne }}
                  </span>
                </p>
                <h2 class="mt-4 font-display text-3xl font-black leading-[1.08] text-ink sm:text-4xl">
                  {{ lead.h1 }}
                  <span class="italic text-laligurans">{{ lead.h1Accent }}</span>
                </h2>
                <p class="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
                  {{ lead.excerpt }}
                </p>
                <div class="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-faint">
                  <span class="font-semibold text-ink-soft">{{ lead.category }}</span>
                  <span aria-hidden="true">·</span>
                  <time :datetime="lead.published">{{ formatDate(lead.published) }}</time>
                  <span aria-hidden="true">·</span>
                  <span>{{ lead.readTime }}</span>
                </div>
                <span class="mt-6 inline-flex items-center gap-1.5 font-semibold text-laligurans">
                  <span class="relative">
                    Read the guide
                    <span
                      aria-hidden="true"
                      class="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                    />
                  </span>
                  <span aria-hidden="true">→</span>
                </span>
              </div>
              <div class="flex justify-center lg:justify-end">
                <div class="relative aspect-[4/5] w-full max-w-[260px] sm:max-w-[300px]">
                  <NuxtImg
                    :src="lead.image"
                    :alt="lead.imageAlt"
                    sizes="xs:60vw sm:300px"
                    class="absolute inset-0 h-full w-full object-contain object-center"
                  />
                </div>
              </div>
            </NuxtLink>
          </TiltCard>
        </Reveal>
      </div>
    </section>

    <!-- ═══ The rest of the journal ═══ -->
    <section v-if="rest.length > 0" class="bg-paper pb-20 sm:pb-24">
      <ArtRidge fill="#FBF9F5" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-12">
        <Reveal class="text-center">
          <p class="chapter justify-center">More From The Trail</p>
          <h2 class="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
            Everything else we&rsquo;ve written down
          </h2>
        </Reveal>
        <div class="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-3">
          <Reveal v-for="(post, i) in rest" :key="post.slug" :delay="i * 100" as="article">
            <TiltCard :max="3" :scale="1.005" class="h-full">
              <NuxtLink
                :to="`/blog/${post.slug}`"
                class="card-note group flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7"
              >
                <div class="relative mx-auto aspect-[4/5] w-full max-w-[190px]">
                  <NuxtImg
                    :src="post.image"
                    :alt="post.imageAlt"
                    sizes="xs:50vw md:190px"
                    class="absolute inset-0 h-full w-full object-contain object-center"
                  />
                </div>
                <p class="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-laligurans">
                  {{ post.category }}
                </p>
                <h3 class="mt-3 font-display text-xl font-bold leading-snug text-ink">
                  {{ post.h1 }}
                  <span class="italic text-ink-soft">{{ post.h1Accent }}</span>
                </h3>
                <p class="mt-3 flex-1 leading-relaxed text-ink-soft">{{ post.excerpt }}</p>
                <div class="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-faint">
                  <time :datetime="post.published">{{ formatDate(post.published) }}</time>
                  <span aria-hidden="true">·</span>
                  <span>{{ post.readTime }}</span>
                </div>
                <span class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-laligurans">
                  <span class="relative">
                    Read it
                    <span
                      aria-hidden="true"
                      class="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                    />
                  </span>
                  <span aria-hidden="true">→</span>
                </span>
              </NuxtLink>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>

    <!-- ═══ CTA ═══ -->
    <section class="bg-paper-warm pb-20 text-center">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-14">
        <Reveal>
          <ArtPrayerFlagLine class="mx-auto w-56" />
          <h2 class="mx-auto mt-6 max-w-2xl font-display text-3xl font-black leading-[1.1] text-ink sm:text-4xl">
            Reading is the easy part.
            <span class="block italic text-laligurans">Let&rsquo;s build the thing.</span>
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
