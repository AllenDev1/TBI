import type { NextConfig } from "next";
import path from 'path';

const nextConfig: NextConfig = {
  experimental: {
    // Inline the (small, ~11 KiB) global stylesheet into the HTML instead of
    // shipping it as a render-blocking request — removes ~150-300 ms from the
    // critical path on first visits.
    inlineCss: true,
  },
  images: {
    // 60 for the large soft watercolour washes (visually identical, much
    // smaller), 75 as the default everywhere else
    qualities: [60, 75],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Set the correct workspace root for monorepo
  outputFileTracingRoot: path.join(__dirname),

  // The July redesign deleted a 15-post blog whose URLs Google still offers.
  // Three of those posts are restored under lib/blog.ts with their original
  // slugs; the rest 301 to the service page that covers the same ground, so
  // the equity lands somewhere relevant instead of on a 404.
  async redirects() {
    const gone: Record<string, string> = {
      'web-development-trends-2026-nepal': 'web-design-development',
      'nextjs-vs-react-comparison-2026': 'web-design-development',
      'mobile-app-development-best-practices': 'mobile-apps',
      'progressive-web-apps-future': 'mobile-apps',
      'brand-identity-design-nepal': 'branding-identity',
      'color-psychology-branding': 'branding-identity',
      'ui-ux-design-principles-2026': 'ui-ux-design',
      'typography-web-design-guide': 'ui-ux-design',
      'social-media-marketing-strategies-nepal': 'digital-marketing',
      'content-marketing-strategies-2026': 'digital-marketing',
      'instagram-marketing-small-business': 'digital-marketing',
      'digital-transformation-nepali-businesses': 'software-development',
    };

    return [
      ...Object.entries(gone).map(([slug, service]) => ({
        source: `/blog/${slug}`,
        destination: `/services/${service}`,
        permanent: true,
      })),
      // JESTHA rebranded to Nepaler in 2026. /work/jestha is an indexed URL, so
      // the case study moved rather than disappeared.
      { source: '/work/jestha', destination: '/work/nepaler', permanent: true },
    ];
  },
};

export default nextConfig;
