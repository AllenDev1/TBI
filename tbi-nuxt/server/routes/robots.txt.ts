import { SITE } from '#shared/data/site';

export default defineEventHandler((event) => {
  setHeader(event, 'content-type', 'text/plain; charset=utf-8');
  return `User-Agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`;
});
