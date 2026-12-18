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
  bio: "Known around Kigali as Sir Kenny, I'm a Frontend Developer, Figma UI/UX Designer, and Graphic Designer building fast, accessible web interfaces and distinct visual identities.",
  extendedBio:
    'My work lives at the intersection of clean React & TypeScript engineering, thoughtful Figma design systems, and crisp editorial visual direction built to perform across every screen.',
  goals:
    "Right now I'm partnering with startups, founders, and creative teams on web applications, reusable UI component libraries, and brand visual identities from concept to live deployment.",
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
    context: 'Production interfaces built directly from Figma specs',
  },
  {
    value: 'UI/UX',
    label: 'Figma Design Systems',
    context: 'Component libraries, prototypes & clean handoff',
  },
  {
    value: 'Graphic',
    label: 'Brand & Editorial Design',
    context: 'Visual identities, posters & print layouts',
  },
  {
    value: '99/100',
    label: 'Speed & Accessibility',
    context: 'Semantic markup, keyboard focus & sub-second loads',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend-engineering',
    index: '01',
    title: 'Frontend Engineering',
    focus: 'Shipping fast, accessible React and TypeScript interfaces built with semantic HTML and crisp motion.',
    highlights: [
      'Modular React + TypeScript architecture & reusable UI primitives',
      'Responsive Tailwind CSS layouts tuned for mobile and widescreen',
      'Clean state management, keyboard accessibility & smooth transitions',
    ],
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Vite'],
  },
  {
    id: 'figma-ui-systems',
    index: '02',
    title: 'Figma UI & Systems',
    focus: 'Structuring user flows, tokens, and component libraries that bridge design and engineering cleanly.',
    highlights: [
      'Auto-layout component systems, color variables & spacing scales',
      'Interactive prototypes tested for real mobile and desktop flows',
      'Clear developer handoff specs with zero guesswork',
    ],
    tools: ['Figma', 'Design Tokens', 'Prototyping', 'Wireframing', 'A11y'],
  },
  {
    id: 'graphic-design',
    index: '03',
    title: 'Graphic & Brand Design',
    focus: 'Giving products, studios, and local campaigns a clear editorial identity people remember.',
    highlights: [
      'Brand marks, typography pairings & balanced color direction',
      'Editorial posters, campaign banners, flyers & print collateral',
      'Ready-to-publish social templates for fast team updates',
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
      'Custom responsive websites, interactive portfolios, and production React & TypeScript web applications built for fast load times and clean accessibility.',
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
      'User flows, clickable Figma prototypes, and scalable auto-layout component libraries structured for seamless developer handoff.',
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
      'Logos, typography systems, event posters, campaign flyers, and print collateral crafted with disciplined editorial layout.',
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
      'Designing component libraries in Figma and shipping responsive React & TypeScript websites, storefronts, and interactive web experiences for startups and brands.',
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
      'Creating cohesive visual identities, Swiss-grid event posters, print collateral, and social launch templates for local brands and cultural events.',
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
      'Focused study in semantic HTML, React & TypeScript architecture, Figma auto-layout systems, web accessibility, and editorial print typography.',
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
      'Officially certified French B2 proficiency—supporting clear technical collaboration, client presentations, structured persuasion, and fluent written communication.',
  },
  {
    id: 'duolingo-b2',
    index: '02',
    category: 'Language Certificate',
    title: 'Duolingo B2 English Certificate',
    issuer: 'Duolingo English Test',
    level: 'B2 · Upper-Intermediate Proficiency',
    summary:
      'Verified B2 proficiency across English reading, writing, listening, and speaking for remote software teams, product documentation, and international client briefs.',
  },
  {
    id: 'educate-business',
    index: '03',
    category: 'Business Competition',
    title: 'Educate! Certificate — Business Competition',
    issuer: 'Educate! Leadership & Entrepreneurship',
    level: 'Certified Competition Graduate',
    summary:
      'Earned through competitive business pitching, market discovery, financial planning, and designing practical venture solutions.',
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
      'Away from code and design, I love the tactile rhythm behind an espresso bar—dialing in single-origin Rwandan Bourbon beans, steaming silky micro-foam, and mixing seasonal hibiscus and citrus mocktails for weekend gallery pop-ups.',
    staticImageUrl: '/images/kenny_barista_craft_1796115490177.jpg',
    imageAlt: 'IRIHO Kennedy Kenny preparing a craft citrus and espresso drink behind a bar',
    highlights: [
      'Dialing 1:2.0 espresso extractions and calibrating grind size by humidity',
      'Pre-batching hibiscus and citrus reductions for effortless service flow',
      'Designing printed bar cards alongside consistent signature pours',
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
      'Running point guard keeps me sharp physically and mentally. Reading defenses a step early, communicating switches, and keeping teammates composed late in the fourth quarter mirrors the calm focus I bring to tight product sprints.',
    staticImageUrl: '/images/kenny_dribble.jpg',
    teamName: 'Dream Hoopers',
    teamLogoUrl: '/images/dream_hoopers_logo.jpg',
    imageAlt: 'IRIHO Kennedy Kenny dribbling a basketball on an outdoor court in Kigali',
    highlights: [
      'Point guard floor general across 5v5 and 3x3 local Kigali competitions',
      'Perimeter defensive energy and fast-break decision-making',
      'Team captaincy focused on communication and poise under pressure',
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
      'Sitting behind an acoustic maple kit is my favorite evening reset. Small-room acoustic sessions leave nowhere to hide—every dynamic shift and pocket groove relies on listening closely to vocalists and keys.',
    imageKey: 'lifestylePhoto',
    imageAlt: 'Acoustic drum kit with brass cymbals under warm stage lighting',
    highlights: [
      'Steady pocket grooves across neo-soul, Afro-fusion, and acoustic showcases',
      'Dynamic brush and stick control tailored for intimate rooms',
      'Weekly rehearsals and local studio percussion collaborations',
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
