// Long-form content for the /services/[slug] pages.
// Each entry is a full landing page for one service. Written for people first,
// but structured so search engines finally have a dedicated page per keyword
// ("web development in Nepal", "SEO services in Nepal", and so on) instead of
// one crowded /services page trying to rank for everything at once.

export type ServiceDetail = {
  slug: string;
  /** <title> — keyword first, brand comes from the layout template */
  seoTitle: string;
  seoDescription: string;
  /** on-page H1 — keyword-bearing, unlike the poetic index page */
  h1: string;
  /** the italic accent line inside the H1 */
  h1Accent: string;
  /** Hero illustration override — must be a transparent-background cutout like
   *  every other hero on the site. Falls back to the SERVICES index image,
   *  which is only safe when that image is itself a cutout (trailhead-gate is
   *  a full-bleed painting, hence the override for web-design-development). */
  heroImage?: string;
  heroAlt?: string;
  intro: string[];
  deliverables: { title: string; text: string }[];
  whyUs: { title: string; text: string }[];
  /** How this particular engagement runs. Deliberately service-specific: the
   *  generic six-step process already lives on the /services index, and
   *  repeating it here would add words without answering anything. */
  process: { step: string; text: string }[];
  /** Indicative price bands. Publishing these is a deliberate choice. "How much
   *  does X cost in Nepal" is the highest-intent query in every one of these
   *  categories and almost nobody in this market answers it on the page. */
  pricing: { tier: string; range: string; timeline: string; fits: string }[];
  pricingNote: string;
  faqs: { q: string; a: string }[];
  /** slugs from shared/data/projects.ts to cross-link as proof of work */
  relatedProjects: string[];
  closing: string;
};

export const SERVICE_DETAILS: ServiceDetail[] = [
  {
    slug: 'web-design-development',
    seoTitle: 'Web Design & Development in Nepal',
    seoDescription:
      'Professional web design and development in Nepal. The Brilliant Ideas builds fast, SEO-ready websites, web apps, and e-commerce stores with Next.js and React, from Biratnagar and Kathmandu.',
    h1: 'Web design & development',
    h1Accent: 'in Nepal.',
    heroImage: '/image-story/mountain-path.webp',
    heroAlt: 'A watercolor of a stone Himalayan footpath winding past a small stupa and prayer flags toward a misty snow peak',
    intro: [
      'Your website is the trailhead of your business: the first place a customer stands and decides whether the journey looks worth taking. We design and build websites in Nepal that load fast, rank on Google, and turn visitors into customers, whether they arrive from Biratnagar, Kathmandu, or the other side of the world.',
      'We work with modern tools like Next.js, React, and TypeScript, the same stack used by the world’s best product teams. That means server-rendered pages that search engines can actually read, images that load in a blink on Nepali mobile networks, and a codebase your business can grow into rather than out of.',
      'From a five-page company site to a full e-commerce platform with payments, inventory, and order tracking, we handle the whole climb: strategy, design, development, hosting, and the ongoing care after launch.',
    ],
    deliverables: [
      { title: 'Business & corporate websites', text: 'Clean, credible company sites that tell your story and make it effortless for customers to reach you.' },
      { title: 'E-commerce development', text: 'Online stores with product catalogues, carts, and payment integration, built to sell across Nepal and abroad.' },
      { title: 'Web applications', text: 'Dashboards, portals, booking systems, and custom tools delivered as fast, secure web apps.' },
      { title: 'Landing pages that convert', text: 'Focused single-page sites for campaigns, product launches, and lead generation.' },
      { title: 'Website redesigns', text: 'Outdated or slow site? We rebuild it on a modern stack without losing your existing search rankings.' },
      { title: 'Speed & SEO built in', text: 'Every site ships with technical SEO, structured data, and Core Web Vitals performance from day one, not bolted on later.' },
    ],
    whyUs: [
      { title: 'Modern stack, not templates', text: 'We hand-build with Next.js and React. No page-builder bloat, no rented WordPress themes that look like everyone else’s.' },
      { title: 'Made for Nepali realities', text: 'We test on the phones and networks your customers actually use, so your site is fast in Itahari, not just in a lab.' },
      { title: 'Search engines from day one', text: 'Semantic markup, sitemaps, metadata, and structured data are part of the build, because a beautiful site nobody finds helps nobody.' },
      { title: 'We stay after launch', text: 'Hosting, updates, and improvements: we remain your guide long after the flag is planted.' },
    ],
    faqs: [
      { q: 'How much does a website cost in Nepal?', a: 'It depends on scope. A focused business website is a smaller investment than a full e-commerce platform or custom web application. Tell us what you need and we’ll give you a clear, itemised quote, free and with no obligation.' },
      { q: 'How long does it take to build a website?', a: 'A typical business website takes 3–6 weeks from kickoff to launch. Larger builds like e-commerce stores or web apps usually run 2–4 months. We agree on milestones before we start, so you always know where the trail leads.' },
      { q: 'Do you build e-commerce websites?', a: 'Yes. We build complete online stores with product management, carts, checkout, and payment integration, like NepaliNest, our e-commerce platform for the Nepali diaspora.' },
      { q: 'Will my website work well on mobile?', a: 'Always. Most Nepali web traffic is on mobile, so we design mobile-first and test on real devices and real network speeds before launch.' },
      { q: 'Can you redesign my existing website without losing Google rankings?', a: 'Yes. We map your existing URLs, set up proper redirects, and preserve your metadata and structured data so a redesign becomes an SEO upgrade, not a setback.' },
      { q: 'Do you build on WordPress or custom code?', a: 'Both, depending on what you actually need. WordPress is the right answer for content-led sites where you want to publish often and hire help easily. We build custom on Next.js and React when performance, unusual logic, or scale matter, because that is where page-builder stacks start costing you visitors. We will tell you which one your project is, including when the cheaper option is the correct one.' },
      { q: 'Who writes the content and supplies the photographs?', a: 'Whichever way you prefer, as long as we decide before we start. Content is the single most common cause of a delayed launch. If you are writing it, we give you a structure and a deadline. If we are writing it, it goes on the quote as real work, because it is.' },
      { q: 'Can I edit the website myself after launch?', a: 'Yes, if you want that. We can hand over a CMS where you edit text and images without touching code. It costs a little more to build and considerably less to own if you change things often. If you update the site twice a year, emailing us is genuinely cheaper.' },
      { q: 'Do I own the domain, hosting, and code?', a: 'All of it, in your own name. We register the domain to your business, hand over every credential, and give you the repository. Any agency holding these on your behalf is holding the only assets in the project that appreciate.' },
    ],
    process: [
      { step: 'Discovery call', text: 'One conversation, usually an hour, about what the site has to achieve commercially. We come out of it knowing whether we are the right fit, and we will say so if we are not.' },
      { step: 'Scope & fixed quote', text: 'An itemised proposal separating design, build, content, and integrations, with a fixed price per line. No hourly ambiguity and no change-order surprises on things we should have anticipated.' },
      { step: 'Design, in the browser', text: 'We design key templates rather than every page, and we review them on a real phone. Two rounds of revisions are included and are almost always enough once the scope is honest.' },
      { step: 'Build & content load', text: 'Development on a staging URL you can watch. Your content goes in as it arrives, so you see the real thing rather than placeholder text.' },
      { step: 'Pre-launch checks', text: 'Real devices on real mobile data, forms tested end to end, the redirect map applied, structured data validated, and analytics installed before launch rather than after.' },
      { step: 'Launch & thirty days', text: 'We go live, submit the sitemap, and stay close for a month of small fixes at no charge. After that, maintenance is a choice rather than an obligation.' },
    ],
    pricing: [
      { tier: 'Landing page', range: 'NPR 25,000 – 60,000', timeline: '1 – 2 weeks', fits: 'One focused page for a campaign, launch, or lead capture.' },
      { tier: 'Business website', range: 'NPR 50,000 – 120,000', timeline: '2 – 4 weeks', fits: 'Five to eight pages on a well-chosen template, with search foundations in place.' },
      { tier: 'Custom design & CMS', range: 'NPR 120,000 – 350,000', timeline: '4 – 8 weeks', fits: 'Original design, editable content, and the depth to actually rank.' },
      { tier: 'E-commerce', range: 'NPR 200,000 – 600,000', timeline: '6 – 12 weeks', fits: 'A real store with local payments, delivery zones, and order management.' },
      { tier: 'Web application', range: 'NPR 500,000+', timeline: '3 months+', fits: 'Accounts, dashboards, booking, or anything where people log in.' },
    ],
    pricingNote:
      'These are the bands we quote inside, not a price list. Budget separately for the annual running cost, roughly NPR 30,000 to 150,000 covering domain, hosting, email, and maintenance. If your budget sits below a band, tell us anyway: we would rather scope something honest that fits than pad a quote to whatever you eventually reveal.',
    relatedProjects: ['nepalinest', 'the-brilliant-canvas', 'pixeryhub'],
    closing: 'Every journey begins at the trailhead. Let’s build yours properly.',
  },
  {
    slug: 'mobile-apps',
    seoTitle: 'Mobile App Development in Nepal',
    seoDescription:
      'Android and iOS app development in Nepal. The Brilliant Ideas designs and ships native-quality mobile apps, from games and social platforms to AI products, from Biratnagar and Kathmandu.',
    h1: 'Mobile app development',
    h1Accent: 'in Nepal.',
    intro: [
      'An idea that lives in someone’s pocket travels everywhere they do, from the Terai plains to the high passes, and to every country where Nepalis have made a home. We develop Android and iOS apps in Nepal with the polish of the products you already love: fast, intuitive, and dependable.',
      'We’re not an outsourcing shop assembling screens to a spec. We have designed, built, and shipped our own apps to the Play Store, from multiplayer chess and puzzle games to social platforms and AI companions, so we’ve felt every stage of the app journey ourselves: store review, crash reports, user feedback, version updates. That experience goes into every client build.',
      'Whether you’re a startup with a product idea, a business that needs a customer app, or a founder who wants a game built properly, we take you from first sketch to a live listing on the app stores.',
    ],
    deliverables: [
      { title: 'Android & iOS apps', text: 'Native-quality apps for both platforms, built from a shared codebase to keep costs sensible.' },
      { title: 'Games', text: 'From multiplayer chess to daily puzzles, we design and ship games people return to, like The Brilliant Chess and Brilliant Sudoku.' },
      { title: 'Social & community platforms', text: 'Feeds, profiles, chat, and notifications: the full architecture of a modern social product, as we built for Nepaler.' },
      { title: 'AI-powered apps', text: 'Apps built around language models and intelligent features, done thoughtfully, like Confidia, our AI companion app.' },
      { title: 'Business & booking apps', text: 'Customer-facing apps for shops, services, and startups that need more than a website.' },
      { title: 'App store launch & beyond', text: 'Store listings, screenshots, review submission, analytics, and post-launch updates: the whole expedition, not just the build.' },
    ],
    whyUs: [
      { title: 'We ship our own apps', text: 'Our portfolio is on the Play Store right now. We hold ourselves to the standard of products we’d publish under our own name.' },
      { title: 'Design-led development', text: 'An app people delete isn’t an app. UX research and interface craft come before the first line of code.' },
      { title: 'Honest scoping', text: 'We’ll tell you what your first version actually needs, and what can wait, so you launch sooner and learn from real users.' },
      { title: 'Full-journey support', text: 'Store submission, crash monitoring, updates, and new features. We stay on the rope with you.' },
    ],
    faqs: [
      { q: 'How much does app development cost in Nepal?', a: 'A focused first version of an app is far more affordable than most founders expect, and much depends on features like accounts, payments, or real-time chat. Share your idea and we’ll break the cost down honestly, feature by feature.' },
      { q: 'Do you build for both Android and iOS?', a: 'Yes. We build from a shared codebase that ships to both platforms, which keeps quality high and costs lower than building twice.' },
      { q: 'Can you publish the app to the Play Store and App Store for us?', a: 'Yes. We handle store accounts, listings, screenshots, and the review process. We’ve been through it many times with our own apps.' },
      { q: 'Do you develop games?', a: 'We do, and we love it. The Brilliant Chess and Brilliant Sudoku are our own titles: design, development, multiplayer infrastructure, and store launch, all in-house.' },
      { q: 'What happens after the app launches?', a: 'Apps are living products. We offer ongoing support for updates, OS changes, crash fixes, and new features, so your app keeps climbing instead of quietly ageing.' },
      { q: 'Do I need an app, or would a website do?', a: 'Most businesses that ask for an app need a fast mobile website instead, and we will say so. An app earns its cost when it needs to work offline, use the camera or GPS heavily, send push notifications people actually want, or when users return several times a week. If none of those are true, a good responsive site reaches more people for a fraction of the money.' },
      { q: 'How long does app store review take?', a: 'Google Play is usually a few hours to three days for a first submission. Apple is typically one to three days but rejects first submissions far more often, most commonly over account deletion, privacy labels, or unclear in-app purchases. We build to their guidelines rather than discovering them at review, which is most of why our submissions clear quickly.' },
      { q: 'What do you build the apps with?', a: 'Flutter and React Native for cross-platform work, which is the majority of what clients need, and native Kotlin or Swift where a feature genuinely demands it. We will explain the trade-off in your specific case rather than defaulting to whatever we used last.' },
      { q: 'Can you add payments to the app?', a: 'Yes. In-app purchases and subscriptions through Google Play and the App Store, or eSewa, Khalti, and Fonepay for anything sold outside the store rules. Note that both stores take a commission on digital goods and are strict about routing around it, so which path applies depends on what you are selling.' },
    ],
    process: [
      { step: 'Idea to first version', text: 'The hardest and most valuable conversation: deciding what version one does not do. We push hard here, because a smaller launch that reaches real users teaches you more than a complete one that ships six months late.' },
      { step: 'Flows & prototype', text: 'Screens and navigation mapped, then a clickable prototype you can hand to five people and watch. Changing a prototype costs nothing; changing a built app costs weeks.' },
      { step: 'Interface design', text: 'Full visual design for both platforms, respecting each one’s conventions rather than shipping an Android app that looks transplanted onto iPhone.' },
      { step: 'Build in fortnightly drops', text: 'You get an installable build every two weeks. You are never waiting three months to see progress, and course corrections happen while they are still cheap.' },
      { step: 'Store preparation', text: 'Listings, screenshots, descriptions, privacy declarations, and data-safety forms. This is where most first submissions get rejected, so we treat it as part of the build.' },
      { step: 'Launch & monitoring', text: 'Submission, crash reporting, and analytics from day one. We watch the first fortnight closely, because that is when real usage finds what testing did not.' },
    ],
    pricing: [
      { tier: 'MVP, single platform', range: 'NPR 300,000 – 700,000', timeline: '6 – 10 weeks', fits: 'One clear job, done well, on Android or iOS. The honest way to test an idea.' },
      { tier: 'Cross-platform app', range: 'NPR 600,000 – 1,500,000', timeline: '2 – 4 months', fits: 'Both stores from one codebase, with accounts and a backend.' },
      { tier: 'Game', range: 'NPR 500,000 – 2,000,000', timeline: '3 – 6 months', fits: 'Depends almost entirely on art volume and whether it is multiplayer.' },
      { tier: 'Platform app', range: 'NPR 1,500,000+', timeline: '4 months+', fits: 'Real-time chat, feeds, payments, moderation: a product rather than an app.' },
    ],
    pricingNote:
      'The single largest cost driver is not the number of screens, it is whether the app needs a backend of its own. Add roughly NPR 15,000 to 60,000 a year for store accounts, server hosting, and the OS-update maintenance both platforms force on you annually whether you add features or not.',
    relatedProjects: ['nepaler', 'brilliant-chess', 'confidia'],
    closing: 'Your idea, in every pocket. Let’s take it to the stores.',
  },
  {
    slug: 'branding-identity',
    seoTitle: 'Branding & Logo Design Agency in Nepal',
    seoDescription:
      'Branding agency in Nepal crafting logos, visual identities, and complete brand systems. The Brilliant Ideas helps Nepali businesses and startups build brands people remember.',
    h1: 'Branding & identity design',
    h1Accent: 'in Nepal.',
    intro: [
      'On a spring hillside, the laligurans doesn’t ask to be noticed. It simply is. That’s what a great brand does. We’re a branding agency in Nepal helping businesses, startups, and products find the name, mark, and voice that make them impossible to confuse with anyone else.',
      'A brand is more than a logo file. It’s the colour a customer remembers, the tone of your Instagram caption, the way your packaging feels in the hand. We design complete identity systems covering logo, palette, typography, patterns, and guidelines, so everything you make looks like it came from the same confident place.',
      'We’ve built brands for our own products and for clients across Nepal, and we bring the same standard to a tea shop in Biratnagar as to a startup pitching investors in Kathmandu: clarity first, beauty always, and nothing generic.',
    ],
    deliverables: [
      { title: 'Logo design', text: 'Distinctive, versatile marks designed to work everywhere, from a favicon to a shopfront sign.' },
      { title: 'Complete visual identity', text: 'Colour palettes, typography, patterns, and imagery direction that hold together across every touchpoint.' },
      { title: 'Brand guidelines', text: 'A clear, practical rulebook so your team and future partners keep the brand consistent without guessing.' },
      { title: 'Brand naming & messaging', text: 'Names, taglines, and tone of voice that say the right thing in both English and Nepali contexts.' },
      { title: 'Rebranding', text: 'Careful evolution for businesses that have outgrown their old look without losing the recognition they’ve earned.' },
      { title: 'Social & marketing kits', text: 'Templates for posts, covers, and campaigns so your brand stays sharp on every feed.' },
    ],
    whyUs: [
      { title: 'Strategy before style', text: 'We start with who you are and who you serve, so the design decisions have a reason behind them, not just a mood.' },
      { title: 'Rooted here, fluent everywhere', text: 'We design brands that feel at home in Nepal and stand confidently on the international stage.' },
      { title: 'Systems, not just files', text: 'You get an identity that scales: guidelines, assets, and templates your whole team can actually use.' },
      { title: 'Craft you can see', text: 'Look at our own brand. Every flower, ridge, and letterform on this site was drawn with intent. Yours will be too.' },
    ],
    faqs: [
      { q: 'How much does logo design cost in Nepal?', a: 'A standalone logo costs less than a full identity system, and we offer packages for both. Tell us your stage, whether that’s a new business, a rebrand, or a product launch, and we’ll recommend the right scope with a clear price.' },
      { q: 'What’s included in a full branding package?', a: 'Typically: research and strategy, logo design with variations, colour and typography systems, brand guidelines, and starter assets for social and print. We tailor the exact contents to your needs.' },
      { q: 'How long does a branding project take?', a: 'A logo project usually takes 2–3 weeks; a complete identity system 4–8 weeks. Good brands, like good treks, reward the unhurried pace.' },
      { q: 'Can you rebrand my existing business?', a: 'Yes, carefully. We audit what recognition you’ve already earned, keep what works, and redesign what’s holding you back.' },
      { q: 'Do I own the final brand assets?', a: 'Completely. You receive all source files, exports, and full rights to your identity. It’s yours, summit to base.' },
      { q: 'What file formats do I actually receive?', a: 'Vector source in SVG and AI, so the mark can be printed at any size without degrading. Transparent PNGs at several sizes for everyday use. A favicon set for the website. A single-colour version and a reversed version for dark backgrounds. And a print-ready CMYK variant, because screen colours do not survive a press unchanged.' },
      { q: 'How many logo concepts do we get to choose from?', a: 'Three directions, each with a reason behind it, then two rounds of refinement on the one you pick. Agencies offering twenty concepts are generating variations rather than making decisions, and choosing from twenty is harder and worse than choosing from three.' },
      { q: 'Can you register the trademark for us?', a: 'We are designers rather than lawyers, so we do not file for you. What we do is check the Department of Industry register and the obvious international databases for conflicts before we get attached to a direction, and prepare the files your lawyer needs. Finding a clash after launch is expensive.' },
      { q: 'Will the logo work in Devanagari as well as English?', a: 'If you need it to, yes, and it is worth deciding early. A bilingual lockup is a design problem rather than a translation one: the two scripts have different vertical proportions, and a Devanagari name pushed into a Latin logo almost always looks like an afterthought. We design both as a pair.' },
    ],
    process: [
      { step: 'Discovery & audit', text: 'Who you serve, who you compete with, and what recognition you already have. For a rebrand this stage decides what must survive, which is usually more than the client expects.' },
      { step: 'Strategy on one page', text: 'Positioning, personality, and the audience, written down and agreed before any visual work. This is the document that ends design arguments later.' },
      { step: 'Three directions', text: 'Three distinct concepts, each presented in context on signage, a phone screen, and packaging rather than centred on a white slide, because that is where the mark has to work.' },
      { step: 'Refinement', text: 'You choose one; we take it to completion. Two rounds of revision, then the system builds outward: palette, type, patterns, and imagery direction.' },
      { step: 'Guidelines', text: 'A practical rulebook: clear space, minimum sizes, what not to do, and worked examples. Written so a printer or a future agency can follow it without calling us.' },
      { step: 'Handover', text: 'Every source file, every export, full rights, and the templates your team will actually reach for on a Monday morning.' },
    ],
    pricing: [
      { tier: 'Logo only', range: 'NPR 25,000 – 60,000', timeline: '2 – 3 weeks', fits: 'A new business that needs a proper mark and the files to use it.' },
      { tier: 'Core identity', range: 'NPR 70,000 – 180,000', timeline: '3 – 5 weeks', fits: 'Logo, palette, typography, and a short guideline document.' },
      { tier: 'Full brand system', range: 'NPR 180,000 – 500,000', timeline: '6 – 10 weeks', fits: 'Strategy, naming, complete visual system, guidelines, and launch assets.' },
      { tier: 'Rebrand', range: 'NPR 150,000 – 600,000', timeline: '6 – 12 weeks', fits: 'An established business with recognition to protect while it evolves.' },
    ],
    pricingNote:
      'Naming, if you need it, is priced separately: it is research and legal checking as much as creative work. Printing, signage, and packaging production are quoted by suppliers rather than by us, and we are happy to brief them directly so nothing is lost in translation.',
    relatedProjects: ['nepaler', 'brilliant-chess', 'nepalinest'],
    closing: 'Be the flower on the hillside. Let’s make your brand unmistakable.',
  },
  {
    slug: 'ui-ux-design',
    seoTitle: 'UI/UX Design Services in Nepal',
    seoDescription:
      'UI/UX design services in Nepal. The Brilliant Ideas designs research-driven interfaces for websites, mobile apps, and software: intuitive products people navigate by instinct.',
    h1: 'UI/UX design',
    h1Accent: 'people navigate by instinct.',
    intro: [
      'A good mountain path needs no signposts: the way forward is simply obvious. That’s our standard for interface design. We provide UI/UX design services in Nepal for websites, mobile apps, and software products, creating screens people understand the moment they see them.',
      'Good UX isn’t decoration; it’s the difference between an app people use daily and one they delete by Friday. We start with research into who your users are, what they’re trying to do, and where they get stuck, then design flows, wireframes, and polished interfaces that remove every unnecessary step between your user and their goal.',
      'Because we’re also developers, our designs aren’t pretty pictures that fall apart in engineering. Every screen we hand over is buildable, specified, and considerate of real-world constraints like slow networks and small budgets.',
    ],
    deliverables: [
      { title: 'UX research & audits', text: 'User interviews, competitor analysis, and honest audits of where your current product loses people.' },
      { title: 'Wireframes & user flows', text: 'The architecture of your product mapped clearly before a single pixel is polished.' },
      { title: 'Interface (UI) design', text: 'Beautiful, consistent screens for web and mobile, designed in Figma and organised for developers.' },
      { title: 'Interactive prototypes', text: 'Clickable prototypes you can test with real users, and show investors, before committing to code.' },
      { title: 'Design systems', text: 'Reusable components, tokens, and rules so your product stays consistent as it grows.' },
      { title: 'Usability testing', text: 'Watching real people use your product, finding the friction, and smoothing the path.' },
    ],
    whyUs: [
      { title: 'Designers who ship', text: 'We build what we design, so nothing we draw is impossible, vague, or wasteful to engineer.' },
      { title: 'Research over opinion', text: 'Design debates end quickly when you watch a real user try the thing. We test, we don’t guess.' },
      { title: 'Local context matters', text: 'We design for the devices, languages, and habits of real Nepali users as fluently as for global audiences.' },
      { title: 'Instinct as the goal', text: 'Our benchmark is simple: if a screen needs explaining, it isn’t finished.' },
    ],
    faqs: [
      { q: 'What’s the difference between UI and UX design?', a: 'UX is the path: the flows, structure, and logic of how someone gets things done. UI is how that path looks and feels: colour, type, spacing, motion. We do both, because a beautiful screen with a confusing flow fails, and so does a logical flow that looks untrustworthy.' },
      { q: 'Do you redesign existing apps and websites?', a: 'Yes. A UX audit of your current product is often the best first step. We identify exactly where users struggle, then redesign with evidence rather than taste alone.' },
      { q: 'What tools do you use?', a: 'Figma for design and prototyping, with organised files and components your developers (or ours) can build from directly.' },
      { q: 'Can you work with our development team?', a: 'Absolutely. We deliver specs, assets, and design systems that drop cleanly into any team’s workflow, and we stay available while they build.' },
      { q: 'How much does UI/UX design cost in Nepal?', a: 'It scales with the size of the product; a landing page is a different journey than a full app. We scope in screens and flows, so quotes are transparent and comparable.' },
      { q: 'How many users do you need to test with?', a: 'Five, for most questions. It is a well-established finding that five participants surface the large majority of usability problems in a given flow, and that testing twenty mostly reproduces what the first five told you. Testing five people three times through a project beats testing fifteen people once.' },
      { q: 'What do you actually hand to developers?', a: 'A Figma file organised into components with named tokens for colour, type, and spacing, so values are shared rather than eyeballed. Every state a screen can be in: loading, empty, error, and too-much-content. Responsive behaviour at the breakpoints that matter. And a note on anything whose motion or interaction is not obvious from a static frame.' },
      { q: 'Do you design for accessibility?', a: 'As a default, not an upgrade. Text contrast that meets WCAG AA, tap targets large enough for a real thumb, visible keyboard focus, and labels on every form field. It costs nothing extra at design time and it is expensive to retrofit. It also makes the product measurably better for people using a cracked phone in bright sunlight, which is most people.' },
      { q: 'Can you audit our product without redesigning it?', a: 'Yes, and it is often the right first step. A UX audit gives you a prioritised list of where users are losing the thread, with evidence and a severity rating, and you can act on it with your own team. Sometimes the audit finds that the design is fine and the problem is load time, which is a much cheaper thing to fix.' },
    ],
    process: [
      { step: 'Understand the job', text: 'What is the user actually trying to finish, and what happens if they cannot? We would rather spend a day on this than a week designing the wrong flow beautifully.' },
      { step: 'Research & audit', text: 'Interviews where they are available, analytics and session recordings where they are not, and an honest audit of the current product if one exists.' },
      { step: 'Flows & wireframes', text: 'Structure before surface. Grey boxes are faster to argue about, and every argument settled here is one that does not happen in code.' },
      { step: 'Prototype & test', text: 'A clickable prototype in front of five real users. We record it, and the recording ends the debate faster than any opinion in the room.' },
      { step: 'Interface design', text: 'Full visual design with every state accounted for: loading, empty, error, and the screen with far more content than the mockup imagined.' },
      { step: 'Handover & support', text: 'A component-organised Figma file with tokens and specs, plus availability while your team builds, because the questions always come during implementation.' },
    ],
    pricing: [
      { tier: 'UX audit', range: 'NPR 30,000 – 80,000', timeline: '1 – 2 weeks', fits: 'An existing product and a prioritised list of what is losing you users.' },
      { tier: 'Landing page or small site', range: 'NPR 40,000 – 100,000', timeline: '1 – 3 weeks', fits: 'A handful of screens designed properly, with responsive behaviour specified.' },
      { tier: 'App or product design', range: 'NPR 150,000 – 500,000', timeline: '4 – 10 weeks', fits: 'Research, flows, prototype, and full interface design across the product.' },
      { tier: 'Design system', range: 'NPR 200,000 – 600,000', timeline: '6 – 12 weeks', fits: 'A component library and token set for a team that ships continuously.' },
    ],
    pricingNote:
      'We scope in screens and flows rather than in hours, so two quotes from us for the same product are comparable and neither drifts. Usability testing is priced separately because participant recruitment and incentives are a real cost, and it is the line item we most often recommend keeping.',
    relatedProjects: ['pixeryhub', 'confidia', 'the-brilliant-canvas'],
    closing: 'A path so clear it needs no signposts. Let’s design yours.',
  },
  {
    slug: 'digital-marketing',
    seoTitle: 'SEO & Digital Marketing Services in Nepal',
    seoDescription:
      'SEO and digital marketing services in Nepal. The Brilliant Ideas grows your search rankings, content, and campaigns. Honest, search-first marketing from Biratnagar and Kathmandu.',
    h1: 'SEO & digital marketing',
    h1Accent: 'in Nepal.',
    intro: [
      'The Gandharba minstrels of old carried songs from valley to valley. The best stories travelled. Today the valleys are search results and social feeds, and we make sure your story is the one that gets heard. We provide SEO and digital marketing services in Nepal that bring the right customers to your door, not just traffic to your graphs.',
      'Search engine optimisation done honestly is slow, compounding work: technical foundations that let Google read your site, content that genuinely answers what your customers are asking, and authority earned through real relationships, not bought links or keyword tricks that collapse with the next algorithm update.',
      'We practise what we sell: our own sites are built search-first, with structured data, performance budgets, and content strategy baked into the code. When we optimise your business, we bring the engineer’s toolkit and the storyteller’s ear together.',
    ],
    deliverables: [
      { title: 'SEO audits & technical SEO', text: 'A full crawl of your site covering speed, indexing, structured data, and mobile experience, with a prioritised, plain-language fix list.' },
      { title: 'Local SEO', text: 'Google Business Profiles, local citations, and location pages that put you on the map when customers search nearby.' },
      { title: 'Content strategy & writing', text: 'Blog posts, service pages, and guides that answer what your customers actually search for, in a voice that sounds like you.' },
      { title: 'Keyword research', text: 'Finding the searches with real buying intent behind them, in both English and Nepali, before a word is written.' },
      { title: 'Social media campaigns', text: 'Content calendars and campaigns for the platforms where your audience actually spends time.' },
      { title: 'Analytics & reporting', text: 'Clear monthly reports on rankings, traffic, and leads: what moved, why, and what we’re doing next.' },
    ],
    whyUs: [
      { title: 'Engineers and storytellers', text: 'Technical SEO needs a developer’s hands; content needs a writer’s ear. We have both under one roof.' },
      { title: 'No dark arts', text: 'No bought backlinks, no keyword stuffing, no tricks that work until they catastrophically don’t. We build rankings that survive algorithm updates.' },
      { title: 'Honest timelines', text: 'SEO compounds the way a long trek gains altitude: steadily. We’ll tell you what to expect at month one, three, and six.' },
      { title: 'Nepal-market fluency', text: 'We know how Nepali customers search, in which language, and on which devices, and how to reach the diaspora abroad.' },
    ],
    faqs: [
      { q: 'How long does SEO take to show results?', a: 'For most sites, meaningful movement takes 3–6 months, with compounding gains after that. Anyone promising page one in two weeks is selling something that will hurt you later. We show progress monthly so you can watch the climb.' },
      { q: 'What do SEO services cost in Nepal?', a: 'We offer one-time audits, project-based work (like fixing a site’s technical SEO), and monthly retainers for ongoing content and growth. Each is quoted clearly up front.' },
      { q: 'Do you handle social media marketing too?', a: 'Yes: strategy, content calendars, creative design, and campaign management, coordinated with your SEO so every channel tells the same story.' },
      { q: 'Can you do SEO for e-commerce sites?', a: 'Yes. Product page optimisation, category structure, review schema, and content that captures buyers at every stage of the search journey.' },
      { q: 'Will you explain what you’re actually doing?', a: 'Always. Every report is written in plain language: what changed, why it matters, and what happens next. No jargon fog, no mystery invoices.' },
      { q: 'Can you guarantee a number-one ranking?', a: 'No, and neither can anyone else. Google does not sell or promise positions, so a guarantee is either meaningless or it is a bet on tactics that eventually cost you the site. What we will commit to is a specific list of work, a monthly report you can audit, and a candid assessment of whether the query you want is realistically winnable at your budget.' },
      { q: 'What is the difference between SEO and Google Ads?', a: 'Ads buy attention immediately and stop the day you stop paying. SEO earns it slowly and keeps compounding. For a new business with something to sell this month, Ads are usually the honest answer while SEO builds underneath. Running both is the strongest position, because the search terms Ads prove are profitable are exactly the ones worth writing pages for.' },
      { q: 'Do you work on Google Business Profile and local listings?', a: 'Yes, and for most Nepali businesses with a location it is the highest-return work available. Category selection, complete service listings, photographs, review generation, and consistent name, address, and phone details across local directories and chambers. It is unglamorous data entry that regularly outperforms months of content.' },
      { q: 'What happens if we stop the retainer?', a: 'You keep everything: the pages, the technical fixes, the listings, and the rankings they have earned. Nothing is switched off, which is the honest difference between SEO and advertising. What stops is new content and the ongoing work, so positions typically hold for a while and then slowly erode as competitors keep publishing.' },
    ],
    process: [
      { step: 'Technical audit', text: 'A full crawl first, because content work on a site Google cannot properly read is money spent twice. You get a prioritised fix list in plain language, whether or not we do the fixing.' },
      { step: 'Keyword & intent mapping', text: 'Which queries actually carry buying intent, across English, Romanized Nepali, and Devanagari, then one target page assigned per query cluster so your own pages stop competing with each other.' },
      { step: 'Fix the foundations', text: 'Redirects, canonicals, titles, structured data, sitemaps, and speed. This work is finite and permanent, and it is where the first visible movement almost always comes from.' },
      { step: 'Local presence', text: 'Google Business Profile completed properly, local citations made consistent, and a review habit your team can sustain without being nagged.' },
      { step: 'Content, on a schedule', text: 'Service pages and guides written against the mapped queries. Publishing consistently matters more than publishing often, and both matter more than publishing cleverly.' },
      { step: 'Report & adjust', text: 'A monthly report on what moved, what did not, and what changes next. Written to be argued with rather than admired.' },
    ],
    pricing: [
      { tier: 'Technical audit', range: 'NPR 30,000 – 80,000', timeline: '1 – 2 weeks', fits: 'A one-off, prioritised diagnosis you can act on with any developer.' },
      { tier: 'Audit & fix', range: 'NPR 60,000 – 200,000', timeline: '3 – 6 weeks', fits: 'We find the problems and then implement the fixes ourselves.' },
      { tier: 'Growth retainer', range: 'NPR 25,000 – 80,000 / month', timeline: 'Ongoing, 6 months minimum', fits: 'Content, local SEO, link earning, and reporting. Where compounding actually happens.' },
      { tier: 'Social & campaigns', range: 'NPR 20,000 – 60,000 / month', timeline: 'Ongoing', fits: 'Content calendars and paid campaigns, coordinated with the search work.' },
    ],
    pricingNote:
      'We ask for six months on retainers, not to lock you in but because anything shorter cannot honestly be judged: a new page typically takes one to three months just to settle at its real position. Ad spend is separate and paid directly to the platform, never through us.',
    relatedProjects: ['nepalinest', 'nepaler', 'pixeryhub'],
    closing: 'Your story deserves to travel. Let’s carry it to every valley.',
  },
  {
    slug: 'software-development',
    seoTitle: 'Custom Software Development in Nepal',
    seoDescription:
      'Custom software development in Nepal: APIs, dashboards, business systems, and e-commerce platforms built to scale. The Brilliant Ideas, a software company in Biratnagar and Kathmandu.',
    h1: 'Custom software development',
    h1Accent: 'built to stand for ages.',
    intro: [
      'The mountains endure because their foundations run deep. We build custom software in Nepal the same way, engineering systems your business can stand on for years: APIs, dashboards, internal tools, and platforms ready for the day your ambitions get bigger.',
      'Off-the-shelf software makes you work its way. Custom software works yours. Whether it’s a booking system shaped around how your team actually operates, a dashboard that finally shows all your numbers in one place, or the backend for a product serving thousands of users, we design and build it clean, documented, and ready to grow.',
      'As a software company in Nepal with our own products in production, serving real users with real uptime and real stakes, we engineer for the long trail: secure by default, tested before launch, and maintainable by whoever comes after us, not just by us.',
    ],
    deliverables: [
      { title: 'Custom business systems', text: 'Inventory, booking, billing, HR: software shaped precisely around how your organisation works.' },
      { title: 'APIs & backends', text: 'Robust, documented APIs that power your apps and connect your services, built to handle growth.' },
      { title: 'Dashboards & admin panels', text: 'Every number that matters, in one clear view, with the controls your team needs to act on it.' },
      { title: 'E-commerce platforms', text: 'Full commerce systems with catalogues, payments, and order management, like our NepaliNest platform.' },
      { title: 'System integration', text: 'Making your existing tools finally talk to each other: payments, accounting, messaging, and more.' },
      { title: 'Maintenance & scaling', text: 'Monitoring, security updates, and performance work that keeps your software strong as usage climbs.' },
    ],
    whyUs: [
      { title: 'Products in production', text: 'We run our own platforms with real users. We know what 2 a.m. reliability actually requires, and we build for it.' },
      { title: 'Built to be inherited', text: 'Clean code, documentation, and sensible architecture, so your software is never held hostage by its own complexity, or by us.' },
      { title: 'Security by default', text: 'Authentication, data protection, and careful handling of what your users trust you with, from the first commit.' },
      { title: 'One team, whole stack', text: 'Design, frontend, backend, and infrastructure under one roof. No coordination gaps for problems to hide in.' },
    ],
    faqs: [
      { q: 'What does custom software development cost in Nepal?', a: 'Custom software is scoped feature by feature, so costs vary widely, but Nepal-based development makes world-class engineering remarkably accessible. We quote transparently after understanding your workflow, with no surprise line items.' },
      { q: 'Custom software or off-the-shelf: which do I need?', a: 'If an existing tool fits 90% of your workflow, buy it, and we will tell you so honestly. Custom makes sense when your process is your advantage, when subscriptions are bleeding you, or when nothing on the market fits how you actually work.' },
      { q: 'How do you handle security and data privacy?', a: 'Security is part of the architecture, not an add-on: encrypted data, proper authentication, access controls, and careful API design. We treat your users’ data the way we treat our own products’.' },
      { q: 'Can you take over or fix an existing system?', a: 'Yes. We audit inherited codebases, stabilise what’s fragile, document what’s mysterious, and then improve from solid ground.' },
      { q: 'Do you provide support after delivery?', a: 'Always. Software is a living thing, so we offer maintenance plans covering monitoring, updates, fixes, and new features as your needs grow.' },
      { q: 'What technologies do you build with?', a: 'TypeScript across the stack, with Next.js and React on the front end, Node.js or Python behind it, and PostgreSQL for anything relational. Deployed on managed infrastructure rather than a server nobody remembers how to rebuild. These are deliberately mainstream choices: the point is that you can hire someone else who knows them, which is the real test of a technology decision.' },
      { q: 'What happens if we stop working together?', a: 'You keep the repository, the documentation, the infrastructure accounts, and the credentials, because they were yours throughout. We write a handover document and we will brief the incoming team. Any agency that cannot answer this question comfortably is describing a dependency rather than a partnership.' },
      { q: 'How do you handle changes to the scope mid-project?', a: 'Openly, and with a number attached before anything is built. Requirements genuinely change as people see the software working, and pretending otherwise is how projects go wrong. What we will not do is absorb changes silently and then present a surprise invoice, or build something we know is wrong because it was in the original document.' },
      { q: 'Can you integrate with the systems we already use?', a: 'Usually, yes. Payment gateways, accounting packages, inventory systems, SMS gateways, and CRMs are routine work. The honest caveat is that integrations are only as reliable as the API on the other side, and some local systems have none, in which case we are looking at file exchange or screen automation and should say so before quoting.' },
    ],
    process: [
      { step: 'Map the actual workflow', text: 'We sit with the people who will use the thing and watch how the work happens now, including the spreadsheet nobody mentioned. This is where most of the real requirements live.' },
      { step: 'Specification & architecture', text: 'A written spec you can read without being technical, plus the data model and architecture decisions. Cheaper to argue with a document than with a codebase.' },
      { step: 'Phase one, deliberately small', text: 'The narrowest slice that is genuinely useful, in production, with real users. Everything after that is informed by how people actually behave rather than how we predicted they would.' },
      { step: 'Iterate in two-week cycles', text: 'Working software you can log into every fortnight. Priorities get reordered as reality arrives, which it always does.' },
      { step: 'Hardening', text: 'Security review, load testing, backups tested by actually restoring them, monitoring, and alerting. The unglamorous work that decides whether the system survives its second year.' },
      { step: 'Handover & maintenance', text: 'Documentation, a trained admin on your side, and every credential in your name. Then a maintenance plan if you want one, and a clean exit if you do not.' },
    ],
    pricing: [
      { tier: 'Discovery & specification', range: 'NPR 60,000 – 200,000', timeline: '2 – 4 weeks', fits: 'A costed, buildable spec you own, and can take to any developer including us.' },
      { tier: 'Internal tool or dashboard', range: 'NPR 300,000 – 900,000', timeline: '6 – 12 weeks', fits: 'One workflow replaced properly: inventory, billing, bookings, reporting.' },
      { tier: 'Business platform', range: 'NPR 900,000 – 3,000,000', timeline: '3 – 8 months', fits: 'Multiple roles, integrations, and processes in one system.' },
      { tier: 'Ongoing maintenance', range: 'NPR 15,000 – 100,000 / month', timeline: 'Ongoing', fits: 'Monitoring, security patching, backups, and a fixed allowance for small changes.' },
    ],
    pricingNote:
      'Custom software is the one service where we genuinely recommend starting with the discovery phase alone. You come out of it owning a specification and a real number, free to build it with us or with anyone. A fixed quote given before that work exists is a guess, and guesses on projects this size are how both sides end up unhappy.',
    relatedProjects: ['nepalinest', 'confidia', 'the-brilliant-canvas'],
    closing: 'Foundations like the mountains. Let’s build something that lasts.',
  },
];

export function getServiceDetail(slug: string): ServiceDetail | undefined {
  return SERVICE_DETAILS.find((s) => s.slug === slug);
}
