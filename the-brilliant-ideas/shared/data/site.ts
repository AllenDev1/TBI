export const SITE = {
  name: 'The Brilliant Ideas',
  url: 'https://thebrilliantideas.com',
  tagline: 'Digital stories crafted in the shadow of the Himalayas',
  description:
    'The Brilliant Ideas is a digital agency from Nepal building websites, mobile apps, brands, and software products. From Biratnagar and Kathmandu, we turn bold ideas into digital experiences that reach the summit.',
  email: 'info@thebrilliantideas.com',
  offices: [
    { city: 'Biratnagar', address: 'Hattkhola, Milanchok', country: 'Nepal', lat: 26.4525, lng: 87.2718 },
    { city: 'Kathmandu', address: 'Battishputtali, Rammandir Marga', country: 'Nepal', lat: 27.7172, lng: 85.324 },
  ],
  social: {
    linkedin: 'https://www.linkedin.com/company/the-brilliant-ideas',
    instagram: 'https://www.instagram.com/the_brilliant_ideas/',
    facebook: 'https://www.facebook.com/profile.php?id=61566978404584',
    twitter: 'https://twitter.com/Allendev01',
  },
};

/**
 * Absolute URL of a page, in the exact form the host serves it. Pages are
 * prerendered as `/path/index.html`, so Netlify answers at `/path/` and
 * 301s `/path` there. Canonicals, og:url, the sitemap and structured data
 * must all name the `/path/` form, or each one points Google at a redirect.
 */
export const pageUrl = (path: string) => `${SITE.url}${path.endsWith('/') ? path : `${path}/`}`;

export const SERVICES = [
  {
    slug: 'web-design-development',
    title: 'Web Design & Development',
    short: 'Fast, beautiful websites and web apps built with modern tools like Next.js and React.',
    story: 'Every trek needs a trailhead. Your website is where every customer journey begins, and we make sure it is unforgettable.',
    image: '/image-story/trailhead-gate.webp',
    alt: 'A carved wooden Nepali torana gateway opening onto a stone footpath that winds into the misty hills, strung with prayer flags',
  },
  {
    slug: 'mobile-apps',
    title: 'Mobile App Development',
    short: 'Native-quality Android and iOS apps, from chess games to social platforms.',
    story: 'Ideas that travel in every pocket, from the Terai plains to the high passes.',
    image: '/image-story/singing-bowl.webp',
    alt: 'A brass singing bowl and mala beads held in cupped hands',
  },
  {
    slug: 'branding-identity',
    title: 'Branding & Identity',
    short: 'Logos, visual identities, and brand systems that people remember.',
    story: 'Like the laligurans on a spring hillside, a great brand is impossible to miss.',
    image: '/image-story/hero-branch.webp',
    alt: 'A rhododendron branch in full bloom, heavy with clusters of red laligurans flowers',
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    short: 'Research-driven interfaces that feel effortless to use.',
    story: 'A good path needs no signposts. We design products people navigate by instinct.',
    image: '/image-story/cairn-stack.webp',
    alt: 'A cairn of stacked trail stones strung with prayer flags, marking the way',
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing & SEO',
    short: 'Search-first strategy, content, and campaigns that grow your reach.',
    story: 'The best stories deserve to be heard across every valley.',
    image: '/image-story/sarangi.webp',
    alt: 'A hand-carved Nepali sarangi and bow, the folk fiddle of wandering Gandharba minstrels who carried stories from valley to valley',
  },
  {
    slug: 'software-development',
    title: 'Custom Software',
    short: 'APIs, dashboards, e-commerce, and business systems built to scale.',
    story: 'Strong foundations, like the mountains themselves, built to stand for ages.',
    image: '/image-story/temple-lion.webp',
    alt: 'A carved stone temple corbel, a guardian lion bracket',
  },
];
