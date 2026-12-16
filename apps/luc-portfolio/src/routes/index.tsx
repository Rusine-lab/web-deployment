import { createFileRoute } from '@tanstack/react-router';
import App from '../site/App';

const SITE_URL = 'https://kenny.zite.so/';
const DESCRIPTION =
  'IRIHO Kennedy Kenny (Sir Kenny) is a frontend developer, Figma UI/UX designer and graphic & brand designer based in Kigali, Rwanda. See his portfolio, projects and contact details.';

const PERSON_JSON_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'IRIHO Kennedy Kenny',
  alternateName: ['Sir Kenny', 'Kennedy Kenny', 'Kenny Iriho'],
  url: SITE_URL,
  image: `${SITE_URL}images/hero_studio_portrait_1796114850714.jpg`,
  jobTitle: 'Frontend Developer & Graphic Designer',
  email: 'mailto:withkenny4@gmail.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Kigali', addressCountry: 'RW' },
  knowsAbout: ['Frontend development', 'React', 'Figma', 'UI/UX design', 'Graphic design', 'Brand design'],
  sameAs: ['https://instagram.com/_k.e.n.n.y._90'],
});

export const Route = createFileRoute('/')({
  ssr: false,
  head: () => ({
    meta: [
      { title: 'IRIHO Kennedy Kenny' },
      { name: 'description', content: DESCRIPTION },
      { property: 'og:title', content: 'IRIHO Kennedy Kenny' },
      { property: 'og:description', content: DESCRIPTION },
      { property: 'og:type', content: 'profile' },
      { property: 'og:url', content: SITE_URL },
      { property: 'og:image', content: `${SITE_URL}images/hero_studio_portrait_1796114850714.jpg` },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: SITE_URL }],
    scripts: [{ type: 'application/ld+json', children: PERSON_JSON_LD }],
  }),
  component: App,
});
