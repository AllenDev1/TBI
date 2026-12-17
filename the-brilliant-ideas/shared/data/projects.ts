export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  /** Meta description, for when `description` (also shown on the page) is too
   *  short for search results. Aim for 140 to 160 characters. */
  seoDescription?: string;
  longDescription: string;
  /** Cover image shown on the work listing. Replace with fresh screenshots later. */
  image: string;
  /** Detail-page gallery of phone (portrait) screens. The first three form the
   *  fanned trio on tiles and the case-study stage. */
  gallery: string[];
  /** Landscape web screens, shown in browser-window frames on the case study. */
  webShots?: string[];
  /** Tablet (iPad) screens, shown in tablet frames on the case study. */
  tabletShots?: string[];
  /** Finished brand artwork (store banners and the like), shown wide on the case study. */
  keyArt?: { src: string; alt: string }[];
  tags: string[];
  date: string;
  year: number;
  /** Case-study narrative, rendered on the detail page when present.
   *
   *  Written strictly from what each product verifiably is and does. No invented
   *  metrics, no fabricated client quotes, no "increased conversions by 40%" —
   *  the `outcome` field describes what shipped and where you can go and use it,
   *  which is checkable. Add real numbers here only once someone has them. */
  caseStudy?: {
    projectType: string;
    role: string;
    /** The problem, in the market's terms rather than ours */
    challenge: string[];
    /** How we went at it */
    approach: string[];
    /** What actually shipped. Factual and verifiable only. */
    outcome: string[];
    /** The pieces of the build worth naming */
    highlights: { title: string; text: string }[];
    /** What it is built with, for the reader and for search alike */
    stack: string[];
  };
  externalLink?: string;
  appLink?: string;
  /** Apple App Store link */
  iosLink?: string;
  apkLink?: string;
  /** Films shown on the case-study page, in order. `poster` is a frame of the
   *  film itself; `orientation` decides the stage it plays on. */
  films?: Film[];
  /** 'feature' projects fill the big square mosaic on /work; 'more' projects
   *  (thinner on imagery for now) sit in the quieter row beneath it. */
  tier: 'feature' | 'more';
  /** Which Nepali craft frames the hero shot on the case-study page:
   *  'window' (carved Newari window — portrait/mobile shots) or
   *  'thangka' (silk scroll — web/landscape shots). */
  frame: 'window' | 'thangka';
  /** App-store-style listing details; when present the case-study page shows
   *  the icon, an info bar, and a horizontal screenshot strip. */
  appMeta?: {
    icon: string;
    ageRating?: string;
    category?: string;
    developer?: string;
    language?: string;
    size?: string;
  };
  /** The shot displayed inside the frame (defaults to `image` if omitted). */
  frameShot?: string;
  /** App icon enshrined inside the Newari window (takes precedence over frameShot). */
  frameIcon?: string;
  /** The project's own brand world — floods the case-study hero & next-project banner. */
  brand: {
    /** deep brand background */
    bg: string;
    /** readable text color on that background */
    fg: string;
  };
};

export type Film = {
  src: string;
  poster: string;
  title: string;
  orientation: 'landscape' | 'portrait';
  /** 'sting': a short silent logo animation (mp4, or an animated SVG that
   *  runs once) that plays when scrolled into view and rests on its finished
   *  mark (the poster), on `ground`, the clip's own background colour.
   *  Default 'film': a player with controls. */
  kind?: 'film' | 'sting';
  ground?: string;
};

export const PROJECTS: Project[] = [
  {
    // Rebranded from JESTHA to Nepaler in 2026; jestha.com now 301s to
    // nepaler.com. The old /work/jestha URL is redirected in nuxt.config.ts (routeRules).
    // Note the app store listings are still published under the Jestha name,
    // which is why the copy below mentions both.
    // Screens are the raw iPhone release-build captures of the 2026-11 store
    // set (dream-jestha: mobile-app-jestha/store-assets/screenshots/
    // iphone-captures), all seeded demo accounts; the cover is its Play
    // feature graphic.
    slug: 'nepaler',
    tier: 'feature',
    brand: { bg: '#14595F', fg: '#EDF7F6' },
    frameIcon: '/works/nepaler/nepaler-icon.webp',
    frame: 'window',
    appMeta: {
      icon: '/works/nepaler/nepaler-icon.webp',
      ageRating: '13+',
      category: 'Social Networking',
      developer: 'The Brilliant Ideas',
      language: 'EN',
      size: '50 MB',
    },
    title: 'Nepaler',
    tagline: 'Share your moments, find your people',
    description:
      "Nepal's own social network: a feed, short-form Clips, Adda discussions, and messaging, built for Nepali conversation.",
    seoDescription:
      "Case study: Nepaler, Nepal's own social network with a feed, short-form Clips, Adda discussions, and messaging, designed and built by The Brilliant Ideas.",
    longDescription:
      'Nepaler is a social platform made for Nepal, a space for open dialogue, community, and free expression. It has grown from a feed and profiles into a full network carrying short-form Clips, Adda discussion rooms, direct messaging, and a Market Prices section that no platform designed abroad would ever think to build.',
    image: '/works/nepaler/nepaler-feature.webp',
    gallery: [
      '/works/nepaler/n01-story.webp',
      '/works/nepaler/n02-home.webp',
      '/works/nepaler/n03-brand.webp',
      '/works/nepaler/n04-clips.webp',
      '/works/nepaler/n05-private.webp',
      '/works/nepaler/n06-shop.webp',
      '/works/nepaler/n07-chat.webp',
      '/works/nepaler/n08-adda.webp',
      '/works/nepaler/n09-dashboard.webp',
      '/works/nepaler/n10-market.webp',
    ],
    tabletShots: ['/works/nepaler/ipad-clips.webp', '/works/nepaler/ipad-profile.webp', '/works/nepaler/ipad-market.webp'],
    keyArt: [
      {
        src: '/works/nepaler/key-art-made-for-nepal.webp',
        alt: 'Nepaler App Store artwork: "The social app made for Nepal" beside two phones showing the feed, under a line of prayer flags',
      },
    ],
    films: [
      {
        src: '/works/nepaler/launch-intro.mp4',
        poster: '/works/nepaler/launch-intro-poster.webp',
        title: 'The launch intro',
        orientation: 'landscape',
        kind: 'sting',
        ground: '#F7F8FB',
      },
    ],
    tags: ['Mobile App', 'Social Platform'],
    date: 'April 2023',
    year: 2023,
    caseStudy: {
      projectType: 'Social platform, Android, iOS and web',
      role: 'Product design, mobile development, backend, infrastructure',
      challenge: [
        'Nepal has no social platform of its own. Conversation about Nepali politics, culture, and daily life happens on networks designed elsewhere, moderated by policies written elsewhere, and surfaced by algorithms with no particular interest in a country of thirty million people. Nepaler, launched as JESTHA, was commissioned to be the alternative: a place built for Nepali public conversation rather than one adapted to it.',
        'That is a harder engineering brief than it sounds. A social product is the least forgiving thing you can build, because it is worthless when empty and it breaks when full. It has to feel alive on day one with almost no content, stay fast as feeds grow, and handle moderation from the first week rather than the first crisis. And it has to do all of this on the phones and mobile networks people in Nepal actually have, not on a flagship device in an office.',
      ],
      approach: [
        'We started with the feed, because in a social product the feed is the product. Everything else is navigation. We designed and prototyped it before writing backend code, testing how it read with two posts and with two hundred, on a small screen, in one hand.',
        'The architecture was then built around the assumption of a poor connection rather than a good one. Content is paginated aggressively, images are transformed server-side so a phone never downloads more than it will display, and the app is designed to remain usable while requests are still in flight rather than blocking behind a loading state.',
        'Moderation, account safety, and reporting were built into the first release rather than deferred. A platform whose whole premise is open expression carries an obligation to be deliberate about abuse from the outset, and retrofitting those tools onto a live community is considerably worse than building them early.',
        'We designed for both platforms with respect for each one’s conventions, then shipped in fortnightly builds so the client could use the real thing on a real phone throughout, rather than approving screens and hoping.',
      ],
      outcome: [
        'The platform is live on the web at nepaler.com and on both app stores, where the listings are still published under the original Jestha name. It carries a 13+ rating and a Social Networking category listing.',
        'It has also outgrown what we first shipped, which is the outcome you actually want from a foundation. Alongside the feed and profiles it now runs short-form Clips, Adda discussion rooms, direct messaging, a Premium tier, and a Market Prices section, the kind of feature that only exists because the people who built it live here.',
        'For us it became the reference build for every social and community product we have taken on since: the feed architecture, the image pipeline, and the moderation model all trace back to decisions made here.',
      ],
      highlights: [
        { title: 'Feed built for slow networks', text: 'Aggressive pagination and server-side image transforms, so the app stays responsive on mobile data rather than only on wifi.' },
        { title: 'Profiles and posting', text: 'The full loop of a social product: create, follow, respond, and return, designed mobile-first for one-handed use.' },
        { title: 'Moderation from day one', text: 'Reporting, review, and account safety tooling shipped in the first release rather than added after the first incident.' },
        { title: 'Three platforms, one product', text: 'Android, iOS, and web kept consistent in behaviour while respecting the interface conventions of each.' },
      ],
      stack: ['Cross-platform mobile', 'Node.js', 'PostgreSQL', 'Cloud storage & image pipeline', 'Push notifications'],
    },
    externalLink: 'https://nepaler.com/',
    appLink: 'https://play.google.com/store/apps/details?id=com.jestha.social',
    iosLink: 'https://apps.apple.com/us/app/jestha/id6767431345',
  },
  {
    // Our own product. Student and parent screens are the store captures from
    // the NepEdu repo (nepedu-mobile/store-assets/play/raw-screens); the two
    // teacher screens are the ones nepedu.com itself shows. All demo-school
    // data. Claims below are limited to what nepedu.com and the store
    // listings say has shipped.
    slug: 'nepedu',
    tier: 'feature',
    films: [
      {
        src: '/works/nepedu/logo-intro.mp4',
        poster: '/works/nepedu/logo-intro-poster.webp',
        title: 'The logo intro',
        orientation: 'landscape',
        kind: 'sting',
        ground: '#FFFFFF',
      },
      { src: '/works/nepedu/gyanu-demo.mp4', poster: '/works/nepedu/gyanu-demo-poster.webp', title: 'Gyanu drafts, staff approve', orientation: 'landscape' },
      { src: '/works/nepedu/parent-app.mp4', poster: '/works/nepedu/parent-app-poster.webp', title: 'The school in a parent’s pocket', orientation: 'landscape' },
    ],
    brand: { bg: '#243B7A', fg: '#FAF7E6' },
    frameIcon: '/works/nepedu/nepedu-icon.webp',
    frame: 'window',
    appMeta: {
      icon: '/works/nepedu/nepedu-icon.webp',
      category: 'Education',
      developer: 'The Brilliant Ideas',
      language: 'EN',
    },
    title: 'NepEdu',
    tagline: 'Your whole school, in one app',
    description:
      'A school management platform built for Nepal: admissions, attendance, exams, fees, accounting, and payroll on the web, with an app for students, parents, and teachers.',
    longDescription:
      'NepEdu runs a Nepali school or college from one place. Admissions, attendance, exams and results, fees, accounting, payroll, library, and transport live on the web, the Nepali calendar is built in rather than bolted on, and the iPhone and Android app puts the school day in the pocket of every student, parent, and teacher. Gyanu, its AI assistant, drafts the routine paperwork for staff to approve.',
    image: '/works/nepedu/nepedu-feature.webp',
    gallery: [
      '/works/nepedu/n1-timetable.webp',
      '/works/nepedu/n2-home.webp',
      '/works/nepedu/n3-results.webp',
      '/works/nepedu/n4-fees.webp',
      '/works/nepedu/teacher-home.webp',
      '/works/nepedu/teacher-register.webp',
      '/works/nepedu/n5-homework.webp',
      '/works/nepedu/n6-attendance.webp',
      '/works/nepedu/n7-notices.webp',
      '/works/nepedu/n8-calendar.webp',
      '/works/nepedu/n9-leave.webp',
    ],
    tags: ['SaaS Platform', 'Mobile App'],
    date: 'June 2026',
    year: 2026,
    caseStudy: {
      projectType: 'School management platform: web, Android and iOS',
      role: 'Our own product: research, product design, full-stack development, mobile apps, infrastructure',
      challenge: [
        'Most Nepali schools still run on paper registers, Excel files, and a desktop accounting package, with a parents’ Viber group doing the job of a communication system. The school software that does exist is usually either built abroad, so it thinks in the Gregorian calendar and someone else’s grading rules, or built cheaply here, and holds children’s records with little thought for who can see them.',
        'The brief we set ourselves was a platform a principal could switch to without fear: one that speaks Bikram Sambat natively, handles the way Nepali institutions actually charge fees and grade exams, prepares what the government asks for, and treats the safety of a school’s data as the product rather than a feature.',
      ],
      approach: [
        'We designed around one student record that follows a child from admission to graduation, and built every module onto it. Attendance, exams and results, fees, certificates, ID cards, library, and transport all read and write the same record rather than keeping copies that drift apart.',
        'Nepal is in the foundations rather than the settings. Dates are Bikram Sambat throughout, fees and accounts follow how Nepali institutions keep their books, and the government’s IEMIS reporting is prepared from the records a school already keeps instead of being retyped every year.',
        'Switching had to be painless, so importing was built as a first-class feature: a school brings its records in from Excel and its books in from Tally, or our team moves the data for them, free. A platform that is hard to join is not one a cautious principal will choose.',
        'Permissions are enforced on the server, identically for every client, and the mobile app is designed to match the web rather than to be a cut-down companion, because in Nepal the phone is the computer for most of the people who run and attend a school.',
      ],
      outcome: [
        'NepEdu is live at nepedu.com, built for schools, colleges and +2s, coaching centres, language and training institutes, CTEVT and technical institutions, and academies. The mobile app is on the App Store and Google Play, bringing the timetable, homework, results, attendance, fees, notices, calendar, leave, and library to students and parents, and the day’s classes, the attendance register, and leave requests to teachers.',
        'Gyanu, the platform’s AI assistant, answers questions about a school’s own numbers and drafts homework, exam questions, and report comments for teachers to approve. Alongside the platform sit free tools for anyone: a Nepali date converter, a GPA calculator, and guides to IEMIS reporting.',
        'It is the largest product we have built, and the one that taught us most about software that holds other people’s records. The import pipeline, the permission model, and the care around data safety now inform every system we build for clients.',
      ],
      highlights: [
        { title: 'One record, admission to graduation', text: 'Every module reads and writes the same student record, so attendance, results, fees, and certificates never disagree with each other.' },
        { title: 'Bikram Sambat at the core', text: 'Nepali dates throughout rather than a converted display layer, with fee and grading rules that match how Nepali institutions actually work.' },
        { title: 'Switching made painless', text: 'Records in from Excel, books in from Tally, and free migration by our team, so the effort of changing systems is no longer the reason to stay put.' },
        { title: 'Gyanu drafts, staff approve', text: 'An AI assistant that drafts homework, questions, and report comments for a teacher to check before anything reaches a student.' },
      ],
      stack: ['Django & Django REST Framework', 'PostgreSQL', 'Redis', 'React & TypeScript', 'React Native (Expo)', 'Next.js', 'Docker'],
    },
    externalLink: 'https://nepedu.com/',
    appLink: 'https://play.google.com/store/apps/details?id=com.nepedu.app',
    iosLink: 'https://apps.apple.com/np/app/nepedu/id6819157113',
  },
  {
    // Our own product, live since December 2026. Phone screens are the raw
    // store captures from the MyHRHouse repo (design/app-store/screens), the
    // web screens are the ones myhrhouse.com shows, and the film is its promo
    // (docs/promo), re-encoded at 720p. All demo-company data. The employee
    // app has no store listing yet: add appLink / iosLink once it is published.
    slug: 'myhrhouse',
    tier: 'feature',
    brand: { bg: '#4A0E16', fg: '#FFF1EE' },
    frameIcon: '/works/myhrhouse/myhrhouse-icon.webp',
    frame: 'window',
    appMeta: {
      icon: '/works/myhrhouse/myhrhouse-icon.webp',
      category: 'Business',
      developer: 'The Brilliant Ideas',
      language: 'EN',
    },
    title: 'MyHRHouse',
    tagline: 'From attendance to approved payroll in one place',
    description:
      'HR and payroll software for Nepali companies: Bikram Sambat attendance, leave, SSF, PF, CIT and TDS payroll with maker-checker approval, payslips, and bank files.',
    seoDescription:
      'Case study: MyHRHouse, HR and payroll software for Nepali SMEs with Bikram Sambat attendance, SSF and TDS payroll, and an employee app, by The Brilliant Ideas.',
    longDescription:
      'MyHRHouse runs the monthly HR routine of a Nepali company with 5 to 100 people. Attendance, leave, salaries, and the statutory rules live in one system on the web, payroll is calculated the same way every Bikram Sambat month and passes through a second pair of hands before anyone signs, and employees check in, request leave, and read their payslips on their own phone.',
    image: '/works/myhrhouse/myhrhouse-feature.webp',
    gallery: [
      '/works/myhrhouse/m3-attendance.webp',
      '/works/myhrhouse/m1-home.webp',
      '/works/myhrhouse/m5-payslip.webp',
      '/works/myhrhouse/m2-check-out.webp',
      '/works/myhrhouse/m4-leave.webp',
    ],
    webShots: [
      '/works/myhrhouse/w1-payroll.webp',
      '/works/myhrhouse/w2-attendance-register.webp',
      '/works/myhrhouse/w3-employees.webp',
    ],
    tags: ['SaaS Platform', 'Mobile App'],
    date: 'December 2026',
    year: 2026,
    caseStudy: {
      projectType: 'HR and payroll SaaS: web, Android and iOS',
      role: 'Our own product: research, product design, brand, full-stack development, mobile app, infrastructure',
      challenge: [
        'Most Nepali companies still run salaries from an Excel sheet that only one person truly understands. Attendance is copied from a fingerprint device, leave comes from a register, and SSF and TDS come from a formula someone wrote years ago. One wrong cell and the bank file is wrong, and nobody notices until an employee does.',
        'The HR software that does exist is mostly built abroad. It thinks in January-to-December years and 30-day months, while a Nepali payroll runs on a fiscal year from Shrawan to Ashadh, months of 29 to 32 days, and a salary register that HR prepares, finance checks, and an authorised person signs before it goes to the bank. We set out to build software that fits that routine instead of asking a company to abandon it.',
      ],
      approach: [
        'We modelled the routine before the screens. Payroll moves through six states, from Draft through Checked, Approved, Sent to bank, and Paid to Locked, and the system enforces separation of duties: the person who prepared a payroll cannot approve it. Once approved, the figures are frozen in a checksummed snapshot, and any later fix is a controlled reversal rather than a silent edit.',
        'Nepal is in the arithmetic, not the settings. Attendance, leave, and payroll run by Bikram Sambat month at its real length. SSF, PF, CIT, and TDS come from a versioned policy per fiscal year that stays marked unverified until the company’s accountant signs it off, and money is calculated in exact decimals so a rupee never drifts.',
        'Attendance had to arrive however a company already takes it: a rotating QR code at the office, ZKTeco devices pushing punches directly, a spreadsheet import with an error report, or an offline check-in that syncs later with its original time. Every source feeds the same register, and every manual edit is audited.',
        'Because one system holds the salaries and bank details of many companies, security was designed in from the first table. Every record is scoped to its company in the data layer and fails closed, bank account numbers and PAN are encrypted at rest, and an append-only audit log records who did what.',
      ],
      outcome: [
        'MyHRHouse went live in December 2026: the product at app.myhrhouse.com and the website at myhrhouse.com. A company signs itself up, adds its people, and runs its first payroll without waiting for a sales call.',
        'Each month it produces what the company and its bank actually use: a salary register PDF with Prepared, Checked, and Approved signature blocks, branded payslips, and bank files as CSV or XLSX. Employees get their own HR desk on the phone, with check-in, leave requests and balances, and payslips in an app built for Android and iOS.',
        'Alongside the product sit free tools for anyone running payroll in Nepal: calculators for salary tax, SSF, gratuity, in-hand salary, and Dashain allowance, a Nepali date converter, and salary sheet and attendance register templates.',
        'It is our second SaaS product after NepEdu, and the least forgiving: payroll leaves no room for a rounding error. The approval workflow, the company isolation, and the audit trail built here are the patterns we now bring to every client system that moves money.',
      ],
      highlights: [
        { title: 'Maker-checker, enforced', text: 'Six payroll states with separation of duties, so the person who prepares a payroll can never be the one who approves it.' },
        { title: 'Bikram Sambat arithmetic', text: 'Months of 29 to 32 days, a Shrawan-to-Ashadh fiscal year, and SSF, PF, CIT, and TDS from a versioned, accountant-verified policy.' },
        { title: 'Attendance from any source', text: 'Rotating QR check-in, ZKTeco device push, spreadsheet import, and offline punches that sync later, all feeding one audited register.' },
        { title: 'Bank-ready outputs', text: 'A signed salary register PDF, branded payslips, and CSV or XLSX bank files, all from a frozen, checksummed payroll.' },
      ],
      stack: ['Node.js & Express', 'Prisma & PostgreSQL', 'React, Vite & Tailwind', 'React Native (Expo)', 'Astro', 'Docker & Caddy'],
    },
    externalLink: 'https://myhrhouse.com/',
    films: [
      {
        src: '/works/myhrhouse/emblem-build.svg',
        poster: '/works/myhrhouse/emblem-still.svg',
        title: 'The emblem, built',
        orientation: 'landscape',
        kind: 'sting',
        ground: '#FFF1EE',
      },
      { src: '/works/myhrhouse/promo.mp4', poster: '/works/myhrhouse/promo-poster.webp', title: 'The promo film', orientation: 'portrait' },
    ],
  },
  {
    slug: 'pixeryhub',
    tier: 'feature',
    films: [
      { src: '/works/pixeryhub/birthday-wish.mp4', poster: '/works/pixeryhub/birthday-wish-poster.webp', title: 'A birthday wish, sent in any chat', orientation: 'portrait' },
    ],
    brand: { bg: '#1B1C20', fg: '#F5F2EC' },
    frameIcon: '/works/pixeryhub/ph-logo.webp',
    frame: 'window',
    title: 'PixeryHub',
    tagline: 'Inspiring pixels for inspired people',
    description:
      'A platform offering free 4K/HD wallpapers, live backgrounds, and digital creative tools.',
    seoDescription:
      'Case study: PixeryHub, a platform for free 4K and HD wallpapers, live backgrounds, and creative tools on the web and Android, built by The Brilliant Ideas.',
    longDescription:
      'PixeryHub brings free 4K and HD wallpapers, live backgrounds, and handy digital tools to a global audience, available on the web and as an Android app on the Play Store.',
    image: '/works/pixeryhub/image1.webp',
    gallery: [
      '/works/pixeryhub/ph-ios1.webp',
      '/works/pixeryhub/ph-ios2.webp',
      '/works/pixeryhub/ph-ios3.webp',
      '/works/pixeryhub/image1.webp',
    ],
    webShots: [
      '/works/pixeryhub/image2.webp',
      '/works/pixeryhub/image3.webp',
      '/works/pixeryhub/image4.webp',
    ],
    tags: ['Mobile App', 'Web App', 'Design Tools'],
    date: 'December 2024',
    year: 2024,
    caseStudy: {
      projectType: 'Content platform, web and Android',
      role: 'Product, design, web and mobile development, infrastructure',
      challenge: [
        'Wallpaper sites are among the worst-behaved properties on the web. The product is large images, the business model is advertising, and the two combine into pages that take ten seconds to load, shift under your thumb as banners arrive, and bury the download button behind three interstitials. The category is enormous and almost nobody in it respects the visitor.',
        'PixeryHub was our attempt at the opposite: a library of free 4K and HD wallpapers, live backgrounds, and small creative tools, on a site and an app that stay fast while serving genuinely heavy content to a global audience.',
      ],
      approach: [
        'Everything followed from one constraint: a 4K image is several megabytes, and the visitor must never wait for one they have not asked for. Browsing serves aggressively compressed previews in modern formats at the exact size the grid displays, and the full-resolution file is fetched only on an explicit download. That single decision is most of the difference between this and the rest of the category.',
        'Delivery is handled at the edge rather than from an origin server, so a visitor in Manila and a visitor in Biratnagar are served from somewhere near them. For a product whose entire payload is static files, this is the cheapest performance win available and it is the one competitors most often skip.',
        'The interface was designed as a grid that loads progressively and reserves space for every thumbnail before it arrives, which eliminates the layout shift that makes these sites so unpleasant to use. Then the same content model was built out as an Android app so the library works offline once saved.',
        'The creative tools came last and deliberately small: a few things people actually wanted to do with an image, rather than a feature list.',
      ],
      outcome: [
        'PixeryHub runs at pixeryhub.com and as an Android app on the Google Play Store, serving free 4K and HD wallpapers, live backgrounds, and creative tools to a global audience.',
        'It is also our proving ground for image-heavy delivery. The pipeline built here, preview transforms, edge caching, and progressive grids, is the same one we now bring to client e-commerce and gallery work.',
      ],
      highlights: [
        { title: 'Two-tier image pipeline', text: 'Compressed, correctly sized previews for browsing; full 4K files fetched only on an explicit download.' },
        { title: 'Edge delivery', text: 'Static assets served from a CDN near the visitor rather than from a single origin, which for a global audience is the whole game.' },
        { title: 'Grid without layout shift', text: 'Space reserved for every thumbnail before it loads, so the page never jumps while you are reaching for something.' },
        { title: 'Web and Android from one library', text: 'A shared content model behind both, so the app works offline once wallpapers are saved.' },
      ],
      stack: ['Next.js', 'Cross-platform mobile', 'CDN & edge caching', 'Image transformation pipeline', 'Cloud storage'],
    },
    externalLink: 'https://pixeryhub.com/',
    appLink: 'https://play.google.com/store/apps/details?id=com.pixeryhub.app',
  },
  {
    slug: 'brilliant-chess',
    tier: 'feature',
    brand: { bg: '#B94E12', fg: '#FFF4EA' },
    frameIcon: '/works/chess/icon-without-bg.webp',
    frame: 'window',
    title: 'The Brilliant Chess',
    tagline: 'Master the game, your way',
    description:
      'A fully-featured chess game with online multiplayer, local play, and Bluetooth connectivity.',
    seoDescription:
      'Case study: The Brilliant Chess, our own mobile chess game with online multiplayer, pass-and-play, and Bluetooth matches that work with no internet at all.',
    longDescription:
      'The Brilliant Chess is our own product, a polished mobile chess experience built from the ground up. Play online against friends, pass-and-play locally, or connect over Bluetooth when there is no internet at all. Designed for everyone from casual players to club regulars.',
    image: '/works/chess/1.webp',
    gallery: [
      '/works/chess/c1.webp',
      '/works/chess/c2.webp',
      '/works/chess/c3.webp',
      '/works/chess/c4.webp',
      '/works/chess/c5.webp',
      '/works/chess/c6.webp',
    ],
    tags: ['Mobile App', 'Game', 'Multiplayer'],
    date: 'January 2025',
    year: 2025,
    caseStudy: {
      projectType: 'Mobile game, our own product',
      role: 'Game design, mobile development, multiplayer infrastructure',
      challenge: [
        'Chess is the most thoroughly solved problem in mobile gaming. There are hundreds of chess apps, several of them excellent and free, so building another one only makes sense if you are answering something the good ones do not.',
        'The thing they mostly assume is connectivity. Almost every strong chess app treats an internet connection as a given, which is a reasonable assumption in some markets and a poor one here. We wanted a chess game that was fully playable with two people in a room and no network at all, and that behaved correctly when a connection dropped mid-game rather than simply losing the match.',
      ],
      approach: [
        'We built three distinct play modes rather than one with fallbacks: online multiplayer, pass-and-play on a single device, and direct Bluetooth play between two phones with no internet involved. Bluetooth is the one nobody else bothers with, and it is the mode that makes the app useful on a bus, in a village with no coverage, or during a power cut.',
        'The move engine and rules validation were written to run entirely on the device, so the board is always authoritative locally and never waits on a server to tell you whether your knight can move. Online play then reconciles state rather than driving it, which is what makes a dropped connection recoverable instead of fatal.',
        'On the interface we went in the opposite direction from most of the category: no clutter around the board, no interruption between moves, and piece and board styling that stays legible on a small screen rather than being decorative at the cost of readability.',
        'Because this is our own product rather than a client build, we also carried it through the whole post-launch reality ourselves: store listing, review submission, crash reports from real devices, and version updates.',
      ],
      outcome: [
        'The Brilliant Chess ships with online multiplayer, local pass-and-play, and offline Bluetooth play, and is distributed both through the store and as a direct APK download from this site.',
        'It is one of the products that gives us the right to talk about app development at all. Everything we know about store review, crash triage, and the difference between a build that works and a build people keep, we learned partly here.',
      ],
      highlights: [
        { title: 'Offline Bluetooth play', text: 'Two phones, one game, no internet. The mode almost no chess app implements, and the one that matters most where coverage is uneven.' },
        { title: 'On-device rules engine', text: 'Move validation runs locally, so the board never waits on a server and a dropped connection is recoverable rather than a forfeit.' },
        { title: 'Three modes, one product', text: 'Online, pass-and-play, and Bluetooth, each a first-class mode rather than a degraded fallback.' },
        { title: 'A board that gets out of the way', text: 'Deliberately quiet interface design, because the thing you came to look at is thirty-two pieces on sixty-four squares.' },
      ],
      stack: ['Cross-platform mobile', 'Realtime multiplayer', 'Bluetooth peer-to-peer', 'On-device game engine'],
    },
    apkLink: '/works/chess/the-brilliant-chess.apk',
    films: [
      { src: '/works/chess/promo.mp4', poster: '/works/chess/promo-poster.webp', title: 'The launch film', orientation: 'landscape' },
    ],
  },
  {
    slug: 'confidia',
    tier: 'feature',
    brand: { bg: '#2E5E4E', fg: '#F0F5EF' },
    frameIcon: '/works/confidia/confidia-logo.webp',
    frame: 'window',
    frameShot: '/works/confidia/confidia-framecrop.webp',
    title: 'Confidia',
    tagline: 'Build confidence for real connection',
    description:
      'An AI-powered confidence coach that helps you practice conversations and connect for real.',
    seoDescription:
      'Case study: Confidia, an AI confidence coach app with a message assistant, daily challenges, and a confidence score, designed and built by The Brilliant Ideas.',
    longDescription:
      'Confidia is a personal confidence coach in your pocket. An AI message assistant helps you find the right words, daily challenges build social courage step by step, and a confidence score tracks your progress over time — so real conversations stop feeling scary.',
    image: '/works/confidia/confidia-feature.webp',
    gallery: [
      '/works/confidia/confidia-1.webp',
      '/works/confidia/confidia-2.webp',
      '/works/confidia/confidia-3.webp',
      '/works/confidia/confidia-4.webp',
      '/works/confidia/confidia-5.webp',
      '/works/confidia/confidia-6.webp',
    ],
    tags: ['Mobile App', 'AI'],
    date: 'March 2026',
    year: 2026,
    externalLink: 'https://confidia.pixeryhub.com/',
    caseStudy: {
      projectType: 'AI product, mobile',
      role: 'Product design, AI integration, mobile development',
      challenge: [
        'Most apps built on language models are a chat window with a new colour scheme. The model does the work, the product does very little, and there is no reason to open it twice. We wanted to find out what an AI product looks like when the model is a component rather than the whole idea.',
        'Social confidence turned out to be a good problem for it. The difficulty is not information, everybody already knows they should start conversations, it is the gap between knowing and doing. That gap needs structure, progression, and something that notices whether you actually did the thing, none of which a chat interface provides.',
      ],
      approach: [
        'We built the product around three parts that reinforce each other. A message assistant helps you find words for a specific conversation you are actually about to have, which is the model doing what it is genuinely good at. Daily challenges provide graduated, concrete actions, which is the part that closes the knowing-doing gap. And a confidence score tracks progress over time, which is what makes returning tomorrow feel like continuing rather than starting again.',
        'The design work was mostly restraint. An app for people who feel anxious in social situations cannot itself feel like pressure, so the tone is quiet, the challenges are small, and nothing scolds you for a missed day. Streak mechanics that punish a lapse would actively work against the product’s purpose.',
        'On the engineering side, the interesting problems in an AI product are the ones around the model rather than in it: keeping responses fast enough to feel conversational, handling the request that fails or returns nothing useful, and being deliberate about what leaves the device. We treated all three as product requirements rather than infrastructure details.',
      ],
      outcome: [
        'Confidia runs as a mobile app with the message assistant, daily challenges, and confidence tracking all shipped, and there is a web presence for it at confidia.pixeryhub.com.',
        'It is the build we point to when a client asks what we mean by using AI thoughtfully: the model is load-bearing but it is not the product, and the structure around it is where the value is.',
      ],
      highlights: [
        { title: 'AI message assistant', text: 'Help finding words for a conversation you are actually about to have, which is the narrow thing language models do genuinely well.' },
        { title: 'Graduated daily challenges', text: 'Small, concrete actions that build on each other, because the problem was never a shortage of information.' },
        { title: 'Progress without punishment', text: 'A confidence score that shows movement over time, and deliberately no streak mechanic to punish the day you did not manage it.' },
        { title: 'Designed for failure states', text: 'Slow responses, empty responses, and no connection all handled as product cases rather than as errors.' },
      ],
      stack: ['Cross-platform mobile', 'Large language model API', 'Node.js', 'Secure local storage'],
    },
  },
  {
    slug: 'brilliant-sudoku',
    tier: 'more',
    brand: { bg: '#C05A10', fg: '#FFF4EA' },
    frameIcon: '/works/sudoku/sudoku-logo.webp',
    frame: 'window',
    frameShot: '/works/sudoku/sudoku-framecrop.webp',
    title: 'Brilliant Sudoku',
    tagline: 'Brilliant minds, brilliant puzzles',
    description:
      'A clean, fast sudoku game with five difficulty levels, from novice to expert.',
    seoDescription:
      'Case study: Brilliant Sudoku, our own sudoku app with five difficulty levels graded by solving technique, unlimited undo, notes, and a distraction-free board.',
    longDescription:
      'Brilliant Sudoku is puzzling without the clutter: five difficulty levels from novice to expert, unlimited undo, notes, and a distraction-free board that gets out of the way of your thinking.',
    image: '/works/sudoku/sudoku-feature.webp',
    gallery: [
      '/works/sudoku/sudoku-1.webp',
      '/works/sudoku/sudoku-2.webp',
      '/works/sudoku/sudoku-3.webp',
      '/works/sudoku/sudoku-4.webp',
    ],
    tags: ['Mobile App', 'Game', 'Puzzle'],
    date: 'March 2026',
    year: 2026,
    caseStudy: {
      projectType: 'Mobile game, our own product',
      role: 'Game design, puzzle generation, mobile development',
      challenge: [
        'Sudoku is a solved interface with an unsolved problem underneath it. The interface is a nine-by-nine grid that everyone already understands. The unsolved part is that most sudoku apps have accumulated so much around the grid, ads between puzzles, coins, daily rewards, timers you did not ask for, that the actual activity of sitting quietly with a puzzle has been crowded out of its own app.',
        'We wanted the version that respects what the player came for, and a puzzle generator good enough that the difficulty labels mean something.',
      ],
      approach: [
        'The generator came first, because it is the part players judge without knowing they are judging it. Every puzzle is generated with a guaranteed unique solution and graded by the solving techniques actually required rather than by counting empty cells, which is the lazy method that makes "expert" puzzles feel arbitrary rather than hard. Five levels, from novice to expert, that hold their meaning.',
        'Then we removed things. No interruption between puzzles, no currency, no reward loop, and no timer imposed on a player who wants to think. Unlimited undo and proper pencil notes are in, because those are tools for thinking rather than decorations around it.',
        'The board itself was designed for a thumb rather than a mouse: cell targets large enough to hit reliably, a number pad that does not require precision, and contrast high enough to read the grid outdoors in daylight, which is where a lot of phone puzzling actually happens.',
      ],
      outcome: [
        'Brilliant Sudoku ships with five graded difficulty levels, unlimited undo, pencil notes, and a board designed to be legible and quiet.',
        'It is a small product and deliberately so. It exists as proof that we will build the restrained version of something when the restrained version is the better product, which is an easier thing to claim than to demonstrate.',
      ],
      highlights: [
        { title: 'Difficulty that means something', text: 'Puzzles graded by the solving techniques they require, not by how many cells are blank.' },
        { title: 'Guaranteed unique solutions', text: 'Every generated puzzle has exactly one answer, verified before it is ever served.' },
        { title: 'Tools for thinking', text: 'Unlimited undo and proper pencil notes, with no timer forced on a player who would rather take their time.' },
        { title: 'Legible in daylight', text: 'Contrast and tap targets designed for a thumb on a phone outdoors, which is where most of this actually happens.' },
      ],
      stack: ['Cross-platform mobile', 'Constraint-based puzzle generator', 'Local persistence'],
    },
  },
  {
    slug: 'nepalinest',
    tier: 'more',
    brand: { bg: '#233242', fg: '#EFF3F6' },
    frame: 'thangka',
    title: 'NepaliNest',
    tagline: 'Your marketplace, reimagined',
    description:
      'An eCommerce platform offering a diverse marketplace for new and used products in Nepal.',
    seoDescription:
      'Case study: NepaliNest, a web marketplace for new and used products in Nepal with simple listings and Nepali wallet payments, built by The Brilliant Ideas.',
    longDescription:
      'NepaliNest is a marketplace built for Nepali buyers and sellers, with new and used products, simple listings, and a shopping experience designed around local needs.',
    image: '/works/nn/nn1.webp',
    gallery: ['/works/nn/nn2.webp'],
    webShots: ['/works/nn/nn1.webp', '/works/nn/nn3.webp', '/works/nn/nn4.webp'],
    tags: ['E-commerce', 'Web App'],
    date: 'April 2021',
    year: 2021,
    externalLink: 'https://www.nepalinest.com/',
    caseStudy: {
      projectType: 'E-commerce marketplace, web',
      role: 'Product design, full-stack development, payments, infrastructure',
      challenge: [
        'Marketplace software is built on assumptions that do not hold in Nepal. It assumes card payments, structured postal addresses, a national courier network, and a buyer who pays before receiving anything. Change any one of those and the standard platform starts fighting you; change all four and you are building rather than configuring.',
        'NepaliNest was to be a marketplace for both new and used goods, serving Nepali buyers and sellers on their own terms. Used goods add their own difficulty on top: every listing is unique, condition matters more than specification, and trust between two strangers has to be manufactured by the platform because there is no brand standing behind the item.',
      ],
      approach: [
        'We designed the checkout around cash on delivery as the primary path rather than as an afterthought, because in this market it is what most people will choose. That is not a payment option, it is an order lifecycle: confirm by phone before dispatch, track what the courier collected, and reconcile what they remitted. All of that had to exist in the admin from the first version, because retrofitting it onto live orders is genuinely painful.',
        'Addresses were taken as free text with a prominent landmark field and a required phone number, which is how deliveries in Nepal actually get found. Shipping was zoned by district rather than charged as one flat national rate, so distant orders do not quietly lose money and local ones are not overcharged.',
        'For used goods we made listing fast and condition honest: a listing flow short enough that a seller finishes it on a phone, with condition and photographs treated as the primary fields rather than as optional extras.',
        'Digital payment was added alongside through Nepali wallet gateways, with verification handled server-side rather than trusting the redirect the browser comes back with, which is the most common and most exploitable defect we find in stores built here.',
      ],
      outcome: [
        'NepaliNest runs at nepalinest.com as a marketplace for new and used products, with listings, cart and checkout, cash on delivery, digital payments, and order management.',
        'It is the oldest platform on this list and the one we have learned the most from. The e-commerce patterns we now bring to every commerce project, cash-on-delivery reconciliation, district-zoned shipping, and server-side payment verification, were all worked out here first.',
      ],
      highlights: [
        { title: 'Cash on delivery as a first-class flow', text: 'Phone confirmation, courier tracking, and remittance reconciliation built into the admin from version one, not bolted on later.' },
        { title: 'Addresses that work here', text: 'Free-text address with a prominent landmark field and a required phone number, because that is what the rider actually uses.' },
        { title: 'District-zoned shipping', text: 'Rates that reflect real distance instead of one flat national charge that loses money at one end and overcharges at the other.' },
        { title: 'Server-verified payments', text: 'Wallet transactions confirmed with the gateway server-side, never trusted from the browser redirect.' },
      ],
      stack: ['Full-stack web', 'PostgreSQL', 'Nepali wallet gateways', 'Order & inventory management', 'Cloud hosting'],
    },
  },
  {
    slug: 'the-brilliant-canvas',
    tier: 'more',
    brand: { bg: '#3B3455', fg: '#F2F0F7' },
    frame: 'thangka',
    title: 'The Brilliant Canvas',
    tagline: 'Design in three dimensions',
    description:
      'A t-shirt design studio with immersive 3D visualization powered by Three.js.',
    seoDescription:
      'Case study: The Brilliant Canvas, a browser-based t-shirt design studio where you drag, rotate, and recolor a design on a live 3D model, built with Three.js.',
    longDescription:
      'The Brilliant Canvas lets anyone design a t-shirt and see it in real time on an interactive 3D model. Drag, rotate, recolor, and export, all in the browser.',
    image: '/works/tbc/tbc3.webp',
    gallery: ['/works/tbc/tbc1.webp'],
    webShots: ['/works/tbc/tbc3.webp', '/works/tbc/TBC2.webp', '/works/tbc/tbc4.webp'],
    tags: ['3D Design', 'Web App'],
    date: 'April 2022',
    year: 2022,
    externalLink: 'https://thebrilliantcanvas.netlify.app/',
    caseStudy: {
      projectType: '3D web application',
      role: 'Product design, 3D development, frontend engineering',
      challenge: [
        'Custom apparel is bought on faith. You upload a design to a flat mockup, a rectangle sitting on a photograph of a shirt, and then you wait a week to find out whether it looks like anything. The gap between what you approved and what arrives in the post is the whole reason people hesitate.',
        'The Brilliant Canvas closes that gap by putting the design on a real three-dimensional garment you can turn in your hands. Which sounds straightforward and is not, because 3D in a browser is where good intentions go to die: the models are heavy, the shaders are expensive, and phones throttle aggressively under sustained GPU load.',
      ],
      approach: [
        'Everything was built around keeping the interactive frame rate stable on a mid-range device, because a 3D preview that stutters is worse than a flat mockup. The garment mesh was reduced to the lowest polygon count that still held its silhouette and drape, textures were baked rather than computed live wherever possible, and the render loop was written to idle when nothing is moving instead of burning battery redrawing an identical frame.',
        'The design is applied as a texture projected onto the mesh in real time, so recolouring the garment and repositioning artwork both update immediately rather than triggering a re-render you have to wait for. That immediacy is the entire point of the product: if there is a delay between dragging and seeing, the illusion of handling a real object breaks.',
        'On top of that we built a deliberately small interface: drag, rotate, recolour, export. Anything more would have turned a tool people can use in two minutes into software they have to learn.',
        'It runs entirely in the browser with nothing to install, which for a product whose job is to remove hesitation before a purchase is not a technical detail but the proposition.',
      ],
      outcome: [
        'The Brilliant Canvas runs in the browser at thebrilliantcanvas.netlify.app, letting anyone design a t-shirt and see it on an interactive 3D model they can rotate, recolour, and export from.',
        'It remains our reference for real-time 3D on the web, and the performance work it forced, mesh budgets, baked textures, and an idling render loop, is what we bring to any client project involving 3D or heavy interactive graphics.',
      ],
      highlights: [
        { title: 'Real-time 3D garment preview', text: 'A rotatable, recolourable model in the browser, so what you approve is what you are actually buying.' },
        { title: 'Built to a frame budget', text: 'Reduced mesh, baked textures, and a render loop that idles when nothing moves, because a stuttering preview is worse than none.' },
        { title: 'Live texture projection', text: 'Artwork and colour changes appear as you make them, with no wait, which is what makes it feel like an object rather than a form.' },
        { title: 'Nothing to install', text: 'Runs in any modern browser, on the theory that a download is one more reason not to bother.' },
      ],
      stack: ['Three.js', 'WebGL', 'React', 'Real-time texture mapping', 'Canvas export'],
    },
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
