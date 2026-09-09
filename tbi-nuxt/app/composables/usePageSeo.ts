import type { UseSeoMetaInput } from '@unhead/vue';
import { SITE } from '#shared/data/site';

type SeoMeta = UseSeoMetaInput;

/**
 * Per-page SEO in one call: the canonical <link>, the matching og:url, and
 * whatever page-specific meta the caller passes (title, description, og:*,
 * twitter:*). Everything not passed inherits the site-wide defaults set in
 * app.vue, so a page only states what differs.
 *
 * @param path  the route path, e.g. '/about' ('/' for the homepage)
 * @returns     the absolute URL, handy for structured data
 */
export function usePageSeo(path: string, meta: SeoMeta = {}) {
  const url = path === '/' ? SITE.url : `${SITE.url}${path}`;

  useSeoMeta({ ogUrl: url, ...meta });
  useHead({ link: [{ rel: 'canonical', href: url }] });

  return url;
}
