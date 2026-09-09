// Long-form content for the /blog and /blog/[slug] pages.
//
// The July redesign dropped the old blog, but two of those URLs were still the
// site's second- and ninth-biggest sources of impressions in Search Console
// while returning 404. This rebuilds the journal in the current design system:
// fewer posts, each written deep enough to actually answer the query, with the
// slugs Google already knows kept exactly as they were.
//
// Structured rather than stored as HTML strings (the old implementation's
// approach) so the article page renders with the site's own type and card
// treatments instead of a second, competing set of styles.

/** One block inside a section. Mirrors the shapes the article page can render. */
export type Block =
  | { kind: 'p'; text: string }
  | { kind: 'h3'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'steps'; items: string[] }
  | { kind: 'note'; title: string; text: string }
  | { kind: 'table'; head: string[]; rows: string[][] };

export type BlogSection = {
  /** H2 — the anchor text in the contents rail, so keep it scannable */
  h: string;
  /** slug for the in-page anchor */
  id: string;
  body: Block[];
};

export type BlogPost = {
  slug: string;
  /** on-page H1 lead */
  h1: string;
  /** the italic accent line inside the H1, as on every other page */
  h1Accent: string;
  /** <title> — keyword first, brand comes from the layout template */
  seoTitle: string;
  seoDescription: string;
  /** listing-card summary */
  excerpt: string;
  category: string;
  /** Devanagari accent for the chapter marker */
  ne: string;
  author: string;
  authorRole: string;
  published: string;
  updated: string;
  readTime: string;
  /** must be a transparent cutout, like every other hero on the site */
  image: string;
  imageAlt: string;
  keywords: string[];
  /** first paragraph doubles as the hero standfirst */
  intro: string[];
  sections: BlogSection[];
  faqs: { q: string; a: string }[];
  /** service slugs from shared/data/site.ts to cross-link as the commercial next step */
  relatedServices: string[];
  closing: string;
};

export const POSTS: BlogPost[] = [
  {
    slug: 'seo-guide-nepali-businesses',
    h1: 'The complete SEO guide',
    h1Accent: 'for Nepali businesses.',
    seoTitle: 'SEO Guide for Nepali Businesses',
    seoDescription:
      'A practical SEO guide for businesses in Nepal: Google Business Profile, bilingual keyword research, technical fixes, local citations, and how to read Search Console. Written by The Brilliant Ideas.',
    excerpt:
      'Most Nepali businesses lose search traffic to the same five fixable problems. Here is the order we work through them, and why local search matters more here than almost anywhere else.',
    category: 'SEO',
    ne: 'खोज',
    author: 'The Brilliant Ideas',
    authorRole: 'Digital agency in Biratnagar and Kathmandu',
    published: '2026-01-06',
    updated: '2026-08-24',
    readTime: '14 min read',
    image: '/image-story/prayer-wheel.webp',
    imageAlt:
      'A watercolour of a row of engraved copper prayer wheels, worn bright by the hands that turn them each day',
    keywords: [
      'SEO Nepal',
      'SEO services Nepal',
      'local SEO Nepal',
      'Google Business Profile Nepal',
      'digital marketing Nepal',
      'search engine optimization Kathmandu',
      'SEO Biratnagar',
    ],
    intro: [
      'A prayer wheel does nothing on the first turn. It works because the same hand comes back to it every morning for years. Search is the same kind of instrument: almost nothing you do in week one shows up in week one, and almost everything you do consistently for six months compounds into traffic you stop having to pay for.',
      'This guide is the order we actually work in when a Nepali business asks us why nobody finds them on Google. It is deliberately unglamorous. There is no trick here, and anyone selling you one is selling you a penalty.',
    ],
    sections: [
      {
        h: 'Why local search decides more here than elsewhere',
        id: 'why-local',
        body: [
          {
            kind: 'p',
            text: 'Nepal’s commercial web is small and shallow. In most Western markets, ranking for “accountant” means fighting past a decade of established sites, directories, and content farms. In Nepal, the first page for a great many commercial queries is still a mix of Facebook pages, a Wix site from 2019, and two listings nobody maintains. That is not an insult to the market, it is an opportunity: the bar to reach page one is genuinely low, and it will not stay low.',
          },
          {
            kind: 'p',
            text: 'It also means the shape of the opportunity is local rather than national. Very few people in Nepal search for “interior designer”. They search for “interior designer in Lalitpur”, or they search for “interior designer” on a phone in Lalitpur and Google adds the location for them. Those two paths land on the same result set, and both are won mostly by signals that have nothing to do with your website’s copy.',
          },
          {
            kind: 'note',
            title: 'The order that matters',
            text: 'If you only ever do three things: claim and fill out your Google Business Profile, make sure your site loads fast on a mid-range Android phone, and write one honest page per service you sell. That is the majority of the available gain, and most businesses have done none of the three.',
          },
        ],
      },
      {
        h: 'Google Business Profile is the highest-return hour you will spend',
        id: 'google-business-profile',
        body: [
          {
            kind: 'p',
            text: 'For any business with a physical address or a service area, the map pack sits above the normal results. It is also the one ranking surface you control almost entirely through data entry rather than through competing on authority. We have watched businesses go from invisible to receiving direct calls inside three weeks on this alone.',
          },
          { kind: 'h3', text: 'What to fill in, in order' },
          {
            kind: 'steps',
            items: [
              'Claim the listing at business.google.com and complete the postcard or phone verification. Do not skip this because an unverified listing exists: an unclaimed listing can be edited by anyone.',
              'Set the primary category precisely. “Web designer” and “Advertising agency” surface for very different queries, and the primary category carries far more weight than the secondary ones.',
              'Write the full address the way Nepal Post and the locals both write it, including the tole or chowk. Consistency with how the address appears elsewhere online matters more than any particular format.',
              'Add a local phone number that a person answers. A Viber-only number or a number that rings out will cost you the enquiry after the ranking has already done its job.',
              'Upload at least ten real photographs: the storefront from the street, the interior, the team, the work. Stock imagery is obvious and it suppresses engagement.',
              'Fill in opening hours and keep them accurate through Dashain and Tihar. Google surfaces holiday-hour prompts, and answering them is a small freshness signal.',
              'Add your services or products as individual entries rather than one paragraph. Each becomes matchable text.',
            ],
          },
          { kind: 'h3', text: 'Reviews, honestly' },
          {
            kind: 'p',
            text: 'Review count and recency both feed local ranking, and review text is matched against queries. A review that says “they rebuilt our restaurant’s website and set up online ordering” helps you rank for restaurant website work in a way that your own copy cannot. Ask every satisfied client, in person or over a message, with a direct link to the review form. Never buy reviews: bought reviews arrive in clusters from unrelated accounts, Google is good at spotting the pattern, and the recovery from a filtered listing costs more than the reviews were worth.',
          },
          {
            kind: 'p',
            text: 'Reply to all of them, including the bad ones, without arguing. A calm, specific reply to a one-star review reads well to the next hundred people who see it, which is the actual audience.',
          },
        ],
      },
      {
        h: 'Keyword research when your customers search in two languages',
        id: 'bilingual-keywords',
        body: [
          {
            kind: 'p',
            text: 'This is the part generic SEO advice gets wrong about Nepal. Your customers search across three overlapping registers, and they use different ones for different intents.',
          },
          {
            kind: 'table',
            head: ['How they type it', 'Example', 'What it usually means'],
            rows: [
              ['English', 'web design company in Nepal', 'Research and comparison, often B2B, often on a desktop'],
              ['Romanized Nepali', 'sasto website banaune', 'Price-led, informal, almost always mobile'],
              ['Devanagari', 'वेबसाइट बनाउने', 'Growing fast, especially through voice search and Android keyboards'],
            ],
          },
          {
            kind: 'p',
            text: 'Most Nepali businesses optimise only for the first row, then wonder why their traffic is thin. The second and third rows have far less competition, and Romanized Nepali in particular is nearly unclaimed for most trades. You do not need a separate Nepali site to capture it. A single naturally written paragraph using the phrasing your customers actually use, plus an FAQ answered in that phrasing, is usually enough.',
          },
          { kind: 'h3', text: 'Finding the phrases without paying for a tool' },
          {
            kind: 'list',
            items: [
              'Type the start of a query into Google on a phone in Nepal and read the autocomplete suggestions. Those are real query volumes, not estimates.',
              'Scroll to “People also ask” and “Related searches”. Each of those is a section heading you could write.',
              'Read the questions people actually ask you on Facebook, Viber, and the phone, then use their exact wording. Nobody asks for a “bespoke digital solution”.',
              'Open Search Console’s Queries tab, sort by impressions, and look for anything with impressions and no clicks. Those are queries where Google already thinks you are relevant and your title is not winning the click.',
              'Google Keyword Planner is free with any Ads account and its Nepal data, while coarse, is better than guessing.',
            ],
          },
        ],
      },
      {
        h: 'The technical floor you have to clear',
        id: 'technical',
        body: [
          {
            kind: 'p',
            text: 'Technical SEO does not make a bad site rank. It stops a good site from being held back, which is a different and more modest claim than most agencies make. The list is short and finite, and once it is done it stays done.',
          },
          {
            kind: 'list',
            items: [
              'One canonical hostname. Pick either example.com or www.example.com and 301 the other to it. Serving both at status 200 splits your signals across two sites, and it is the single most common misconfiguration we find.',
              'HTTPS everywhere, with no mixed-content warnings.',
              'A unique title and meta description on every page. Not a template with the business name repeated: the title is the advert, and it decides your click-through rate at whatever position you have earned.',
              'One H1 per page, describing that page rather than the company.',
              'A sitemap.xml submitted in Search Console, and a robots.txt that points to it.',
              'Real HTML that exists before JavaScript runs. If your site renders its content client-side only, assume the crawler sees an empty shell.',
              'Structured data for what you are: LocalBusiness or ProfessionalService with your address and geo coordinates, plus FAQPage where you genuinely have FAQs.',
              'No 404s on URLs that used to rank. When you redesign, map every old URL to its closest replacement with a 301. Deleting a page that had traffic throws away everything it had earned.',
            ],
          },
          { kind: 'h3', text: 'Speed, measured on the phone your customer owns' },
          {
            kind: 'p',
            text: 'A site that scores well on a fibre connection in an office in Kathmandu can be unusable on 4G in Nepalgunj. Test on a mid-range Android device on mobile data, not on your laptop. The usual culprits, in the order they usually matter: uncompressed hero images, three separate font families, an embedded map or video loading on first paint, and a page-builder plugin stack shipping several hundred kilobytes of JavaScript to render text.',
          },
          {
            kind: 'p',
            text: 'Serve images as WebP or AVIF at the size they are actually displayed. Load anything below the fold lazily. Self-host or subset your fonts. Those four changes usually take a site from a failing Core Web Vitals assessment to a passing one without touching the design.',
          },
        ],
      },
      {
        h: 'Content: one page per thing you sell',
        id: 'content',
        body: [
          {
            kind: 'p',
            text: 'The most common structural mistake we see is a single Services page listing eight services in eight sentences. That page competes with itself. It cannot rank for “branding agency in Nepal” and “custom software development Nepal” at once, because it does not say enough about either to be the best answer to either.',
          },
          {
            kind: 'p',
            text: 'Split it. One page per service, each one answering the questions a buyer actually has: what exactly you deliver, what it costs or how pricing works, how long it takes, what you need from them, and proof that you have done it before. That is not padding, it is the information the enquiry email would have asked for anyway.',
          },
          { kind: 'h3', text: 'What a page that earns its ranking contains' },
          {
            kind: 'list',
            items: [
              'A specific H1 that names the service and the place, not a slogan.',
              'An opening paragraph that would make sense to someone who arrived from a search result and knows nothing about you.',
              'The deliverables, itemised. Vagueness reads as inexperience to buyers and gives Google nothing to match.',
              'Honest pricing signals. Even a range, or “projects typically start at”, outperforms silence, and it filters out enquiries you did not want.',
              'Three to six real questions with real answers, marked up as FAQPage.',
              'Links to work you have done in that service, and links to your related services.',
            ],
          },
          {
            kind: 'note',
            title: 'On writing volume',
            text: 'Length is not a ranking factor, but thoroughness correlates with it because thorough pages answer more queries. A 300-word service page almost never outranks a 1,200-word one that covers the same ground properly. Write until the buyer’s questions are answered, then stop.',
          },
        ],
      },
      {
        h: 'Links and citations you can realistically get in Nepal',
        id: 'links',
        body: [
          {
            kind: 'p',
            text: 'Link building advice written for the US market is mostly useless here, because the tactics assume a dense ecosystem of niche blogs and journalists taking pitches. Nepal has a thinner web, but it has its own routes, and they are less contested.',
          },
          {
            kind: 'list',
            items: [
              'Local directories and chambers: your municipality’s business listing, the Federation of Nepalese Chambers of Commerce and Industry, your district chamber, and industry associations. These are citations more than links, and consistency of your name, address, and phone across them is what feeds local ranking.',
              'Nepali news and trade press. Tech and business outlets here run genuinely useful contributed pieces. A single data-backed article about your sector, offered rather than pitched aggressively, is worth more than fifty directory submissions.',
              'Universities and colleges. Guest lectures, internship programmes, and sponsored student projects produce .edu.np links that are hard for competitors to replicate.',
              'Your own clients. If you built it, ask for a credit link in the footer. Most will agree, and it is the most natural relevance signal available to an agency.',
              'Events and sponsorships. Hackathons, startup weekends, and local meetups almost always list sponsors with a link.',
              'Suppliers and partners. Many have a “where to buy” or “our partners” page and simply have not thought to add you.',
            ],
          },
          {
            kind: 'p',
            text: 'Avoid the two things sold most aggressively in this market: bulk directory submissions and paid guest posts on link farms. Both are visible to Google, both are worthless at best, and the second is an active liability.',
          },
        ],
      },
      {
        h: 'Reading Search Console without deceiving yourself',
        id: 'measuring',
        body: [
          {
            kind: 'p',
            text: 'Search Console is the only free source of truth about how you appear in Google, and four numbers on the Performance report tell you almost everything. What matters is which of them is broken, because each one points at a different fix.',
          },
          {
            kind: 'table',
            head: ['Symptom', 'What it means', 'What to do'],
            rows: [
              ['Impressions low, position poor', 'You are not considered a serious candidate for anything', 'Content and relevance: more pages, deeper pages'],
              ['Impressions rising, clicks flat', 'You are being shown but not chosen', 'Rewrite titles and descriptions for the queries you are appearing on'],
              ['Position good, clicks low', 'Your snippet is losing to the ones around it', 'Titles, and add structured data so your result is richer'],
              ['Impressions on pages that 404', 'Google is still offering URLs you deleted', 'Restore the page or 301 it to the closest match'],
            ],
          },
          {
            kind: 'p',
            text: 'Two habits worth forming. First, read the Queries tab more often than the totals: the totals move slowly and tell you nothing actionable, while the queries tell you what Google currently thinks you are. Second, check the Pages report under Indexing for anything excluded. A page that is not indexed cannot rank, and the reason given is usually specific and fixable.',
          },
          {
            kind: 'p',
            text: 'Set your expectations against the timescale rather than the effort. Technical fixes can show up within a fortnight. A new page typically takes one to three months to settle at its real position. Local ranking changes from a Business Profile can move in weeks. Nothing about search rewards impatience, and the businesses that win here are simply the ones still doing it in month nine.',
          },
        ],
      },
      {
        h: 'The mistakes we are called in to undo',
        id: 'mistakes',
        body: [
          {
            kind: 'list',
            items: [
              'Redesigning the site without redirecting the old URLs. This is the most expensive mistake on the list and the easiest to avoid. Every page that had traffic needs a 301 to its replacement before launch, not after.',
              'Serving the site on both www and non-www with no redirect, so every signal is split in half.',
              'Keyword stuffing the footer with “web design Nepal Kathmandu Pokhara Biratnagar Chitwan”. It has not worked since roughly 2011 and it makes the site look cheap.',
              'One Services page trying to rank for eight services.',
              'Hiding the phone number and address behind a contact form. For local search these are ranking signals, not just conveniences.',
              'Blocking the site in robots.txt after a staging deployment and never noticing.',
              'Buying reviews, buying links, or hiring anyone who guarantees a number-one ranking. Nobody can guarantee that, and the only way to appear to is with tactics that eventually cost you the site.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'How long does SEO take to work in Nepal?',
        a: 'Technical fixes can register within two weeks. New or rewritten pages usually take one to three months to reach their real position. Local map-pack changes driven by a Google Business Profile often move fastest, sometimes inside a month. Meaningful, compounding growth is a six to twelve month project, and the market here is uncompetitive enough that consistency beats cleverness.',
      },
      {
        q: 'How much does SEO cost in Nepal?',
        a: 'A one-off technical audit and fix typically runs from NPR 40,000 to 100,000 depending on the size of the site. Ongoing monthly retainers covering content, local listings, and reporting generally sit between NPR 25,000 and 80,000 a month. Be sceptical of anything much below that: it usually means automated directory submissions rather than work.',
      },
      {
        q: 'Do I need a Nepali-language version of my website?',
        a: 'Usually not, and a badly translated second version can do more harm than good. What you do need is content that uses the phrasing your customers actually type, which for many trades means Romanized Nepali terms appearing naturally in your English pages and FAQs. If you genuinely serve a Nepali-reading audience for whom English is a barrier, then build a proper localised version with hreflang, not a machine translation.',
      },
      {
        q: 'Is Google Business Profile worth it if I have no shopfront?',
        a: 'Yes. Register as a service-area business, which lets you define the districts you serve without publishing a street address. You still get the map pack, the reviews, and the messaging, which for most service businesses is where the enquiries come from.',
      },
      {
        q: 'Can I do this myself or do I need an agency?',
        a: 'The Business Profile, the reviews, and the honest service pages you can absolutely do yourself, and they are most of the value. What usually needs help is the technical layer and the redesign migration, because the failure modes there are invisible until traffic has already gone.',
      },
    ],
    relatedServices: ['digital-marketing', 'web-design-development'],
    closing: 'Search rewards the hand that comes back. Let’s turn the wheel together.',
  },
  {
    slug: 'website-cost-nepal',
    h1: 'What a website actually costs',
    h1Accent: 'in Nepal.',
    seoTitle: 'How Much Does a Website Cost in Nepal?',
    seoDescription:
      'Honest website pricing in Nepal: real cost ranges for business sites, e-commerce, and web apps, what drives the price, the annual running costs nobody mentions, and how to compare quotes.',
    excerpt:
      'Almost nobody in this market will give you a number before a meeting. Here are the actual ranges, what moves them, and the running costs that rarely appear on a quote.',
    category: 'Pricing',
    ne: 'लागत',
    author: 'The Brilliant Ideas',
    authorRole: 'Digital agency in Biratnagar and Kathmandu',
    published: '2026-08-24',
    updated: '2026-08-24',
    readTime: '11 min read',
    image: '/image-story/bamboo-basket.webp',
    imageAlt:
      'A watercolour of a craftsman weaving a bamboo doko basket, the load it will carry already decided by how tightly each strand is placed',
    keywords: [
      'website cost Nepal',
      'website price Nepal',
      'web design cost Nepal',
      'e-commerce website cost Nepal',
      'website development price Kathmandu',
      'how much does a website cost in Nepal',
    ],
    intro: [
      'A doko holds exactly as much as the weaving allows. You can see, before anything is loaded into it, whether it was made to carry a harvest or to look reasonable in a shop window. Websites are priced the same way and judged the same way, and the difference is almost never visible in the quote.',
      'This page exists because the honest answer to “how much does a website cost in Nepal” is a range, and almost nobody in this market will give you one before a meeting. Here is ours, along with the reasoning, so you can walk into any conversation knowing whether you are being quoted fairly.',
    ],
    sections: [
      {
        h: 'Why nobody publishes prices',
        id: 'why-no-prices',
        body: [
          {
            kind: 'p',
            text: 'Three reasons, two of them legitimate. The first is that scope genuinely varies by an order of magnitude: “a website” covers a five-page brochure site and a booking platform with payments and inventory. The second is that agencies price partly on the client, and publishing a number removes that flexibility. The third is that a vague quote is easier to inflate later through change requests.',
          },
          {
            kind: 'p',
            text: 'The first reason is real, so what follows is banded by project type rather than given as a single figure. The other two are why we would rather tell you up front and lose the enquiries where we are the wrong fit.',
          },
        ],
      },
      {
        h: 'What actually drives the number',
        id: 'cost-drivers',
        body: [
          {
            kind: 'p',
            text: 'Almost all of the variance in a web project quote comes from six things. Understanding them lets you move the price deliberately instead of negotiating blind.',
          },
          {
            kind: 'list',
            items: [
              'Page count, but only up to a point. Twelve pages that share three templates cost barely more than eight. Twelve pages that each need their own layout cost roughly twelve times one.',
              'Whether the design is original or adapted. A custom design starts with research, wireframes, and revisions. A well-chosen template skips most of that, and for a great many businesses that is the right trade.',
              'Content. Who writes the words and sources the photographs is the single most common cause of both budget overrun and delay. If it is us, that is real work and it belongs on the quote. If it is you, the project needs a date by which it arrives.',
              'Integrations. Payments through eSewa, Khalti, or Fonepay, a delivery partner, an accounting system, a CRM, an SMS gateway. Each one is a discrete piece of engineering with its own testing and its own failure modes.',
              'Whether anyone logs in. The moment a site has accounts, roles, or a dashboard, it stops being a website and becomes an application. This is the largest single step change in cost on the list.',
              'Admin control. A site whose text you can edit yourself costs more to build than one where you email us for changes, and less to own. Which is cheaper depends entirely on how often you change things.',
            ],
          },
          {
            kind: 'note',
            title: 'The cheapest lever is the one people never pull',
            text: 'Reducing the number of unique page layouts cuts cost faster than cutting pages, features, or quality. Two well-designed templates used across ten pages will look more coherent than ten bespoke ones, and cost a fraction.',
          },
        ],
      },
      {
        h: 'Real ranges, by what you are actually building',
        id: 'ranges',
        body: [
          {
            kind: 'p',
            text: 'These are the bands we see across the Nepali market for work done properly, by a team that will still answer the phone in a year. Prices below these bands exist and sometimes make sense; the section after this one covers what you give up.',
          },
          {
            kind: 'table',
            head: ['What you are building', 'Typical range (NPR)', 'Typical timeline'],
            rows: [
              ['One-page site or campaign landing page', '25,000 – 60,000', '1 – 2 weeks'],
              ['Business site, 5 to 8 pages, template-based', '50,000 – 120,000', '2 – 4 weeks'],
              ['Business site, custom design, CMS-editable', '120,000 – 350,000', '4 – 8 weeks'],
              ['E-commerce, up to ~100 products, local payments', '200,000 – 600,000', '6 – 12 weeks'],
              ['E-commerce, large catalogue or multi-vendor', '600,000 – 2,000,000+', '3 – 6 months'],
              ['Web application, dashboard, or booking platform', '500,000 – 3,000,000+', '3 – 9 months'],
              ['Redesign of an existing site, content retained', '80,000 – 250,000', '3 – 6 weeks'],
            ],
          },
          {
            kind: 'p',
            text: 'Two notes on reading this table. Ranges overlap because a small e-commerce build with two integrations can cost less than a content-heavy corporate site with original photography. And the timeline column is the honest constraint: a project quoted at eight weeks and demanded in three will either cost more or ship worse, and usually both.',
          },
        ],
      },
      {
        h: 'The costs that are not on the quote',
        id: 'running-costs',
        body: [
          {
            kind: 'p',
            text: 'A website is a subscription pretending to be a purchase. The build is the largest single payment and the smallest share of the ten-year cost. Budget for the following every year, from the first year.',
          },
          {
            kind: 'table',
            head: ['Item', 'Typical annual cost (NPR)', 'Notes'],
            rows: [
              ['Domain (.com)', '1,500 – 2,500', 'Register it in your own name, not the agency’s'],
              ['Domain (.com.np)', 'Free', 'Requires documentation through Mercantile'],
              ['Shared hosting', '4,000 – 12,000', 'Adequate for a brochure site, not for e-commerce'],
              ['VPS or managed hosting', '15,000 – 90,000', 'Needed once traffic or a database is real'],
              ['SSL certificate', 'Free', 'Let’s Encrypt. Do not pay for this on a normal site'],
              ['Maintenance and updates', '20,000 – 120,000', 'Security patches, backups, plugin updates, small edits'],
              ['Email hosting', '3,000 – 15,000 per user', 'Google Workspace or Zoho, per mailbox'],
            ],
          },
          {
            kind: 'p',
            text: 'The maintenance line is the one most often skipped, and skipping it is how a site that cost three lakh becomes unusable in two years. An unpatched content-management install is compromised eventually, not hypothetically, and cleaning up a defaced or blacklisted site costs more than the year of maintenance would have.',
          },
          {
            kind: 'h3',
            text: 'Own your own accounts',
          },
          {
            kind: 'p',
            text: 'Register the domain in your business’s name and keep the login. Own the hosting account, the Google Analytics property, the Search Console property, and the Business Profile. Agencies who hold these on your behalf, whether by policy or by accident, are holding the only assets in the project that genuinely appreciate. Any reputable partner will hand them over without being asked twice.',
          },
        ],
      },
      {
        h: 'What NPR 15,000 actually buys',
        id: 'cheap',
        body: [
          {
            kind: 'p',
            text: 'You will be offered a website for fifteen or twenty thousand rupees, and it is not a scam. It is a real deliverable with real limits, and for some businesses it is genuinely the correct choice. It is worth knowing precisely what the limits are.',
          },
          {
            kind: 'list',
            items: [
              'A purchased template, applied with minimal changes. Recognisable to anyone who has seen the theme before, which increasingly includes your customers.',
              'Your content pasted in, unedited. Whatever you send is what appears.',
              'A page-builder plugin stack, which typically means several hundred kilobytes of JavaScript to render text, and a Core Web Vitals assessment that fails on mobile.',
              'No structured data, generic titles, and no redirect map, so search visibility starts near zero and stays there.',
              'No maintenance, which means the install is unpatched from the month it launches.',
              'And, most often, no handover of the domain or hosting credentials.',
            ],
          },
          {
            kind: 'p',
            text: 'If you need a presence this month so that a Google search for your business name returns something you control, that is a reasonable purchase. If you expect the site to bring you customers, you are buying the wrong thing, and the rebuild in eighteen months will cost more than doing it once.',
          },
        ],
      },
      {
        h: 'How to brief so that quotes are comparable',
        id: 'briefing',
        body: [
          {
            kind: 'p',
            text: 'Most quotes are impossible to compare because each agency has silently assumed a different scope. You can fix that in a single page. Send the same page to everyone.',
          },
          {
            kind: 'steps',
            items: [
              'State what the site is for in one sentence, in terms of an outcome rather than a feature. “Take table bookings without phone calls” is a brief. “A modern, responsive website” is not.',
              'List the pages you believe you need. Being wrong is fine, it gives everyone something concrete to correct.',
              'Say explicitly who is writing the text and who is supplying photographs, and by when.',
              'Name every integration: which payment gateway, which delivery partner, which accounting or inventory system.',
              'Say whether anyone needs to log in, and what they do once they have.',
              'State who will edit the site after launch, and how often.',
              'Give your budget range. Withholding it wastes everybody’s time, and a good agency will tell you what is achievable inside it rather than quietly padding to whatever you eventually reveal.',
              'Ask each quote to itemise design, development, content, integrations, and the first year of hosting and maintenance separately.',
            ],
          },
          {
            kind: 'note',
            title: 'One question worth asking every bidder',
            text: 'Ask what happens to your existing URLs. If you have an existing site with any search traffic at all and the answer is not some version of “we map every old URL to a new one with a 301 redirect”, you are being quoted by someone who is about to delete your rankings.',
          },
        ],
      },
      {
        h: 'If the budget is fixed, spend it in this order',
        id: 'priorities',
        body: [
          {
            kind: 'p',
            text: 'Nearly every project is constrained. When ours are, this is the order we argue for, and it is deliberately unfashionable.',
          },
          {
            kind: 'steps',
            items: [
              'Speed and mobile rendering. Nothing else matters if the page does not load on a mid-range phone on mobile data.',
              'The three or four pages that carry the commercial weight, written properly. A great services page beats nine thin ones.',
              'Working contact routes: a form that actually delivers, a phone number that rings, and a visible address.',
              'Search foundations: titles, descriptions, structured data, sitemap, and the redirect map. These are cheap and permanent.',
              'The ability to edit your own content, so the site does not calcify the week we leave.',
              'Original design, animation, and photography. This is genuinely valuable and it is genuinely the thing to defer, because it is the only item on the list you can add later without rebuilding anything.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does a simple business website cost in Nepal?',
        a: 'For a five to eight page site built on a well-chosen template, with your content placed properly and search foundations in place, expect NPR 50,000 to 120,000. A custom-designed version of the same site, with a CMS you can edit yourself, generally runs NPR 120,000 to 350,000.',
      },
      {
        q: 'Why do quotes for the same website vary so much?',
        a: 'Almost always because the quotes are for different things. One assumes you supply all text and photographs, another includes copywriting and a shoot. One uses a template, another designs from scratch. One includes a year of maintenance, another does not. Ask every bidder to itemise design, development, content, integrations, and first-year hosting and maintenance separately, and the variance usually explains itself.',
      },
      {
        q: 'Is WordPress cheaper than a custom-built site?',
        a: 'Cheaper to build, often more expensive to own. WordPress gets you to launch faster and lets you hire from a much larger pool, which is a real advantage. It also needs continuous patching, and page-builder plugin stacks are the most common cause of the slow, bloated sites we are asked to rescue. For content-led sites it is frequently the right answer. For anything with accounts, transactions, or performance requirements, it usually is not.',
      },
      {
        q: 'What are the yearly running costs after launch?',
        a: 'Budget NPR 30,000 to 150,000 a year for a normal business site: domain, hosting, email, and maintenance. E-commerce sits higher because it needs real hosting and its payment integrations need testing whenever a gateway changes. The maintenance line is the one people cut, and it is the one that turns a working site into a rebuild.',
      },
      {
        q: 'Should I pay in instalments?',
        a: 'Yes, and any established agency will expect to. A typical structure is a third to begin, a third at design sign-off, and the balance at launch. Be wary of full payment up front, and equally wary of an agency willing to build everything before invoicing, because neither arrangement tends to end well for the party taking the risk.',
      },
    ],
    relatedServices: ['web-design-development', 'software-development'],
    closing: 'A fair price starts with a straight answer. Tell us what you need, and we’ll cost it honestly.',
  },
  {
    slug: 'ecommerce-development-nepal-guide',
    h1: 'Building an online store',
    h1Accent: 'in Nepal.',
    seoTitle: 'E-commerce Development in Nepal: A Practical Guide',
    seoDescription:
      'How to build an online store in Nepal: choosing a platform, integrating eSewa, Khalti and Fonepay, handling cash on delivery and logistics, and the launch checklist. From The Brilliant Ideas.',
    excerpt:
      'Selling online in Nepal is not the same problem as selling online anywhere else. Payments, delivery, and cash on delivery all behave differently, and the platform choice follows from that.',
    category: 'E-commerce',
    ne: 'व्यापार',
    author: 'The Brilliant Ideas',
    authorRole: 'Digital agency in Biratnagar and Kathmandu',
    published: '2025-12-20',
    updated: '2026-08-24',
    readTime: '13 min read',
    image: '/image-story/dhaka-band.webp',
    imageAlt:
      'A watercolour of a woven dhaka band in red, black and white, the pattern counted thread by thread',
    keywords: [
      'e-commerce development Nepal',
      'online store Nepal',
      'eSewa integration',
      'Khalti payment gateway',
      'Fonepay integration',
      'online shop Nepal',
      'e-commerce website Kathmandu',
    ],
    intro: [
      'A dhaka pattern is counted thread by thread, and a single wrong colour shows for the lifetime of the cloth. An online store is built the same way: the decisions that determine whether it works are made early, quietly, and are expensive to unpick once the thing is woven.',
      'Most e-commerce advice you will find online was written for a market with card penetration, a postal service, and one dominant delivery network. Nepal has none of those in the same form. This is the version that accounts for that.',
    ],
    sections: [
      {
        h: 'The three things that make Nepal different',
        id: 'nepal-different',
        body: [
          {
            kind: 'p',
            text: 'Before any platform conversation, three local realities shape every decision that follows. Getting these wrong is how a technically competent store fails commercially.',
          },
          { kind: 'h3', text: 'Cash on delivery is not an edge case' },
          {
            kind: 'p',
            text: 'In most Nepali categories, cash on delivery is the majority payment method, not a fallback. That has consequences well beyond a checkout option. It means you carry the cost of delivery on orders that get refused at the door, so your returns rate is a logistics problem rather than a customer-service one. It means order confirmation by phone before dispatch is standard practice, not poor service. And it means your margin model has to survive a refusal rate that in some categories reaches one order in five.',
          },
          { kind: 'h3', text: 'Wallets, not cards' },
          {
            kind: 'p',
            text: 'eSewa, Khalti, IME Pay, and Fonepay together account for far more digital transactions than card payments do. Building a checkout that leads with a card form and buries the wallets is a straightforward way to lose conversions. Lead with what people use.',
          },
          { kind: 'h3', text: 'Addresses are descriptive, not structured' },
          {
            kind: 'p',
            text: 'A Nepali delivery address is frequently a landmark and a phone number rather than a house number and a postcode. A checkout that demands a rigid structured address, or validates a postcode, will simply fail. Take a free-text address field, require a phone number, and make the landmark field prominent, because that is the field the rider will actually use.',
          },
        ],
      },
      {
        h: 'Choosing a platform',
        id: 'platform',
        body: [
          {
            kind: 'p',
            text: 'There are four realistic routes, and the correct one depends far more on your catalogue size and payment needs than on anybody’s technology preference.',
          },
          {
            kind: 'table',
            head: ['Route', 'Best for', 'The catch'],
            rows: [
              ['WooCommerce on WordPress', 'Small to medium catalogues, tight budgets, local payment plugins', 'Slows down badly as products and plugins accumulate; needs real hosting and constant patching'],
              ['Shopify', 'Fast launch, reliable checkout, selling abroad', 'Local gateway support is thin, monthly cost is in USD, and customising the checkout is restricted'],
              ['Custom build (Next.js with a headless commerce layer)', 'Large catalogues, unusual logic, real performance needs, multi-vendor', 'Highest upfront cost and needs a team who will still be reachable next year'],
              ['Marketplace only (Daraz, SastoDeal, social selling)', 'Testing demand before investing anything', 'You rent the customer relationship and compete on price alone'],
            ],
          },
          {
            kind: 'note',
            title: 'The honest recommendation',
            text: 'If you are unproven, start on a marketplace or on Instagram and Facebook with manual order taking. Prove that people want the product before spending six lakh on a platform. Nearly every failed store we have been asked to rescue was built before demand existed.',
          },
          {
            kind: 'p',
            text: 'If you are already selling and the manual process is the bottleneck, that is the moment a real store pays for itself. For most businesses at that stage WooCommerce is the pragmatic choice, and it stops being the right one at roughly the point where you have a few thousand products, several thousand daily visitors, or logic that no plugin models.',
          },
        ],
      },
      {
        h: 'Payment integration, in practice',
        id: 'payments',
        body: [
          {
            kind: 'p',
            text: 'Each gateway is its own small project: a merchant application, a sandbox, a signature scheme, and a set of failure cases to handle. Budget for them individually rather than as one line item called “payments”.',
          },
          {
            kind: 'list',
            items: [
              'eSewa. The widest consumer reach in Nepal. Merchant registration requires business registration documents and a PAN or VAT certificate. Integration is a redirect flow with a hashed signature, plus a verification call you must make server-side before you treat an order as paid.',
              'Khalti. Strong with younger urban customers and a noticeably better developer experience. Similar documentation requirements, a cleaner API, and a proper sandbox.',
              'Fonepay. Reaches customers through their own bank apps rather than a separate wallet, which broadens who can pay you. Onboarding usually goes through your bank.',
              'Connect IPS. Direct bank transfer, useful for higher-value orders where wallet limits become a constraint.',
              'International cards. Realistically this means Stripe or PayPal through a foreign entity, or a local acquirer with materially higher fees. If you sell to the diaspora, this is worth the trouble; if you do not, it usually is not.',
            ],
          },
          { kind: 'h3', text: 'The two mistakes that cost real money' },
          {
            kind: 'p',
            text: 'First: trusting the browser. Every gateway returns the customer to your site with a success parameter, and every one of those parameters can be forged by hand. An order must only be marked paid after your server has independently verified the transaction with the gateway’s verification endpoint. This is the single most common security defect we find in Nepali stores, and it is trivially exploitable.',
          },
          {
            kind: 'p',
            text: 'Second: not handling the abandoned middle. A customer who reaches the wallet, pays, and loses connectivity before returning must still end up with an order. Reconcile against the gateway on a schedule and alert on mismatches, because otherwise the customer has paid and you have no record of it.',
          },
        ],
      },
      {
        h: 'Delivery and logistics',
        id: 'logistics',
        body: [
          {
            kind: 'p',
            text: 'Fulfilment is where Nepali e-commerce is actually won or lost, and it is mostly not a software problem. What software can do is stop it becoming a mess.',
          },
          {
            kind: 'list',
            items: [
              'Inside Kathmandu Valley, same-day or next-day delivery through a local courier or your own riders is achievable and is a genuine competitive advantage. Say so on the product page, not just at checkout.',
              'Outside the Valley, set expectations explicitly by region. A stated three to five days that you meet beats a promised two days that you miss.',
              'Zone your shipping rates by district rather than charging one flat national rate. A flat rate either loses money on distant orders or overcharges local ones.',
              'Give every order a status the customer can see without messaging you. Most support volume in this market is people asking where their parcel is.',
              'Send SMS rather than relying on email. Order confirmation, dispatch, and out-for-delivery messages by SMS or Viber cut your support load substantially.',
              'Build the cash-on-delivery reconciliation into the admin from the start: what the courier collected, what they remitted, and what is outstanding. Retrofitting this onto a live store is miserable.',
            ],
          },
        ],
      },
      {
        h: 'Product pages that actually sell',
        id: 'product-pages',
        body: [
          {
            kind: 'p',
            text: 'This is the highest-leverage page type on the site and usually the most neglected. Two changes outperform almost anything else you could do: real photographs, and answering the objection.',
          },
          {
            kind: 'list',
            items: [
              'Photograph the actual product, from several angles, including one shot with something familiar beside it for scale. Manufacturer stock photos read as reselling, and in a market with real counterfeit anxiety that costs you the sale.',
              'Write the specification out fully. Dimensions, material, warranty, what is in the box, whether it needs an adapter. Every unanswered question is a reason to close the tab.',
              'Put the delivery estimate and the return policy on the product page, not three clicks away in a footer link.',
              'Show the price in NPR including any VAT, and state delivery cost before checkout. Surprise charges at the final step are the largest single cause of abandonment.',
              'Use structured data. Product markup with price, availability, and reviews gets you rich results in Google Shopping surfaces, and almost nobody in this market does it.',
              'Collect and display reviews, even a handful. In a low-trust market social proof does more work than any amount of design.',
            ],
          },
        ],
      },
      {
        h: 'The pre-launch checklist',
        id: 'checklist',
        body: [
          {
            kind: 'p',
            text: 'Work through this on a real phone, on mobile data, with a real card and a real wallet, before you announce anything.',
          },
          {
            kind: 'steps',
            items: [
              'Place a complete order through every payment method you offer, including cash on delivery, and confirm the order appears correctly in the admin.',
              'Deliberately fail a payment and confirm the customer sees a sensible message and no order is created.',
              'Confirm that server-side verification, not the redirect parameter, is what marks an order paid. Try forging the success URL and confirm it does nothing.',
              'Check the store on a mid-range Android phone on 4G. Product listing pages with many images are where stores get slow.',
              'Confirm order confirmation SMS and email both actually arrive, from an address that is not flagged as spam.',
              'Set stock levels and test what happens when something sells out mid-checkout.',
              'Enable HTTPS everywhere and confirm there are no mixed-content warnings on any page including checkout.',
              'Add Product and Organization structured data, submit the sitemap in Search Console, and confirm product pages are indexable while cart and checkout are not.',
              'Set up Google Analytics e-commerce tracking before launch, not after. Retroactive data does not exist.',
              'Write the returns and privacy pages properly. They are a trust signal as much as a legal requirement.',
            ],
          },
        ],
      },
      {
        h: 'What it costs and how long it takes',
        id: 'cost',
        body: [
          {
            kind: 'table',
            head: ['Scope', 'Typical range (NPR)', 'Timeline'],
            rows: [
              ['WooCommerce store, up to ~100 products, one gateway', '200,000 – 400,000', '6 – 8 weeks'],
              ['WooCommerce store, larger catalogue, multiple gateways, SMS', '400,000 – 700,000', '8 – 12 weeks'],
              ['Custom store on a modern stack', '700,000 – 2,000,000', '3 – 5 months'],
              ['Multi-vendor marketplace', '1,500,000 – 4,000,000+', '4 – 8 months'],
            ],
          },
          {
            kind: 'p',
            text: 'Add to any of these the annual running cost, which for e-commerce is meaningfully higher than for a brochure site: real hosting rather than shared, maintenance that includes retesting payment flows when a gateway changes, and per-transaction gateway fees of roughly two to three and a half percent.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does an e-commerce website cost in Nepal?',
        a: 'A WooCommerce store with up to around a hundred products and one payment gateway typically runs NPR 200,000 to 400,000. Larger catalogues with several gateways and SMS notifications sit at NPR 400,000 to 700,000. A custom build on a modern stack starts around NPR 700,000. Budget separately for annual hosting, maintenance, and gateway transaction fees.',
      },
      {
        q: 'Which payment gateway should I integrate first?',
        a: 'eSewa, for reach, then Khalti. Add Fonepay if a meaningful share of your customers prefer paying through their own bank app. And support cash on delivery from day one, because in most Nepali categories it will be the majority of your orders regardless of what you would prefer.',
      },
      {
        q: 'Should I use Shopify or WooCommerce in Nepal?',
        a: 'WooCommerce, in most cases, because local payment gateway support is far better and there is no monthly USD subscription. Shopify makes sense if you are selling primarily to customers abroad, or if you want the most reliable possible checkout and can accept the gateway limitations. If you are unsure, the deciding question is usually whether more than half your revenue will come from inside Nepal.',
      },
      {
        q: 'Do I need to register my business to accept online payments?',
        a: 'Yes. Every Nepali gateway requires business registration and a PAN or VAT certificate for merchant onboarding. Start that paperwork early, because it is frequently the longest lead time in the whole project and it blocks testing.',
      },
      {
        q: 'How do I handle the cost of refused cash-on-delivery orders?',
        a: 'Three things help. Confirm every order by phone or Viber before dispatch, which is normal practice here and cuts refusals sharply. Require prepayment above a value threshold you choose. And track refusal rates by district and by product so you can price delivery accordingly rather than absorbing it evenly.',
      },
    ],
    relatedServices: ['web-design-development', 'software-development'],
    closing: 'Every thread counted, before the cloth is woven. Let’s plan your store properly.',
  },
  {
    slug: 'website-performance-optimization',
    h1: 'Making a website fast',
    h1Accent: 'on a Nepali network.',
    seoTitle: 'Website Speed Optimization for Nepali Networks',
    seoDescription:
      'A practical guide to making your website fast where your customers actually are: images, fonts, JavaScript, hosting and Core Web Vitals, tested on mid-range Android over mobile data.',
    excerpt:
      'A site that scores well on office fibre can be unusable on 4G in Nepalgunj. Here is what actually makes pages slow, in the order it matters, and how to measure it honestly.',
    category: 'Performance',
    ne: 'गति',
    author: 'The Brilliant Ideas',
    authorRole: 'Digital agency in Biratnagar and Kathmandu',
    published: '2025-12-05',
    updated: '2026-08-24',
    readTime: '12 min read',
    image: '/image-story/danphe-flight.webp',
    imageAlt:
      'A watercolour of a danphe, the Himalayan monal, in full flight with its iridescent wings outstretched',
    keywords: [
      'website speed optimization',
      'Core Web Vitals',
      'slow website Nepal',
      'website performance Nepal',
      'page speed optimization',
      'LCP optimization',
    ],
    intro: [
      'The danphe does not look like a fast bird until it drops off a ridge. Weight is the whole story: everything it does not carry is speed it gets to keep. Web pages work exactly the same way, and almost every slow site we are handed is slow for the same handful of reasons.',
      'This is not a general performance article. It is written for the condition your customers are actually in: a mid-range Android phone, on mobile data, somewhere the tower is shared. A site tuned for that is fast everywhere. A site tuned on a laptop on office fibre is a site you have never really tested.',
    ],
    sections: [
      {
        h: 'Measure the right thing first',
        id: 'measure',
        body: [
          {
            kind: 'p',
            text: 'Before changing anything, get a number you trust. Three tools, in this order, and each answers a different question.',
          },
          {
            kind: 'list',
            items: [
              'PageSpeed Insights. Run it and read the field data at the top, not the lab score below it. Field data is what real visitors experienced; the lab score is a simulation and it is the number people mistakenly optimise for.',
              'Search Console, Core Web Vitals report. This is the same field data grouped by page type, which tells you whether the problem is site-wide or confined to one template.',
              'Chrome DevTools, with the network throttled to Slow 4G and the CPU throttled four to six times. This approximates the device your customer owns and it is where the real culprits become obvious.',
            ],
          },
          {
            kind: 'table',
            head: ['Metric', 'What it measures', 'Target'],
            rows: [
              ['LCP', 'When the biggest thing on screen finishes rendering', 'Under 2.5s'],
              ['INP', 'How quickly the page responds to a tap', 'Under 200ms'],
              ['CLS', 'How much the layout jumps while loading', 'Under 0.1'],
            ],
          },
          {
            kind: 'note',
            title: 'What the score is worth',
            text: 'Core Web Vitals are a real but modest ranking factor. Their actual value is commercial: on a slow connection, a page that takes six seconds loses a large share of its visitors before they see anything. You are optimising for the people, and the ranking follows.',
          },
        ],
      },
      {
        h: 'Images, which are almost always the problem',
        id: 'images',
        body: [
          {
            kind: 'p',
            text: 'On most sites we audit, images are more than seventy percent of the page weight and the direct cause of a failing LCP. Four fixes, in descending order of return.',
          },
          {
            kind: 'steps',
            items: [
              'Serve the size you actually display. A 4000-pixel-wide photograph rendered into a 600-pixel column wastes roughly ninety-five percent of the bytes it cost. Generate multiple widths and let the browser choose with srcset and sizes.',
              'Use a modern format. WebP is universally supported now and typically saves twenty-five to thirty-five percent over a comparable JPEG. AVIF saves more again where you can produce it.',
              'Set width and height on every image, always. Without them the browser cannot reserve space, so the page reflows as each image arrives, which is most of a bad CLS score.',
              'Lazy-load everything below the fold with loading="lazy", and explicitly do not lazy-load the hero image. Lazy-loading the LCP element delays the exact thing you are being measured on.',
            ],
          },
          {
            kind: 'p',
            text: 'One more, less obvious: reduce quality further than feels comfortable on large soft images. Photographs with broad gradients or watercolour washes are visually indistinguishable at quality 60 and materially smaller than at 80. Detailed product shots need more. Judge per image rather than setting one global number.',
          },
        ],
      },
      {
        h: 'Fonts, the quiet tax',
        id: 'fonts',
        body: [
          {
            kind: 'p',
            text: 'Custom fonts are worth their cost, but most sites pay several times over for nothing. Three rules cover it.',
          },
          {
            kind: 'list',
            items: [
              'Two families, at most three weights each. Every additional weight is a separate file, and nobody has ever noticed the difference between six weights and three.',
              'Subset to the characters you use. A full Devanagari or Latin-Extended face is many times the size of the subset a given page actually needs.',
              'Set font-display: swap so text renders immediately in a fallback rather than leaving the page blank while the webfont downloads. Invisible text is worse than the wrong font for a quarter of a second.',
            ],
          },
          {
            kind: 'p',
            text: 'Self-host or use a framework font loader that inlines the declarations. A stylesheet fetched from a third-party font host adds a DNS lookup, a TLS handshake, and a round trip before any text can render, on a connection where each of those is expensive.',
          },
        ],
      },
      {
        h: 'JavaScript, and what it costs on a real phone',
        id: 'javascript',
        body: [
          {
            kind: 'p',
            text: 'A megabyte of JavaScript is not a megabyte of download problem. It is a download, then a parse, then a compile, then an execute, on a processor several times slower than the one you wrote it on. This is why sites feel worse on a mid-range Android than the numbers suggest they should.',
          },
          {
            kind: 'list',
            items: [
              'Audit what you actually ship. A jQuery plugin for one carousel, a date library for one format string, an icon font for six icons. Each is a common and entirely removable few hundred kilobytes.',
              'Defer everything non-essential. Analytics, chat widgets, heat-map tools, and social embeds have no business on the critical path. Load them after the page is interactive.',
              'Chat widgets and embedded video are the two heaviest third-party additions in common use. An embedded YouTube player costs hundreds of kilobytes before anyone presses play. Use a static thumbnail that swaps to the real player on click.',
              'Render your content in HTML on the server. If the text of the page requires JavaScript to appear, you have made every visitor and every crawler wait for a round trip to see words that could have arrived in the first response.',
              'Split by route so a visitor to one page does not download the code for all the others.',
            ],
          },
          {
            kind: 'h3',
            text: 'A note on tag managers',
          },
          {
            kind: 'p',
            text: 'Tag managers are convenient and they accumulate. We regularly find containers loading six or seven tools nobody at the company remembers commissioning, several of them redundant. Audit the container annually and delete what is not read.',
          },
        ],
      },
      {
        h: 'Hosting and delivery',
        id: 'hosting',
        body: [
          {
            kind: 'p',
            text: 'The fastest possible site still waits for the first byte. Two decisions govern that, and both are cheap.',
          },
          {
            kind: 'list',
            items: [
              'Use a CDN. If your server is in Singapore or Frankfurt and your customer is in Biratnagar, every uncached request crosses that distance twice. A CDN puts a copy near them, and for static sites it eliminates most of the latency entirely. Cloudflare’s free tier is sufficient for most businesses in this market.',
              'Do not run e-commerce or anything database-backed on the cheapest shared hosting. Shared plans are oversold by design, and time-to-first-byte on a busy shared host regularly exceeds a second before your code has done anything at all.',
              'Enable compression. Brotli where available, gzip otherwise. It is a server setting and it typically cuts text payloads by seventy percent.',
              'Set long cache headers on assets with hashed filenames, so returning visitors download almost nothing.',
            ],
          },
        ],
      },
      {
        h: 'The order to work in',
        id: 'order',
        body: [
          {
            kind: 'p',
            text: 'If you do nothing else, do these five things in this order. On a typical slow site they account for the large majority of the available improvement, and none of them requires touching the design.',
          },
          {
            kind: 'steps',
            items: [
              'Resize and convert every image to WebP at the dimensions actually displayed, and set explicit width and height on all of them.',
              'Put a CDN in front of the site and turn on Brotli compression.',
              'Cut font families and weights to what the design genuinely uses, and add font-display: swap.',
              'Move analytics, chat, and every other third-party script off the critical path.',
              'Replace embedded video and map iframes with click-to-load placeholders.',
            ],
          },
          {
            kind: 'p',
            text: 'Then measure again, in field data, after a few weeks rather than the same afternoon. Field data is a rolling twenty-eight day window, so it moves slowly by design, and reading it the day after a deployment will tell you nothing.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Does website speed affect Google rankings?',
        a: 'Yes, but modestly. Core Web Vitals are a confirmed ranking signal and they act mainly as a tie-breaker between pages of comparable relevance. The larger effect is commercial rather than algorithmic: on a slow mobile connection, a large share of visitors abandon a page before it renders, and no ranking helps you with someone who has already left.',
      },
      {
        q: 'What is a good PageSpeed Insights score?',
        a: 'Aim for the field data at the top of the report to pass all three Core Web Vitals rather than chasing a particular lab number. A green lab score on a page whose real visitors experience a four-second LCP is a measurement of your test conditions, not your website. If you want one target, pass Core Web Vitals on mobile.',
      },
      {
        q: 'Why is my WordPress site slow?',
        a: 'Almost always some combination of four things: unoptimised full-size images, a page-builder plugin shipping several hundred kilobytes of CSS and JavaScript to render text, twenty or more active plugins each adding their own assets to every page, and oversold shared hosting. Caching plugins mask the symptoms without addressing any of the four, which is why the improvement they give tends to plateau quickly.',
      },
      {
        q: 'How much does performance optimisation cost?',
        a: 'An audit with a prioritised, specific list of fixes typically runs NPR 20,000 to 50,000. Implementing them on an existing site is usually NPR 40,000 to 150,000 depending on how much of the problem is structural. If the slowness comes from the underlying platform choice rather than from configuration, a rebuild is sometimes genuinely cheaper than repeated optimisation.',
      },
      {
        q: 'Should I use AMP?',
        a: 'No. Google removed the AMP requirement for the Top Stories carousel in 2021 and there is no longer any ranking advantage to it. A well-built responsive page is faster than AMP and does not require maintaining a second version of your site.',
      },
    ],
    relatedServices: ['web-design-development', 'digital-marketing'],
    closing: 'Speed is everything you chose not to carry. Let’s find out what your site is carrying.',
  },
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}

/** Newest first, for the listing page. */
export const POSTS_BY_DATE = [...POSTS].sort((a, b) => (a.published < b.published ? 1 : -1));
