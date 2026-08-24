import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import TiltCard from '@/components/TiltCard';
import { Ridge, PrayerFlagLine } from '@/components/NepalArt';
import { SITE } from '@/lib/site';
import { POSTS_BY_DATE } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Journal: Notes on Web, SEO & Building in Nepal',
  description:
    'Practical writing on web development, SEO, pricing, and e-commerce in Nepal, from the team at The Brilliant Ideas. Long-form guides rather than short posts.',
  alternates: { canonical: `${SITE.url}/blog` },
  openGraph: {
    title: 'Journal | The Brilliant Ideas',
    description:
      'Practical, long-form writing on web development, SEO, pricing, and e-commerce in Nepal.',
    url: `${SITE.url}/blog`,
    type: 'website',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
    { '@type': 'ListItem', position: 2, name: 'Journal', item: `${SITE.url}/blog` },
  ],
};

const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  '@id': `${SITE.url}/blog#blog`,
  url: `${SITE.url}/blog`,
  name: `${SITE.name} Journal`,
  description:
    'Practical, long-form writing on web development, SEO, pricing, and e-commerce in Nepal.',
  publisher: { '@id': `${SITE.url}/#organization` },
  blogPost: POSTS_BY_DATE.map((post) => ({
    '@type': 'BlogPosting',
    headline: post.seoTitle,
    description: post.excerpt,
    url: `${SITE.url}/blog/${post.slug}`,
    datePublished: post.published,
    dateModified: post.updated,
    author: { '@id': `${SITE.url}/#organization` },
  })),
};

/** 6 Jan 2026 — short, unambiguous, and stable regardless of the reader's locale */
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function BlogPage() {
  const [lead, ...rest] = POSTS_BY_DATE;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />

      <main className="pt-28 sm:pt-32">
        {/* ═══ Header ═══ */}
        <section className="container-site pb-16 sm:pb-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div className="text-center lg:text-left">
              <Reveal>
                <p className="chapter justify-center lg:justify-start">
                  The Field Journal
                  <span className="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                    · कथा
                  </span>
                </p>
                <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-black leading-[1.05] text-ink sm:text-6xl lg:mx-0">
                  What we learned
                  <span className="block italic text-laligurans">on the way up.</span>
                </h1>
                <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft lg:mx-0">
                  Notes from the trail: what a website actually costs in Nepal, how search really
                  works here, and the things we wish someone had told us earlier. Long guides
                  rather than short posts, and no advice we would not follow ourselves.
                </p>
              </Reveal>
            </div>
            <Reveal delay={150} className="flex justify-center lg:justify-end">
              <Image
                src="/image-story/begin-story.webp"
                alt="A watercolour of an open handmade journal resting on a stone beside a trail, a lantern and prayer flags behind it"
                width={1024}
                height={1536}
                priority
                sizes="(min-width: 480px) 420px, 80vw"
                className="h-auto w-full max-w-[420px]"
              />
            </Reveal>
          </div>
        </section>

        {/* ═══ The lead piece — one story given room, as on the work page ═══ */}
        <section className="bg-paper-warm pb-16 sm:pb-20">
          <Ridge fill="#F4EEE3" className="-mt-px h-14 -translate-y-full sm:h-20" />
          <div className="container-site pt-12">
            <Reveal as="article">
              <TiltCard max={2} scale={1.004}>
                <Link
                  href={`/blog/${lead.slug}`}
                  className="card-note group grid gap-8 overflow-hidden rounded-3xl p-6 sm:p-9 lg:grid-cols-[1fr_0.8fr] lg:items-center"
                >
                  <div>
                    <p className="chapter">
                      Latest
                      <span className="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                        · {lead.ne}
                      </span>
                    </p>
                    <h2 className="mt-4 font-display text-3xl font-black leading-[1.08] text-ink sm:text-4xl">
                      {lead.h1}{' '}
                      <span className="italic text-laligurans">{lead.h1Accent}</span>
                    </h2>
                    <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
                      {lead.excerpt}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-faint">
                      <span className="font-semibold text-ink-soft">{lead.category}</span>
                      <span aria-hidden>·</span>
                      <time dateTime={lead.published}>{formatDate(lead.published)}</time>
                      <span aria-hidden>·</span>
                      <span>{lead.readTime}</span>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-laligurans">
                      <span className="relative">
                        Read the guide
                        <span
                          aria-hidden
                          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                        />
                      </span>
                      <span aria-hidden>→</span>
                    </span>
                  </div>
                  <div className="flex justify-center lg:justify-end">
                    <div className="relative aspect-[4/5] w-full max-w-[260px] sm:max-w-[300px]">
                      <Image
                        src={lead.image}
                        alt={lead.imageAlt}
                        fill
                        sizes="(max-width: 640px) 60vw, 300px"
                        className="object-contain object-center"
                      />
                    </div>
                  </div>
                </Link>
              </TiltCard>
            </Reveal>
          </div>
        </section>

        {/* ═══ The rest of the journal ═══ */}
        {rest.length > 0 && (
          <section className="bg-paper pb-20 sm:pb-24">
            <Ridge fill="#FBF9F5" className="-mt-px h-14 -translate-y-full sm:h-20" />
            <div className="container-site pt-12">
              <Reveal className="text-center">
                <p className="chapter justify-center">More From The Trail</p>
                <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
                  Everything else we&rsquo;ve written down
                </h2>
              </Reveal>
              <div className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-3">
                {rest.map((post, i) => (
                  <Reveal key={post.slug} delay={i * 100} as="article">
                    <TiltCard max={3} scale={1.005} className="h-full">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="card-note group flex h-full flex-col overflow-hidden rounded-3xl p-6 sm:p-7"
                      >
                        <div className="relative mx-auto aspect-[4/5] w-full max-w-[190px]">
                          <Image
                            src={post.image}
                            alt={post.imageAlt}
                            fill
                            sizes="(max-width: 768px) 50vw, 190px"
                            className="object-contain object-center"
                          />
                        </div>
                        <p className="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-laligurans">
                          {post.category}
                        </p>
                        <h3 className="mt-3 font-display text-xl font-bold leading-snug text-ink">
                          {post.h1}{' '}
                          <span className="italic text-ink-soft">{post.h1Accent}</span>
                        </h3>
                        <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{post.excerpt}</p>
                        <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-faint">
                          <time dateTime={post.published}>{formatDate(post.published)}</time>
                          <span aria-hidden>·</span>
                          <span>{post.readTime}</span>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-laligurans">
                          <span className="relative">
                            Read it
                            <span
                              aria-hidden
                              className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                            />
                          </span>
                          <span aria-hidden>→</span>
                        </span>
                      </Link>
                    </TiltCard>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══ CTA ═══ */}
        <section className="bg-paper-warm pb-20 text-center">
          <Ridge fill="#F4EEE3" className="-mt-px h-14 -translate-y-full sm:h-20" />
          <div className="container-site pt-14">
            <Reveal>
              <PrayerFlagLine className="mx-auto w-56" />
              <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl font-black leading-[1.1] text-ink sm:text-4xl">
                Reading is the easy part.
                <span className="block italic text-laligurans">Let&rsquo;s build the thing.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">
                Tell us where you want to go, and we&rsquo;ll map the route, free of charge.
              </p>
              <Link href="/contact" className="btn-primary mt-8">
                Talk to Us
              </Link>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer closing={false} />
    </>
  );
}
