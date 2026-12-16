import { createFileRoute } from '@tanstack/react-router';
import App from '../site/App';

export const Route = createFileRoute('/')({
  ssr: false,
  head: () => ({
    meta: [
      { title: 'IRIHO Kennedy Kenny' },
      { name: 'description', content: 'Portfolio of IRIHO Kennedy Kenny (Sir Kenny): frontend web development, Figma UI/UX systems, and graphic & brand design.' },
      { property: 'og:title', content: 'IRIHO Kennedy Kenny' },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: App,
});
