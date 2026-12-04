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
    updated: '2026-09-29',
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
        a: 'It depends on what you need. A one-off technical audit and fix is a fixed-scope project sized by the site. Ongoing monthly retainers covering content, local listings, and reporting are quoted separately. Be sceptical of retainers priced far below the rest of the market: they usually mean automated directory submissions rather than work.',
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
    seoTitle: 'Website Cost in Nepal: What Drives the Price',
    seoDescription:
      'What drives the cost of a website in Nepal: the six factors that move a quote, the annual running costs nobody mentions, and how to brief agencies so their quotes are comparable.',
    excerpt:
      'A website quote stops being a mystery once you know what moves it. Here are the six things that drive the number, the running costs that rarely appear on a quote, and how to make quotes comparable.',
    category: 'Pricing',
    ne: 'लागत',
    author: 'The Brilliant Ideas',
    authorRole: 'Digital agency in Biratnagar and Kathmandu',
    published: '2026-08-24',
    updated: '2026-09-29',
    readTime: '10 min read',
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
      'website design price in Nepal',
      'website development cost in Nepal',
    ],
    intro: [
      'A doko holds exactly as much as the weaving allows. You can see, before anything is loaded into it, whether it was made to carry a harvest or to look reasonable in a shop window. Websites are priced the same way and judged the same way, and the difference is almost never visible in the quote.',
      'The honest answer to “how much does a website cost in Nepal” is that it depends, which is only useful if you know what it depends on. This page covers exactly that, so you can walk into any conversation knowing whether the quote in front of you is fair.',
    ],
    sections: [
      {
        h: 'Why a single price is the wrong question',
        id: 'why-no-prices',
        body: [
          {
            kind: 'p',
            text: 'Because “a website” is not one product. The phrase covers a five-page brochure site and a booking platform with payments and inventory, and the work behind them differs by an order of magnitude. Any single figure quoted for both would be wrong for both.',
          },
          {
            kind: 'p',
            text: 'What you can know in advance is what moves the number. Once you understand that, you can shape the scope to fit your budget instead of negotiating blind, and you can tell whether a quote reflects the work or just a guess about the client.',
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
        h: 'The costs that are not on the quote',
        id: 'running-costs',
        body: [
          {
            kind: 'p',
            text: 'A website is a subscription pretending to be a purchase. The build is the largest single payment and the smallest share of the ten-year cost. Budget for the following every year, from the first year.',
          },
          {
            kind: 'list',
            items: [
              'The domain. Register it in your own name, not the agency’s. A .com.np requires documentation through Mercantile.',
              'Hosting. Shared hosting is adequate for a brochure site, not for e-commerce. A VPS or managed hosting is needed once traffic or a database is real.',
              'An SSL certificate. Let’s Encrypt covers a normal site, so do not pay extra for this.',
              'Maintenance and updates: security patches, backups, plugin updates, and small edits.',
              'Email hosting, usually Google Workspace or Zoho, billed per mailbox.',
            ],
          },
          {
            kind: 'p',
            text: 'The maintenance line is the one most often skipped, and skipping it is how a site that was expensive to build becomes unusable in two years. An unpatched content-management install is compromised eventually, not hypothetically, and cleaning up a defaced or blacklisted site costs more than the year of maintenance would have.',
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
        h: 'What the cheapest website actually buys',
        id: 'cheap',
        body: [
          {
            kind: 'p',
            text: 'You will be offered a website for a small fraction of what a proper build costs, and it is not a scam. It is a real deliverable with real limits, and for some businesses it is genuinely the correct choice. It is worth knowing precisely what the limits are.',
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
        a: 'It depends mainly on whether the design is adapted from a well-chosen template or created from scratch, and whether you want to edit the content yourself. A five to eight page site on a good template, with your content placed properly and search foundations in place, is the most affordable route to a site that does its job. A custom design with a CMS costs more to build and gives you more room to grow. Send us the brief described above and we will give you an itemised quote, free and with no obligation.',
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
        a: 'Every year you will pay for the domain, hosting, email, and maintenance, starting from the first year. E-commerce sits higher because it needs real hosting and its payment integrations need testing whenever a gateway changes. The maintenance line is the one people cut, and it is the one that turns a working site into a rebuild.',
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
    updated: '2026-09-29',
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
            text: 'If you are unproven, start on a marketplace or on Instagram and Facebook with manual order taking. Prove that people want the product before spending serious money on a platform. Nearly every failed store we have been asked to rescue was built before demand existed.',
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
        h: 'What moves the cost and the timeline',
        id: 'cost',
        body: [
          {
            kind: 'p',
            text: 'Four things decide most of the quote for an online store: the platform, the size of the catalogue, the number of payment gateways, and whether more than one seller uses it. A WooCommerce store with around a hundred products and one gateway is the lightest build. Larger catalogues, several gateways, and SMS notifications add weeks. A custom store on a modern stack, or a multi-vendor marketplace, is a project measured in months rather than weeks.',
          },
          {
            kind: 'p',
            text: 'Add to any of these the annual running cost, which for e-commerce is meaningfully higher than for a brochure site: real hosting rather than shared, maintenance that includes retesting payment flows when a gateway changes, and per-transaction gateway fees.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does an e-commerce website cost in Nepal?',
        a: 'It depends on the platform, the size of the catalogue, and how many payment gateways you need. A WooCommerce store with around a hundred products and one gateway is the most affordable starting point. Larger catalogues, several gateways, and SMS notifications cost more, and a custom build on a modern stack more again. Budget separately for annual hosting, maintenance, and gateway transaction fees, and ask for an itemised quote so you can see where the money goes.',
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
    updated: '2026-09-29',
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
        a: 'An audit with a prioritised, specific list of fixes is a small, fixed-scope piece of work. Implementing the fixes on an existing site costs more, and how much depends on how much of the problem is structural. If the slowness comes from the underlying platform choice rather than from configuration, a rebuild is sometimes genuinely cheaper than repeated optimisation.',
      },
      {
        q: 'Should I use AMP?',
        a: 'No. Google removed the AMP requirement for the Top Stories carousel in 2021 and there is no longer any ranking advantage to it. A well-built responsive page is faster than AMP and does not require maintaining a second version of your site.',
      },
    ],
    relatedServices: ['web-design-development', 'digital-marketing'],
    closing: 'Speed is everything you chose not to carry. Let’s find out what your site is carrying.',
  },
  {
    slug: 'outsource-software-development-nepal',
    h1: 'Outsourcing development',
    h1Accent: 'to Nepal.',
    seoTitle: 'Outsourcing App & Software Development to Nepal: A Guide',
    seoDescription:
      'A practical guide for overseas companies outsourcing app, web, and software development to Nepal: time-zone overlap, the working calendar, contracts and IP, payments, and choosing a team.',
    excerpt:
      'What overseas companies should know before outsourcing app or software development to Nepal: how the time zone really works, the calendar you plan around, contracts and payments, and how to tell a good team from a good pitch.',
    category: 'Outsourcing',
    ne: 'साझेदारी',
    author: 'The Brilliant Ideas',
    authorRole: 'Digital agency in Biratnagar and Kathmandu',
    published: '2026-12-04',
    updated: '2026-12-04',
    readTime: '11 min read',
    image: '/image-story/newari-woodcarver.webp',
    imageAlt:
      'A watercolour of an elderly Newar woodcarver in a dhaka topi chiselling a lattice window frame, a finished carved window behind him',
    keywords: [
      'outsource software development Nepal',
      'outsource mobile app development Nepal',
      'offshore development team Nepal',
      'hire developers in Nepal',
      'software outsourcing Nepal',
      'IT outsourcing Nepal',
    ],
    intro: [
      'Nepali craftsmen have worked for distant patrons for centuries. In the thirteenth century the Newar artisan Araniko travelled to the court of Kublai Khan, and the White Stupa he designed still stands in Beijing. Much closer to our own time, the pagoda carved in Nepal for World Expo 88 still stands on Brisbane’s South Bank. Careful work for someone far away is an old Nepali trade.',
      'Software is the newest version of it. This guide is for companies in Europe, Australia, the Gulf, and Asia weighing up outsourcing app, web, or software development to Nepal: how the time zone actually works, the calendar you will plan around, how contracts and payments are handled, and how to tell a good team from a good sales pitch. We are a Nepali agency, so read it knowing that. We have tried to write the version we would want if we were on your side of the table.',
    ],
    sections: [
      {
        h: 'Why companies look at Nepal',
        id: 'why-nepal',
        body: [
          {
            kind: 'p',
            text: 'Cost is usually what starts the conversation, and it should never be what ends it. A cheaper team that has to be replaced halfway through is the most expensive option available. The better reasons to look at Nepal are the ones that still hold once the price is set aside.',
          },
          {
            kind: 'list',
            items: [
              'A young, technical workforce. Nepal’s universities and colleges produce a steady supply of computing graduates, and a generation of them has grown up building for international clients and products.',
              'English as the working language. Code, documentation, tickets, and meetings in the software industry here run in English as a matter of course.',
              'A time zone between East and West. Nepal sits close enough to Europe, the Gulf, and Asia that a real overlap in the working day is normal rather than heroic.',
              'Teams that stay. In a smaller industry, a good company’s reputation travels quickly, and the better firms keep engineers for years rather than months. Ask about tenure, because it varies.',
            ],
          },
          {
            kind: 'note',
            title: 'The honest trade-off',
            text: 'Nepal’s software industry is far smaller than India’s or Eastern Europe’s. You will find excellent generalist web, mobile, and backend teams; you will find fewer specialists in niches like embedded systems or high-frequency trading. Vet for the specific skill you need rather than assuming it.',
          },
        ],
      },
      {
        h: 'The time zone, in practice',
        id: 'time-zone',
        body: [
          {
            kind: 'p',
            text: 'Nepal runs on UTC+5:45, one of the few time zones offset by forty-five minutes, and it does not observe daylight saving. Your overlap therefore shifts by an hour when your own clocks change. Assuming a 10:00 to 18:00 working day in Nepal, the overlap looks like this:',
          },
          {
            kind: 'table',
            head: ['Where you are', 'Overlap with a Nepal working day', 'When it falls for you'],
            rows: [
              ['UK and Ireland', 'About 3 to 4 hours', 'Your morning'],
              ['Central Europe', 'About 4 to 5 hours', 'Your morning'],
              ['The Gulf', 'Most of the day', 'Your working day'],
              ['Singapore and Malaysia', 'About 5 to 6 hours', 'Your late morning and afternoon'],
              ['Japan and Korea', 'About 4 to 5 hours', 'Your afternoon'],
              ['Eastern Australia', 'About 2 to 3 hours', 'Your afternoon'],
              ['North America', 'Little or none', 'An early-morning or evening call'],
            ],
          },
          {
            kind: 'p',
            text: 'Three or four shared hours is plenty for a well-run project. Spend them on conversations, decisions, and demos, and let the rest of the day be focused building time on both sides. Teams that try to work entirely synchronously across a time zone end up with neither good meetings nor good focus.',
          },
        ],
      },
      {
        h: 'The calendar you will plan around',
        id: 'calendar',
        body: [
          {
            kind: 'p',
            text: 'Saturday is the weekly holiday in Nepal, and many software companies that work with overseas clients run a Monday to Friday week instead so that their days line up with yours. Ask which week your team keeps; it is a reasonable thing to agree in the contract.',
          },
          {
            kind: 'p',
            text: 'The festivals matter more than the weekends. Dashain and Tihar fall between late September and November and are the country’s biggest holidays: expect a quiet stretch of a week or more around Dashain in particular. Their dates move each year with the lunar calendar, so ask for the holiday calendar at kickoff and plan releases around it, exactly as you would plan around Christmas.',
          },
          {
            kind: 'p',
            text: 'You will also notice that Nepal officially uses the Bikram Sambat calendar, roughly 56 to 57 years ahead of the Gregorian one, and that the fiscal year starts in mid-July. Contracts and invoices with overseas clients are normally written in Gregorian dates, so this rarely affects you beyond the occasional confusing date on a government document.',
          },
        ],
      },
      {
        h: 'Choosing an engagement model',
        id: 'models',
        body: [
          {
            kind: 'p',
            text: 'There are three common ways to work with a Nepali team, and the right one depends on how settled your requirements are and how much product management you can provide yourself.',
          },
          {
            kind: 'table',
            head: ['Model', 'Works when', 'Watch out for'],
            rows: [
              ['Fixed-scope project', 'The requirements are clear and stable: a defined app, a website, a migration', 'Change becomes a negotiation, so a scope that is still moving will fight the contract'],
              ['Dedicated team', 'You have an ongoing product and a roadmap, and want the same people every month', 'It needs a product owner on your side, or the team will build exactly what was asked rather than what was needed'],
              ['Individual developers', 'You have an engineering team and need extra hands inside it', 'You carry the management load, and quality depends entirely on your own processes'],
            ],
          },
          {
            kind: 'note',
            title: 'Start with something small and real',
            text: 'Whatever model you choose, make the first piece of work a short, paid, genuinely useful milestone rather than a test task. Two to four weeks of real work tells you more about communication, code quality, and honesty than any number of sales calls.',
          },
        ],
      },
      {
        h: 'Contracts, IP, and ownership',
        id: 'contracts',
        body: [
          {
            kind: 'p',
            text: 'The risk in outsourcing is almost never the country. It is the vendor, and most of the protection comes from a handful of clauses and habits agreed before work starts.',
          },
          {
            kind: 'list',
            items: [
              'Intellectual property assigned to you in writing, on payment, covering code, designs, and documentation. Not licensed: assigned.',
              'The repository lives in your organisation’s account from the first commit, with the team invited as collaborators. You never need to ask for your own code.',
              'Cloud, app store, domain, and third-party accounts are registered to your company. A vendor holding these is holding your product hostage, however friendly the relationship.',
              'A register of open-source dependencies and their licences, so nothing incompatible with your business model slips in.',
              'Confidentiality terms, and a clear statement of which jurisdiction’s law governs the contract.',
              'A handover clause: documentation, a briefing for whoever comes next, and a notice period. The best time to agree how a relationship ends is before it starts.',
            ],
          },
        ],
      },
      {
        h: 'Paying a team in Nepal',
        id: 'payments',
        body: [
          {
            kind: 'p',
            text: 'Nepali software companies normally invoice overseas clients in US dollars, euros, pounds, or Australian dollars, and are paid by international bank transfer into their bank in Nepal. The company handles the local side of receiving foreign currency; from your side it is an ordinary supplier invoice.',
          },
          {
            kind: 'p',
            text: 'One practical surprise: PayPal does not operate for receiving payments in Nepal, so do not plan around it. Agree the currency, the bank details, and who bears transfer fees in the contract, and expect a transfer to take a few working days to land.',
          },
          {
            kind: 'p',
            text: 'Tie payments to delivered, working software rather than to the calendar. Milestones you can log into and test protect both sides: you pay for progress you have seen, and the team is never left waiting on payment for work that was accepted weeks ago.',
          },
        ],
      },
      {
        h: 'How to choose a team',
        id: 'choosing',
        body: [
          {
            kind: 'p',
            text: 'Every agency website, including ours, says roughly the same things. These are the checks that separate the ones who can deliver from the ones who can describe delivery.',
          },
          {
            kind: 'steps',
            items: [
              'Use something they have shipped. A live app you can download or a site you can load tells you more than a portfolio of screenshots.',
              'Talk to the engineer who would lead your project, not only to sales. Ask them to explain a past technical decision and what they would do differently.',
              'Ask how many hours of the day the team will overlap with you, and who exactly attends your calls.',
              'Ask what they would leave out of your first version. A team that only ever adds scope is selling hours, not outcomes.',
              'Ask to speak to a past client in a time zone like yours, and ask that client what went wrong and how it was handled.',
              'Check how they handle change: what happens, in writing, when you want something the original scope did not include.',
              'Start with a short paid milestone and judge the communication as much as the code.',
            ],
          },
        ],
      },
      {
        h: 'What makes it work week to week',
        id: 'working',
        body: [
          {
            kind: 'p',
            text: 'The outsourced projects that go well look remarkably similar, wherever the team is. Written requirements that a new person could follow. A single accountable lead on each side. A demo of working software every one or two weeks. Decisions recorded where everyone can find them, rather than buried in a chat thread.',
          },
          {
            kind: 'p',
            text: 'The ones that go badly also look alike. The overseas team is treated as a ticket queue, told what to build but never why, and so it builds exactly what the ticket said. Share the why. A team that understands your customers will catch the problems in your specification before they become problems in your product.',
          },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is it safe to outsource software development to Nepal?',
        a: 'The risk sits with the vendor rather than the country. Choose a team with shipped work you can verify, keep the repository and every account in your own name from day one, assign the intellectual property to your company in the contract, and start with a short paid milestone. Those four habits protect you anywhere in the world.',
      },
      {
        q: 'What time zone is Nepal in?',
        a: 'Nepal Standard Time is UTC+5:45, and Nepal does not observe daylight saving time. That gives a working-day overlap of roughly three to five hours with the UK and Europe, most of the day with the Gulf, and a few hours with Singapore, Japan, and eastern Australia.',
      },
      {
        q: 'How do I pay a software company in Nepal?',
        a: 'By international bank transfer against an invoice, usually in US dollars or your own currency. PayPal does not operate for receiving payments in Nepal, so do not plan around it. Agree the currency and who pays transfer fees in the contract.',
      },
      {
        q: 'Do Nepali developers work in English?',
        a: 'Yes. In the software industry, code, documentation, tickets, and meetings are in English as standard, and teams working with overseas clients are used to written, asynchronous communication.',
      },
      {
        q: 'What does it cost to outsource development to Nepal?',
        a: 'Less than equivalent work in Western Europe, North America, or Australia, but the honest answer depends on scope, seniority, and the engagement model. Choose on track record and communication first and price second, because a cheap team that has to be replaced is the most expensive choice you can make. Ask for an itemised proposal so quotes are comparable.',
      },
    ],
    relatedServices: ['mobile-apps', 'software-development'],
    closing: 'Carved here, standing far away. Let’s build something worth shipping.',
  },
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}

/** Newest first, for the listing page. */
export const POSTS_BY_DATE = [...POSTS].sort((a, b) => (a.published < b.published ? 1 : -1));
