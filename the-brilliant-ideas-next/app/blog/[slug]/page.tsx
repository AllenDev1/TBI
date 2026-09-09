import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import TiltCard from '@/components/TiltCard';
import { Ridge, PrayerFlagLine } from '@/components/NepalArt';
import { SITE, SERVICES } from '@/lib/site';
import { POSTS, POSTS_BY_DATE, getPost, type Block } from '@/lib/blog';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.seoTitle,
    description: post.seoDescription,
    keywords: post.keywords,
    authors: [{ name: post.author, url: SITE.url }],
    alternates: { canonical: `${SITE.url}/blog/${post.slug}` },
    openGraph: {
      title: `${post.seoTitle} | ${SITE.name}`,
      description: post.seoDescription,
      url: `${SITE.url}/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: [post.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle,
      description: post.seoDescription,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

/* ------------------------------------------------------------------ */
/* Block renderers — the article body is typed content, not raw HTML,  */
/* so every shape is styled with the site's own tokens rather than a   */
/* second, competing set of prose styles.                              */
/* ------------------------------------------------------------------ */

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case 'p':
      return <p className="text-lg leading-[1.75] text-ink-soft">{block.text}</p>;

    case 'h3':
      return (
        <h3 className="pt-2 font-display text-xl font-bold text-ink sm:text-2xl">{block.text}</h3>
      );

    case 'list':
      return (
        <ul className="space-y-3">
          {block.items.map((item, i) => (
            <li key={i} className="relative pl-6 text-lg leading-[1.7] text-ink-soft">
              {/* a small cairn stone rather than a browser bullet */}
              <span
                aria-hidden
                className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-laligurans"
              />
              {item}
            </li>
          ))}
        </ul>
      );

    case 'steps':
      return (
        <ol className="space-y-4">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-4">
              <span
                aria-hidden
                className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-laligurans-faint font-display text-sm font-bold text-madder-deep"
              >
                {i + 1}
              </span>
              <span className="text-lg leading-[1.7] text-ink-soft">{item}</span>
            </li>
          ))}
        </ol>
      );

    case 'note':
      return (
        <aside className="card-note rounded-2xl border-l-[3px] border-l-laligurans p-6">
          <p className="chapter">{block.title}</p>
          <p className="mt-3 text-lg leading-relaxed text-ink-soft">{block.text}</p>
        </aside>
      );

    case 'table':
      return (
        // wide content scrolls inside its own container; the page body never does
        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[34rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-ink/15">
                {block.head.map((h) => (
                  <th
                    key={h}
                    scope="col"
                    className="pb-3 pr-6 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink-faint last:pr-0"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className="border-b border-ink/[0.08] last:border-0">
                  {row.map((cell, j) => (
                    <td
                      key={j}
                      className={`py-3.5 pr-6 leading-relaxed last:pr-0 ${
                        j === 0 ? 'font-semibold text-ink' : 'text-ink-soft'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const services = post.relatedServices
    .map((s) => SERVICES.find((x) => x.slug === s))
    .filter(Boolean) as (typeof SERVICES)[number][];

  const more = POSTS_BY_DATE.filter((p) => p.slug !== post.slug).slice(0, 3);

  // every closing is two sentences: a quiet observation, then the invitation —
  // split so the invitation gets the site's italic accent treatment
  const closingBreak = post.closing.indexOf('. ') + 1;
  const closingLead = post.closing.slice(0, closingBreak);
  const closingAccent = post.closing.slice(closingBreak + 1);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${SITE.url}/blog/${post.slug}#article`,
    headline: post.seoTitle,
    description: post.seoDescription,
    url: `${SITE.url}/blog/${post.slug}`,
    datePublished: post.published,
    dateModified: post.updated,
    image: `${SITE.url}${post.image}`,
    keywords: post.keywords.join(', '),
    articleSection: post.category,
    inLanguage: 'en',
    author: { '@id': `${SITE.url}/#organization` },
    publisher: { '@id': `${SITE.url}/#organization` },
    isPartOf: { '@id': `${SITE.url}/blog#blog` },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE.url}/blog/${post.slug}` },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
      { '@type': 'ListItem', position: 2, name: 'Journal', item: `${SITE.url}/blog` },
      { '@type': 'ListItem', position: 3, name: post.seoTitle, item: `${SITE.url}/blog/${post.slug}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navbar />

      <main className="pt-28 sm:pt-32">
        {/* ═══ Header ═══ */}
        <section className="container-site pb-14 sm:pb-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
            <div className="text-center lg:text-left">
              <Reveal>
                <nav aria-label="Breadcrumb" className="chapter justify-center lg:justify-start">
                  <Link href="/blog" className="transition-colors hover:text-laligurans">
                    Journal
                  </Link>
                  <span aria-hidden>·</span>
                  <span className="normal-case tracking-normal">{post.category}</span>
                  <span className="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                    · {post.ne}
                  </span>
                </nav>
                <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-black leading-[1.05] text-ink sm:text-5xl lg:mx-0 lg:text-6xl">
                  {post.h1}{' '}
                  <span className="block italic text-laligurans">{post.h1Accent}</span>
                </h1>
                <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-soft lg:mx-0">
                  {post.intro[0]}
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-ink-faint lg:justify-start">
                  <span className="font-semibold text-ink-soft">{post.author}</span>
                  <span aria-hidden>·</span>
                  <time dateTime={post.published}>{formatDate(post.published)}</time>
                  <span aria-hidden>·</span>
                  <span>{post.readTime}</span>
                </div>
                {post.updated !== post.published && (
                  <p className="mt-2 text-sm text-ink-faint">
                    Last reviewed <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </p>
                )}
              </Reveal>
            </div>
            <Reveal delay={150} className="flex justify-center lg:justify-end">
              <div className="relative aspect-[4/5] w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[420px]">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  priority
                  className="object-contain object-center"
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 420px"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ═══ The article — contents rail on the left, body on the right ═══ */}
        <section className="bg-paper-warm pb-16 sm:pb-20">
          <Ridge fill="#F4EEE3" className="-mt-px h-14 -translate-y-full sm:h-20" />
          <div className="container-site pt-12">
            <div className="grid gap-12 lg:grid-cols-[15rem_1fr] lg:gap-16">
              {/* Contents — the trail map for the piece */}
              <Reveal as="nav" className="lg:sticky lg:top-28 lg:self-start">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint">
                  On this trail
                </h2>
                <ol className="mt-4 space-y-2.5 border-l border-ink/15 pl-4">
                  {post.sections.map((section, i) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex gap-2.5 leading-snug text-ink-soft transition-colors hover:text-laligurans"
                      >
                        <span aria-hidden className="text-sm text-ink-faint">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{section.h}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </Reveal>

              {/* Body */}
              <div className="min-w-0 max-w-2xl">
                <Reveal className="space-y-5 border-b border-ink/10 pb-10">
                  {post.intro.slice(1).map((para, i) => (
                    <p key={i} className="text-lg leading-[1.75] text-ink-soft">
                      {para}
                    </p>
                  ))}
                </Reveal>

                {post.sections.map((section, i) => (
                  <Reveal key={section.id} as="section" className="scroll-mt-28 pt-12">
                    {/* the anchor sits on the section so the sticky navbar never covers the heading */}
                    <h2
                      id={section.id}
                      className="scroll-mt-28 font-display text-2xl font-black leading-tight text-ink sm:text-3xl"
                    >
                      <span aria-hidden className="mr-3 text-lg font-bold text-ink-faint">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {section.h}
                    </h2>
                    <div className="mt-5 space-y-5">
                      {section.body.map((block, j) => (
                        <BlockView key={j} block={block} />
                      ))}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═══ FAQs ═══ */}
        {post.faqs.length > 0 && (
          <section className="bg-paper pb-16 sm:pb-20">
            <Ridge fill="#FBF9F5" className="-mt-px h-14 -translate-y-full sm:h-20" />
            <div className="container-site pt-12">
              <Reveal className="text-center">
                <p className="chapter justify-center">
                  Questions
                  <span className="font-devanagari text-base normal-case tracking-normal text-ink-faint" lang="ne">
                    · प्रश्नहरू
                  </span>
                </p>
                <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
                  Asked around the campfire
                </h2>
              </Reveal>
              <div className="mx-auto mt-10 max-w-3xl space-y-4">
                {post.faqs.map((faq, i) => (
                  <Reveal key={faq.q} delay={i * 50}>
                    <details className="card-note group rounded-2xl p-6">
                      <summary className="cursor-pointer list-none font-display text-lg font-bold text-ink [&::-webkit-details-marker]:hidden">
                        <span className="flex items-start justify-between gap-4">
                          {faq.q}
                          <span
                            aria-hidden
                            className="mt-1 text-laligurans transition-transform duration-300 group-open:rotate-45"
                          >
                            +
                          </span>
                        </span>
                      </summary>
                      <p className="mt-3 leading-relaxed text-ink-soft">{faq.a}</p>
                    </details>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══ Where this leads — the commercial next step ═══ */}
        {services.length > 0 && (
          <section className="bg-paper-warm pb-16 sm:pb-20">
            <Ridge fill="#F4EEE3" className="-mt-px h-14 -translate-y-full sm:h-20" />
            <div className="container-site pt-12">
              <Reveal className="text-center">
                <p className="chapter justify-center">If You&rsquo;d Rather Not Do It Alone</p>
                <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
                  This is the trail we guide
                </h2>
              </Reveal>
              <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
                {services.map((service, i) => (
                  <Reveal key={service.slug} delay={i * 80} as="article">
                    <Link
                      href={`/services/${service.slug}`}
                      className="card-note group flex h-full gap-5 rounded-2xl p-6"
                    >
                      <div className="relative h-20 w-20 shrink-0">
                        <Image
                          src={service.image}
                          alt=""
                          aria-hidden
                          fill
                          sizes="80px"
                          className="object-contain object-center"
                        />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-ink">{service.title}</h3>
                        <p className="mt-1.5 leading-relaxed text-ink-soft">{service.short}</p>
                        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-laligurans">
                          <span className="relative">
                            Explore this trail
                            <span
                              aria-hidden
                              className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                            />
                          </span>
                          <span aria-hidden>→</span>
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ═══ Keep reading ═══ */}
        {more.length > 0 && (
          <section className="bg-paper pb-20 sm:pb-24">
            <Ridge fill="#FBF9F5" className="-mt-px h-14 -translate-y-full sm:h-20" />
            <div className="container-site pt-12">
              <Reveal className="text-center">
                <p className="chapter justify-center">Keep Reading</p>
                <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-black text-ink sm:text-4xl">
                  Further along the trail
                </h2>
              </Reveal>
              <div className="mx-auto mt-10 grid max-w-6xl gap-6 md:grid-cols-3">
                {more.map((other, i) => (
                  <Reveal key={other.slug} delay={i * 100} as="article">
                    <TiltCard max={3} scale={1.005} className="h-full">
                      <Link
                        href={`/blog/${other.slug}`}
                        className="card-note group flex h-full flex-col rounded-3xl p-6 sm:p-7"
                      >
                        <div className="relative mx-auto aspect-[4/5] w-full max-w-[150px]">
                          <Image
                            src={other.image}
                            alt=""
                            aria-hidden
                            fill
                            sizes="(max-width: 768px) 40vw, 150px"
                            className="object-contain object-center"
                          />
                        </div>
                        <p className="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-laligurans">
                          {other.category}
                        </p>
                        <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink">
                          {other.h1} <span className="italic text-ink-soft">{other.h1Accent}</span>
                        </h3>
                        <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{other.excerpt}</p>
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
                {closingLead}
                <span className="block italic text-laligurans">{closingAccent}</span>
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
