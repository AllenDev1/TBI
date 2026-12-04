<script setup lang="ts">
import { SITE, pageUrl, SERVICES } from '#shared/data/site';
import { POSTS_BY_DATE, getPost } from '#shared/data/blog';

const route = useRoute();
const post = getPost(String(route.params.slug));
if (!post) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true });
}

const services = post.relatedServices
  .map((slug) => SERVICES.find((s) => s.slug === slug))
  .filter((s) => s !== undefined);

const more = POSTS_BY_DATE.filter((p) => p.slug !== post.slug).slice(0, 3);

// every closing is two sentences: a quiet observation, then the invitation —
// split so the invitation gets the site's italic accent treatment
const closingBreak = post.closing.indexOf('. ') + 1;
const closingLead = post.closing.slice(0, closingBreak);
const closingAccent = post.closing.slice(closingBreak + 1);

const url = usePageSeo(`/blog/${post.slug}`, {
  title: post.seoTitle,
  description: post.seoDescription,
  author: post.author,
  ogTitle: `${post.seoTitle} | ${SITE.name}`,
  ogDescription: post.seoDescription,
  ogType: 'article',
  articlePublishedTime: post.published,
  articleModifiedTime: post.updated,
  articleAuthor: [post.author],
  twitterCard: 'summary_large_image',
  twitterTitle: post.seoTitle,
  twitterDescription: post.seoDescription,
});
// per-post keywords override the site-wide list (same meta name, so unhead dedupes)
useHead({ meta: [{ name: 'keywords', content: post.keywords.join(', ') }] });

useJsonLd(
  {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.seoTitle,
    description: post.seoDescription,
    url,
    datePublished: post.published,
    dateModified: post.updated,
    image: `${SITE.url}${post.image}`,
    keywords: post.keywords.join(', '),
    articleSection: post.category,
    inLanguage: 'en',
    author: { '@id': `${SITE.url}/#organization` },
    publisher: { '@id': `${SITE.url}/#organization` },
    isPartOf: { '@id': `${SITE.url}/blog#blog` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: pageUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Journal', item: pageUrl('/blog') },
      { '@type': 'ListItem', position: 3, name: post.seoTitle, item: url },
    ],
  },
);
</script>

<template>
  <Navbar />

  <main class="pt-28 sm:pt-32">
    <!-- ═══ Header ═══ -->
    <section class="container-site pb-14 sm:pb-16">
      <div class="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div class="text-center lg:text-left">
          <Reveal>
            <nav aria-label="Breadcrumb" class="chapter justify-center lg:justify-start">
              <NuxtLink to="/blog" class="transition-colors hover:text-laligurans">
                Journal
              </NuxtLink>
              <span aria-hidden="true">·</span>
              <span class="normal-case tracking-normal">{{ post.category }}</span>
              <span class="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                · {{ post.ne }}
              </span>
            </nav>
            <h1 class="mx-auto mt-4 max-w-3xl font-display text-4xl font-black leading-[1.05] text-ink sm:text-5xl lg:mx-0 lg:text-6xl">
              {{ post.h1 }}
              <span class="block italic text-laligurans">{{ post.h1Accent }}</span>
            </h1>
            <p class="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft lg:mx-0">
              {{ post.intro[0] }}
            </p>
            <div class="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-ink-faint lg:justify-start">
              <span class="font-semibold text-ink-soft">{{ post.author }}</span>
              <span aria-hidden="true">·</span>
              <time :datetime="post.published">{{ formatDate(post.published, 'long') }}</time>
              <span aria-hidden="true">·</span>
              <span>{{ post.readTime }}</span>
            </div>
            <p v-if="post.updated !== post.published" class="mt-2 text-sm text-ink-faint">
              Last reviewed <time :datetime="post.updated">{{ formatDate(post.updated, 'long') }}</time>
            </p>
          </Reveal>
        </div>
        <Reveal :delay="150" class="flex justify-center lg:justify-end">
          <div class="relative aspect-[4/5] w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[420px]">
            <NuxtImg
              :src="post.image"
              :alt="post.imageAlt"
              preload
              loading="eager"
              class="absolute inset-0 h-full w-full object-contain object-center"
              sizes="xs:80vw sm:40vw lg:420px"
            />
          </div>
        </Reveal>
      </div>
    </section>

    <!-- ═══ The article — contents rail on the left, body on the right ═══ -->
    <section class="bg-paper-warm pb-16 sm:pb-20">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-12">
        <div class="grid gap-12 lg:grid-cols-[15rem_1fr] lg:gap-16">
          <!-- Contents — the trail map for the piece -->
          <Reveal as="nav" class="lg:sticky lg:top-28 lg:self-start">
            <h2 class="text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint">
              On this trail
            </h2>
            <ol class="mt-4 space-y-2.5 border-l border-ink/15 pl-4">
              <li v-for="(section, i) in post.sections" :key="section.id">
                <a
                  :href="`#${section.id}`"
                  class="flex gap-2.5 leading-snug text-ink-soft transition-colors hover:text-laligurans"
                >
                  <span aria-hidden="true" class="text-sm text-ink-faint">
                    {{ String(i + 1).padStart(2, '0') }}
                  </span>
                  <span>{{ section.h }}</span>
                </a>
              </li>
            </ol>
          </Reveal>

          <!-- Body -->
          <div class="min-w-0 max-w-2xl">
            <Reveal class="space-y-5 border-b border-ink/10 pb-10">
              <p v-for="(para, i) in post.intro.slice(1)" :key="i" class="text-lg leading-[1.75] text-ink-soft">
                {{ para }}
              </p>
            </Reveal>

            <Reveal v-for="(section, i) in post.sections" :key="section.id" as="section" class="scroll-mt-28 pt-12">
              <!-- the anchor sits on the section so the sticky navbar never covers the heading -->
              <h2
                :id="section.id"
                class="scroll-mt-28 font-display text-2xl font-black leading-tight text-ink sm:text-3xl"
              >
                <span aria-hidden="true" class="mr-3 text-lg font-bold text-ink-faint">
                  {{ String(i + 1).padStart(2, '0') }}
                </span>
                {{ section.h }}
              </h2>
              <div class="mt-5 space-y-5">
                <BlogBlock v-for="(block, j) in section.body" :key="j" :block="block" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>

    <!-- ═══ FAQs ═══ -->
    <section v-if="post.faqs.length > 0" class="bg-paper pb-16 sm:pb-20">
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
          <Reveal v-for="(faq, i) in post.faqs" :key="faq.q" :delay="i * 50">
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

    <!-- ═══ Where this leads — the commercial next step ═══ -->
    <section v-if="services.length > 0" class="bg-paper-warm pb-16 sm:pb-20">
      <ArtRidge fill="#F4EEE3" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-12">
        <Reveal class="text-center">
          <p class="chapter justify-center">If You&rsquo;d Rather Not Do It Alone</p>
          <h2 class="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
            This is the trail we guide
          </h2>
        </Reveal>
        <div class="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
          <Reveal v-for="(service, i) in services" :key="service.slug" :delay="i * 80" as="article">
            <NuxtLink
              :to="`/services/${service.slug}`"
              class="card-note group flex h-full gap-5 rounded-2xl p-6"
            >
              <div class="relative h-20 w-20 shrink-0">
                <NuxtImg
                  :src="service.image"
                  alt=""
                  aria-hidden="true"
                  sizes="80px"
                  class="absolute inset-0 h-full w-full object-contain object-center"
                />
              </div>
              <div>
                <h3 class="font-display text-lg font-bold text-ink">{{ service.title }}</h3>
                <p class="mt-1.5 leading-relaxed text-ink-soft">{{ service.short }}</p>
                <span class="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-laligurans">
                  <span class="relative">
                    Explore this trail
                    <span
                      aria-hidden="true"
                      class="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                    />
                  </span>
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </NuxtLink>
          </Reveal>
        </div>
      </div>
    </section>

    <!-- ═══ Keep reading ═══ -->
    <section v-if="more.length > 0" class="bg-paper pb-20 sm:pb-24">
      <ArtRidge fill="#FBF9F5" class="-mt-px h-14 -translate-y-full sm:h-20" />
      <div class="container-site pt-12">
        <Reveal class="text-center">
          <p class="chapter justify-center">Keep Reading</p>
          <h2 class="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
            Further along the trail
          </h2>
        </Reveal>
        <div class="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-3">
          <Reveal v-for="(other, i) in more" :key="other.slug" :delay="i * 100" as="article">
            <TiltCard :max="3" :scale="1.005" class="h-full">
              <NuxtLink
                :to="`/blog/${other.slug}`"
                class="card-note group flex h-full flex-col rounded-3xl p-6 sm:p-7"
              >
                <div class="relative mx-auto aspect-[4/5] w-full max-w-[150px]">
                  <NuxtImg
                    :src="other.image"
                    alt=""
                    aria-hidden="true"
                    sizes="xs:40vw md:150px"
                    class="absolute inset-0 h-full w-full object-contain object-center"
                  />
                </div>
                <p class="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-laligurans">
                  {{ other.category }}
                </p>
                <h3 class="mt-3 font-display text-lg font-bold leading-snug text-ink">
                  {{ other.h1 }} <span class="italic text-ink-soft">{{ other.h1Accent }}</span>
                </h3>
                <p class="mt-3 flex-1 leading-relaxed text-ink-soft">{{ other.excerpt }}</p>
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
