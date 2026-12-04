// City landing pages, rendered with the same <LandingPage> layout as the
// service pages.
//
// Biratnagar is where the company started and still has an office, and the
// search results for "web design company in Biratnagar" and its neighbours
// are mostly directories and listicles rather than agencies. A real local page
// from a real local office is the most winnable search ground the site has.
// Only add a city here if there is a genuine office or presence behind it:
// a page per town with nothing behind it is a doorway page, and Google treats
// it as one.

import type { LandingContent } from './service-details';

export type LocationDetail = LandingContent & {
  slug: string;
  /** must match an entry in SITE.offices */
  city: string;
  /** <title>: keyword first, brand comes from the layout template */
  seoTitle: string;
  seoDescription: string;
  /** must be a transparent-background cutout, like every hero on the site */
  heroImage: string;
  heroAlt: string;
  /** towns and districts the office genuinely serves, for areaServed */
  areaServed: string[];
};

export const BIRATNAGAR: LocationDetail = {
  slug: 'biratnagar',
  city: 'Biratnagar',
  seoTitle: 'Web Design, App & Software Company in Biratnagar',
  seoDescription:
    'The Brilliant Ideas is a web design, mobile app, and software company in Biratnagar, Nepal. Websites, e-commerce, apps, branding, and local SEO for businesses across Koshi Province.',
  h1: 'Web, app & software company',
  h1Accent: 'in Biratnagar.',
  heroImage: '/image-story/village-well.webp',
  heroAlt: 'A watercolour of a village hand-pump and clay water pot on the Terai plains',
  areaServed: ['Biratnagar', 'Itahari', 'Dharan', 'Damak', 'Birtamod', 'Morang', 'Sunsari', 'Jhapa', 'Koshi Province'],
  intro: [
    'The Brilliant Ideas was born in Biratnagar, in Hattkhola, Milanchok, and we still build here. We are a web design, mobile app, and software company working with businesses across Koshi Province, from Biratnagar and Itahari to Dharan, Damak, and Birtamod.',
    'Building locally changes the work in small ways that add up. We can sit in your shop, your clinic, or your factory office and see how the business actually runs before we design anything. We know your customers pay with eSewa, Khalti, and Fonepay, browse on mobile data rather than office broadband, and search in English one minute and Nepali the next, so that is what we build for.',
    'Biratnagar businesses get the same team and the same standard as our clients in Kathmandu and abroad, with a second office in Kathmandu when a project needs one. No trip to the capital, and no agency that only exists on WhatsApp.',
  ],
  deliverables: [
    { title: 'Business websites', text: 'Company sites for shops, schools, clinics, hotels, and industries in Biratnagar, built mobile-first and tested on the networks your customers actually use.' },
    { title: 'E-commerce with local payments', text: 'Online stores that take eSewa, Khalti, Fonepay, and cash on delivery, with order management your team can run without calling us.' },
    { title: 'Mobile apps', text: 'Android and iOS apps designed and built in Biratnagar, from customer apps for local businesses to products for the whole country.' },
    { title: 'Software for traders & industries', text: 'Inventory, dealer, and production systems for the businesses along the Biratnagar and Itahari industrial corridor, shaped around how your team already works.' },
    { title: 'Branding & logo design', text: 'Names, logos, and identities that work in Devanagari and English, on a shop sign on Main Road as well as on a phone screen.' },
    { title: 'Local SEO & Google Maps', text: 'A complete Google Business Profile, consistent local listings, and pages written for how people in Biratnagar search, so customers nearby find you first.' },
  ],
  whyUs: [
    { title: 'Meet us in person', text: 'Our office is in Hattkhola, Milanchok. Come for tea, or we will come to you. Some decisions are simply better made across a table than over a video call.' },
    { title: 'We know this market', text: 'Local payment habits, bilingual customers, and patchy mobile data are not edge cases here. They are the brief, and we design for them from the start.' },
    { title: 'Capital-city craft, local address', text: 'The same design and engineering standard as our Kathmandu and international work, without the distance, the travel, or the time-zone of a remote vendor.' },
    { title: 'You own everything', text: 'Domain, hosting, code, and accounts are registered in your name from day one. If we ever part ways, you leave with all of it.' },
  ],
  process: [
    { step: 'A conversation, in person', text: 'An hour at our office or at your premises about what the project has to achieve. We leave knowing whether we are the right fit, and we will say so if we are not.' },
    { step: 'Scope & fixed quote', text: 'An itemised proposal with a fixed price per line: design, build, content, and integrations separated, so you can see exactly what you are paying for and adjust it.' },
    { step: 'Design & build, reviewed together', text: 'Work happens on a staging link you can open any time, and we review the key screens with you in person rather than over email threads.' },
    { step: 'Tested where your customers are', text: 'Real phones on real mobile data from Ncell and Nepal Telecom, payments tested end to end, and every form checked before anything goes live.' },
    { step: 'Launch & local listing', text: 'We go live, submit the site to Google, and set up or tidy your Google Business Profile so the launch shows up on Maps as well as in search.' },
    { step: 'Nearby afterwards', text: 'A month of small fixes at no charge, then maintenance if you want it. When something needs attention, we are a short ride away rather than a support ticket.' },
  ],
  faqs: [
    { q: 'Is The Brilliant Ideas based in Biratnagar?', a: 'Yes. The company started in Biratnagar and our office is in Hattkhola, Milanchok. We also have an office in Battishputtali, Kathmandu, and the two work as one team.' },
    { q: 'Do you work with businesses in Itahari, Dharan, Damak, and Birtamod?', a: 'Yes. We work with businesses across Morang, Sunsari, and Jhapa, and further afield. Most of a project happens online either way, and we meet in person whenever it genuinely helps.' },
    { q: 'How much does a website cost in Biratnagar?', a: 'The same things drive the cost here as anywhere: the number of unique page designs, who writes the content, integrations like payments, and whether anyone needs to log in. Tell us what you need and we will give you an itemised, fixed quote at no charge. Our journal also has a full guide to what drives website costs in Nepal.' },
    { q: 'Why choose a Biratnagar company instead of one in Kathmandu?', a: 'Honestly, choose the team rather than the city. What a local team adds is being able to meet you, see your business, and understand customers in Koshi without a briefing document. If a Kathmandu agency fits you better, that is a fine choice, and we have an office there too.' },
    { q: 'Can you help my business show up on Google Maps in Biratnagar?', a: 'Yes, and for most local businesses it is the highest-return work there is. We set up or repair your Google Business Profile, choose the right categories, add services and photographs, make your name, address, and phone number consistent across local directories, and set up a simple habit for collecting reviews.' },
    { q: 'Can you build websites and apps in Nepali?', a: 'Yes. We build bilingual sites with proper Devanagari typography and a language switch that keeps people on the same page, and we design logos that work in both scripts. Many customers here read both, so we plan which content belongs in which language rather than translating everything twice.' },
    { q: 'Do you build software for factories and trading businesses?', a: 'Yes: inventory, dealer and distributor management, production tracking, and dashboards that bring the numbers into one place. One honest note: invoicing software used for tax invoices in Nepal has to meet Inland Revenue Department requirements, so for billing we will tell you up front whether integrating an approved system is wiser than building your own.' },
  ],
  relatedProjects: ['nepalinest', 'nepaler', 'brilliant-chess'],
  closing: 'The plains reward patient work. Let’s build something here that lasts.',
};
