import { ClientOnly, createFileRoute } from '@tanstack/react-router';
import PortfolioApp from '../site/App';

const title = 'IRIHO Kennedy Kenny';
const description =
  'Portfolio of IRIHO Kennedy Kenny (Sir Kenny), frontend developer, Figma UI/UX designer, and graphic & brand designer based in Kigali, Rwanda.';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'profile' },
      { property: 'og:image', content: 'https://kenny.zite.so/images/kenny_hero.jpg' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: 'https://kenny.zite.so/' }],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: 'IRIHO Kennedy Kenny',
          alternateName: 'Sir Kenny',
          jobTitle: 'Frontend Developer & Designer',
          address: { '@type': 'PostalAddress', addressLocality: 'Kigali', addressCountry: 'RW' },
          url: 'https://kenny.zite.so/',
        }),
      },
    ],
  }),
  ssr: false,
  component: () => (
    <ClientOnly fallback={null}>
      <PortfolioApp />
    </ClientOnly>
  ),
});
