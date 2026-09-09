import { SITE } from '#shared/data/site';
import { PROJECTS } from '#shared/data/projects';
import { SERVICE_DETAILS } from '#shared/data/service-details';
import { POSTS } from '#shared/data/blog';

type ChangeFreq = 'weekly' | 'monthly' | 'yearly';
type Entry = { url: string; lastmod: string; changefreq: ChangeFreq; priority: number };

// Real last-substantial-change dates per page. `new Date()` on every build
// tells Google "everything changed today" forever, which teaches it to
// ignore the signal entirely. Bump a date only when its page truly changes.
const LAST_MODIFIED = {
  home: '2026-07-21',
  about: '2026-07-10',
  services: '2026-07-21',
  work: '2026-07-10',
  contact: '2026-07-10',
  legal: '2026-07-01',
  serviceDetail: '2026-07-21',
  projects: '2026-07-10',
  blog: '2026-08-24',
};

const escape = (s: string) => s.replace(/&/g, '&amp;');

export default defineEventHandler((event) => {
  const staticPages: Entry[] = [
    { url: SITE.url, lastmod: LAST_MODIFIED.home, changefreq: 'weekly', priority: 1 },
    { url: `${SITE.url}/about`, lastmod: LAST_MODIFIED.about, changefreq: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/services`, lastmod: LAST_MODIFIED.services, changefreq: 'monthly', priority: 0.9 },
    { url: `${SITE.url}/work`, lastmod: LAST_MODIFIED.work, changefreq: 'weekly', priority: 0.9 },
    { url: `${SITE.url}/contact`, lastmod: LAST_MODIFIED.contact, changefreq: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/blog`, lastmod: LAST_MODIFIED.blog, changefreq: 'weekly', priority: 0.8 },
    { url: `${SITE.url}/privacy`, lastmod: LAST_MODIFIED.legal, changefreq: 'yearly', priority: 0.2 },
    { url: `${SITE.url}/terms`, lastmod: LAST_MODIFIED.legal, changefreq: 'yearly', priority: 0.2 },
  ];

  const servicePages: Entry[] = SERVICE_DETAILS.map((service) => ({
    url: `${SITE.url}/services/${service.slug}`,
    lastmod: LAST_MODIFIED.serviceDetail,
    changefreq: 'monthly',
    priority: 0.9,
  }));

  const projectPages: Entry[] = PROJECTS.map((project) => ({
    url: `${SITE.url}/work/${project.slug}`,
    lastmod: LAST_MODIFIED.projects,
    changefreq: 'monthly',
    priority: 0.7,
  }));

  // `updated` rather than `published`: the date a page last genuinely changed is
  // the only lastModified signal Google has any reason to trust.
  const blogPages: Entry[] = POSTS.map((post) => ({
    url: `${SITE.url}/blog/${post.slug}`,
    lastmod: post.updated,
    changefreq: 'monthly',
    priority: 0.7,
  }));

  const entries = [...staticPages, ...servicePages, ...projectPages, ...blogPages]
    .map(
      (e) =>
        `  <url>\n    <loc>${escape(e.url)}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`,
    )
    .join('\n');

  setHeader(event, 'content-type', 'application/xml; charset=utf-8');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
});
