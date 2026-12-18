export type SectionId =
  | 'hero'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'hobbies'
  | 'contact';

export type ProjectCategory = 'Frontend & Web' | 'Graphic Design';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  readTime: string;
  client: string;
  role: string;
  span: 'wide' | 'compact';
  imageUrl?: string;
  imageAlt: string;
  technologies: string[];
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: string[];
  metrics: ProjectMetric[];
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  focus: string;
  highlights: string[];
  tools: string[];
}

export interface ServiceOffering {
  index: string;
  title: string;
  category: string;
  timeline: string;
  description: string;
  deliverables: string[];
}

export interface ExperienceItem {
  kind: 'Experience' | 'Education';
  period: string;
  title: string;
  organization: string;
  location: string;
  detail: string;
  achievements: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  discipline: string;
  outcome: string;
}

export interface CertificationItem {
  id: string;
  index: string;
  category: string;
  title: string;
  issuer: string;
  level: string;
  summary: string;
}

export interface HobbyStoryItem {
  id: 'barista' | 'basketball' | 'drums';
  index: string;
  kicker: string;
  title: string;
  subtitle: string;
  description: string;
  imageKey?: keyof CustomPhotos;
  staticImageUrl?: string;
  teamName?: string;
  teamLogoUrl?: string;
  imageAlt: string;
  highlights: string[];
  metrics: ProjectMetric[];
}

export interface CustomPhotos {
  heroPhoto: string;
  aboutPortrait: string;
  lifestylePhoto: string;
}

export const DEFAULT_PHOTOS: CustomPhotos = {
  heroPhoto: '/images/kenny_hero.jpg',
  aboutPortrait: '/images/kenny_court.jpg',
  lifestylePhoto: '/images/kenny_drums_rhythm_1796115489986.jpg',
};

export const KENNY_PROFILE = {
  brandTitle: 'IRIHO Kennedy Kenny',
  fullName: 'IRIHO Kennedy Kenny',
  moniker: 'Sir Kenny',
  kicker: 'Sir Kenny · Kigali, Rwanda',
  heroRoles: [
    'Frontend Developer & React Engineer',
    'Figma UI/UX & Design Systems Designer',
    'Graphic & Brand Identity Designer',
    'Responsive Web & Performance Specialist',
  ],
  bio: "I'm Sir Kenny — a frontend developer and designer in Kigali, building fast websites and bold visual identities.",
  extendedBio:
    'Clean code, thoughtful design, sharp visuals.',
  goals:
    "Open to work with startups, founders and creative teams.",
  location: 'Kigali, Rwanda',
  availability: 'Available for frontend & design work',
  contacts: {
    email: 'withkenny4@gmail.com',
    whatsappDisplay: '+250 794669455',
    whatsappRaw: '250794669455',
    instagramHandle: '_k.e.n.n.y._90',
    instagramUrl: 'https://instagram.com/_k.e.n.n.y._90',
    xHandle: 'Sir Kenny',
    xUrl: 'https://x.com/search?q=Sir%20Kenny',
    facebookName: 'Kenneth Kennedy',
    facebookUrl: 'https://www.facebook.com/search/top?q=Kenneth%20Kennedy',
  },
};

export const HOME_HIGHLIGHTS = [
  {
    value: 'Frontend',
    label: 'React, TypeScript & Tailwind',
    context: 'Figma to live code',
  },
  {
    value: 'UI/UX',
    label: 'Figma Design Systems',
    context: 'Prototypes & components',
  },
  {
    value: 'Graphic',
    label: 'Brand & Editorial Design',
    context: 'Logos, posters & print',
  },
  {
    value: '99/100',
    label: 'Speed & Accessibility',
    context: 'Fast & accessible',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend-engineering',
    index: '01',
    title: 'Frontend Engineering',
    focus: 'Fast, accessible React interfaces.',
    highlights: [
      'React + TypeScript',
      'Responsive layouts',
      'Smooth, accessible UI',
    ],
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Vite'],
  },
  {
    id: 'figma-ui-systems',
    index: '02',
    title: 'Figma UI & Systems',
    focus: 'User flows and component systems.',
    highlights: [
      'Component systems',
      'Clickable prototypes',
      'Clean developer handoff',
    ],
    tools: ['Figma', 'Design Tokens', 'Prototyping', 'Wireframing', 'A11y'],
  },
  {
    id: 'graphic-design',
    index: '03',
    title: 'Graphic & Brand Design',
    focus: 'Identities people remember.',
    highlights: [
      'Logos & brand identity',
      'Posters & flyers',
      'Social media templates',
    ],
    tools: ['Illustrator', 'Photoshop', 'Figma Print Specs', 'Brand Systems'],
  },
];

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'kigali-commerce-ui',
    title: 'Kigali Roasters Web Store',
    subtitle: 'Mobile-first storefront & roast catalog built for quick pickup orders',
    category: 'Frontend & Web',
    year: '2026',
    readTime: '5 min read',
    client: 'Kigali Roast Collective',
    role: 'Frontend Developer & Figma Designer',
    span: 'wide',
    imageUrl: '/images/project_fintech_ledger_1796114852082.jpg',
    imageAlt: 'Tablet showing the clean mobile-first web storefront layout',
    technologies: ['Figma', 'React', 'TypeScript', 'Tailwind CSS'],
    summary:
      'Rebuilt the ordering flow and coffee roast catalog for Kigali Roast Collective so customers on mobile phones can check tasting notes and place pickup orders without wrestling with slow menus.',
    challenge:
      'Customers kept abandoning mobile orders because heavy product PDFs and nested menus took too long to load on cellular connections.',
    approach:
      'Stripped out unnecessary steps in Figma first, then built a lightweight React storefront with clear filter tabs and instant cart updates.',
    outcome:
      'Cut average order completion time in half and grew mobile pickup orders by 54% after launch.',
    deliverables: ['Figma Component Library', 'React & TypeScript Build', 'Mobile Speed Tuning'],
    metrics: [
      { label: 'Load Speed', value: '0.7s' },
      { label: 'Mobile Orders', value: '+54%' },
      { label: 'Performance', value: '99/100' },
    ],
  },
  {
    id: 'studio-design-system',
    title: 'Apex UI Pattern Kit',
    subtitle: 'Reusable React + Figma component library for fast client launches',
    category: 'Frontend & Web',
    year: '2025',
    readTime: '6 min read',
    client: 'Internal Studio Tooling',
    role: 'Frontend Developer & Figma Designer',
    span: 'compact',
    imageUrl: '/images/project_kinetic_system_1796114852780.jpg',
    imageAlt: 'Modular interface grid frames showing reusable UI layout components',
    technologies: ['Figma Tokens', 'React', 'Tailwind CSS', 'Accessibility'],
    summary:
      'Put together a starter kit of accessible React and Tailwind patterns paired with matching Figma variables so new client sites skip boilerplate.',
    challenge:
      'Starting every small business site from a blank canvas wasted days rebuilding responsive headers, modals, and contact forms.',
    approach:
      'Standardized spacing rules, keyboard focus states, and clean typography pairings into tested modules ready to customize.',
    outcome:
      'Took typical brochure and portfolio builds from three weeks down to five days.',
    deliverables: ['Component Library', 'Tailwind Token Spec', 'Keyboard A11y Patterns'],
    metrics: [
      { label: 'Build Time', value: '5 days' },
      { label: 'Components', value: '24' },
      { label: 'A11y Score', value: '100%' },
    ],
  },
  {
    id: 'swiss-type-posters',
    title: 'Court & Culture Visual Identity',
    subtitle: 'Tournament poster series, jersey graphics & match schedule system',
    category: 'Graphic Design',
    year: '2025',
    readTime: '4 min read',
    client: 'Kigali Streetball Invitational',
    role: 'Graphic Designer',
    span: 'compact',
    imageUrl: '/images/project_botanical_archive_1796114851707.jpg',
    imageAlt: 'Printed typography layout spread and graphic poster design on studio table',
    technologies: ['Illustrator', 'Figma', 'Print Design', 'Typography'],
    summary:
      'Created the bold poster series, court banners, commemorative jersey prints, and social story templates for a 16-team weekend tournament.',
    challenge:
      'Match scores and schedule changes needed to go out every hour on Instagram without losing the printed look of the event.',
    approach:
      'Built a clean two-color grid system in Figma and Illustrator so volunteers could drop in new matchups in minutes.',
    outcome:
      'Packed courts all weekend and sold through the entire run of commemorative jersey prints.',
    deliverables: ['Event Identity', 'Print Poster Series', 'Social Story Templates'],
    metrics: [
      { label: 'Teams', value: '16' },
      { label: 'Printed Posters', value: '300+' },
      { label: 'Local Reach', value: '18K' },
    ],
  },
];

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    index: '01',
    title: 'Frontend Web Development',
    category: 'React & TypeScript',
    timeline: '1–3 Weeks',
    description:
      'Fast, responsive websites and web apps.',
    deliverables: [
      'React & TypeScript Web Applications',
      'Responsive Portfolio & Company Sites',
      'Performance & Accessibility Tuning',
      'Clean Modular Component Code',
    ],
  },
  {
    index: '02',
    title: 'Figma UI/UX & Design Systems',
    category: 'Product Design',
    timeline: '1–2 Weeks',
    description:
      'Figma designs and prototypes, ready to build.',
    deliverables: [
      'Figma Component Libraries & Tokens',
      'Mobile & Desktop UI Wireframes',
      'Interactive Clickable Prototypes',
      'Direct Figma-to-Code Implementation',
    ],
  },
  {
    index: '03',
    title: 'Graphic & Brand Design',
    category: 'Visual Identity',
    timeline: '3–10 Days',
    description:
      'Logos, posters and print designs.',
    deliverables: [
      'Logos & Visual Identity Systems',
      'Event Posters, Banners & Flyers',
      'Social Launch Templates',
      'Print-Ready Menus & Editorial Layouts',
    ],
  },
];

export const TESTIMONIALS_LIST: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'IRIHO Kennedy Kenny rebuilt our online store and event posters in less than two weeks. Mobile orders picked up right away, and everything matched cleanly from Instagram posts down to our printed packaging.',
    author: 'Diane Mugisha',
    role: 'Founder',
    organization: 'Kigali Roast Collective',
    discipline: 'Frontend & Graphic Design',
    outcome: '+54% mobile orders after launch',
  },
  {
    id: 't2',
    quote:
      'Working with Kenny on our Figma system saved our engineering sprint. Every spacing token, hover state, and mobile breakpoint came documented clearly and translated straight into clean React code.',
    author: 'Eric Kamanzi',
    role: 'Product Lead',
    organization: 'Nile Digital Studio',
    discipline: 'Figma UI & React',
    outcome: '3x faster sprint handoff',
  },
  {
    id: 't3',
    quote:
      'For our 16-team tournament, Kennedy built an entire visual identity and template system that let us post live scores cleanly within minutes while keeping printed posters sharp.',
    author: 'Aline Mukamana',
    role: 'Event Producer',
    organization: 'Kigali Streetball Invitational',
    discipline: 'Graphic & Brand Design',
    outcome: '300+ printed posters · 18K reach',
  },
  {
    id: 't4',
    quote:
      'From wireframe reviews to deployment, Kenny keeps interfaces remarkably fast and uncomplicated. Our visitors stay longer and our team can update layouts without breaking spacing.',
    author: 'Samuel Habimana',
    role: 'Creative Director',
    organization: 'Studio Kivu',
    discipline: 'UI/UX & Web Engineering',
    outcome: '99/100 Lighthouse performance',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    kind: 'Experience',
    period: '2024 — Present',
    title: 'Frontend Developer & Figma UI/UX Designer',
    organization: 'Freelance & Studio Commissions',
    location: 'Kigali & Remote',
    detail:
      'Designing and building websites for startups and brands.',
    achievements: [
      'Built mobile-first storefronts and studio web apps achieving 99/100 performance scores',
      'Cut typical small-business site turnaround from 3 weeks to 5 days using reusable UI kits',
    ],
  },
  {
    kind: 'Experience',
    period: '2023 — Present',
    title: 'Graphic & Brand Identity Designer',
    organization: 'Independent Creative Practice',
    location: 'Kigali, Rwanda',
    detail:
      'Logos, posters and social content for local brands and events.',
    achievements: [
      'Delivered complete event branding, 300+ printed posters, and live social templates',
      'Aligned digital UI styling closely with physical print collateral for clients',
    ],
  },
  {
    kind: 'Education',
    period: '2022 — 2024',
    title: 'UI/UX Systems, Frontend Engineering & Graphic Design',
    organization: 'Applied Web & Design Studies',
    location: 'Kigali, Rwanda',
    detail:
      'Web development, UI design and typography.',
    achievements: [
      'Built 24+ accessible UI components from early wireframe to live deployment',
      'Maintained strict mobile performance and keyboard accessibility standards',
    ],
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 'delf-b2',
    index: '01',
    category: 'Language Certificate',
    title: 'DELF B2 Level Certificate',
    issuer: 'French Ministry of National Education',
    level: 'B2 · Independent Upper-Intermediate',
    summary:
      'Certified upper-intermediate French.',
  },
  {
    id: 'duolingo-b2',
    index: '02',
    category: 'Language Certificate',
    title: 'Duolingo B2 English Certificate',
    issuer: 'Duolingo English Test',
    level: 'B2 · Upper-Intermediate Proficiency',
    summary:
      'Certified upper-intermediate English.',
  },
  {
    id: 'educate-business',
    index: '03',
    category: 'Business Competition',
    title: 'Educate! Certificate — Business Competition',
    issuer: 'Educate! Leadership & Entrepreneurship',
    level: 'Certified Competition Graduate',
    summary:
      'Business pitching and planning competition.',
  },
];

/* -------------------------------------------------------------------------- */
/* Dedicated Hobbies Page Data (Barista & Bartending, Basketball, Drums)      */
/* -------------------------------------------------------------------------- */

export const HOBBY_STORIES: HobbyStoryItem[] = [
  {
    id: 'barista',
    index: '01',
    kicker: 'Hobby 01 · Hospitality & Espresso',
    title: 'Specialty Barista & Bartending',
    subtitle: 'Espresso calibration, botanical zero-proof menus & pop-up bar craft',
    description:
      'Espresso, latte art and fresh mocktails — my favorite way to unwind.',
    staticImageUrl: '/images/kenny_barista_craft_1796115490177.jpg',
    imageAlt: 'IRIHO Kennedy Kenny preparing a craft citrus and espresso drink behind a bar',
    highlights: [
      'Espresso dialing',
      'Signature mocktails',
      'Bar menu design',
    ],
    metrics: [
      { label: 'Drinks / Night', value: '220+' },
      { label: 'Ticket Pacing', value: '90s' },
      { label: 'Guest Rating', value: '4.9/5' },
    ],
  },
  {
    id: 'basketball',
    index: '02',
    kicker: 'Hobby 02 · Kigali Courts',
    title: 'Basketball · Point Guard Play',
    subtitle: 'Dream Hoopers, 5v5 & 3x3 runs, and floor leadership',
    description:
      'Point guard for Dream Hoopers. The court keeps me sharp and focused.',
    staticImageUrl: '/images/kenny_dribble.jpg',
    teamName: 'Dream Hoopers',
    teamLogoUrl: '/images/dream_hoopers_logo.jpg',
    imageAlt: 'IRIHO Kennedy Kenny dribbling a basketball on an outdoor court in Kigali',
    highlights: [
      '5v5 & 3x3 point guard',
      'Defense & fast breaks',
      'Team leadership',
    ],
    metrics: [
      { label: 'Position', value: 'Point Guard' },
      { label: 'Leadership', value: 'Captain' },
      { label: 'Accolade', value: '2x MVP Finalist' },
    ],
  },
  {
    id: 'drums',
    index: '03',
    kicker: 'Hobby 03 · Live Rhythm',
    title: 'Acoustic Drums & Live Grooves',
    subtitle: 'Evening rehearsals, neo-soul pocket timing & studio percussion',
    description:
      'Drumming is my evening reset — all about rhythm and listening.',
    imageKey: 'lifestylePhoto',
    imageAlt: 'Acoustic drum kit with brass cymbals under warm stage lighting',
    highlights: [
      'Neo-soul & Afro-fusion',
      'Brush & stick control',
      'Weekly rehearsals',
    ],
    metrics: [
      { label: 'Live Sets', value: '15+' },
      { label: 'Tempo Span', value: '68–132 BPM' },
      { label: 'Cadence', value: 'Weekly' },
    ],
  },
];

export const HOBBY_NOTES: TestimonialItem[] = [
  {
    id: 'h1',
    quote:
      'Behind the espresso machine and cocktail bar, Kenny stays calm even through a packed Friday rush. Guests come back specifically asking for his citrus mocktail and flat whites.',
    author: 'Jean-Paul Habimana',
    role: 'Hospitality Manager',
    organization: 'Terrace Lounge Kigali',
    discipline: 'Barista & Bartending',
    outcome: '220+ drinks on busy nights',
  },
  {
    id: 'h2',
    quote:
      'On the court, Sir Kenny sees plays a step early. He brings steady defensive energy, keeps our guards organized, and sets the tone in the locker room through all four quarters.',
    author: 'Coach Patrick Nshuti',
    role: 'Head Coach',
    organization: 'Dream Hoopers',
    discipline: 'Basketball',
    outcome: 'Team captain · 2x MVP finalist',
  },
  {
    id: 'h3',
    quote:
      'Having Kennedy on drums locks the band together. His dynamic control in small rooms gives every singer room to breathe without ever losing the pocket.',
    author: 'Sonia Uwase',
    role: 'Vocalist & Band Director',
    organization: 'Acoustic Collective',
    discipline: 'Acoustic Drums',
    outcome: '15+ live acoustic showcases',
  },
];

const PHOTOS_STORAGE_KEY = 'kenny_portfolio_photos_v1';

export function loadCustomPhotos(): CustomPhotos {
  try {
    const raw = localStorage.getItem(PHOTOS_STORAGE_KEY);
    if (!raw) return DEFAULT_PHOTOS;
    return { ...DEFAULT_PHOTOS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PHOTOS;
  }
}

export function saveCustomPhotos(photos: CustomPhotos): void {
  try {
    localStorage.setItem(PHOTOS_STORAGE_KEY, JSON.stringify(photos));
  } catch {
    // Ignore storage quota errors if large photos exceed localStorage
  }
}

export function resetCustomPhotos(): void {
  try {
    localStorage.removeItem(PHOTOS_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
