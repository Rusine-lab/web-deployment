import { createFileRoute } from '@tanstack/react-router';
import App from '../site/App';

export const Route = createFileRoute('/')({
  ssr: false,
  head: () => ({
    meta: [
      { title: 'IRIHO Kennedy Kenny (Sir Kenny) — Frontend Developer, Figma Expert & Graphic Designer' },
      { name: 'description', content: 'Portfolio of IRIHO Kennedy Kenny (Sir Kenny): frontend web development, Figma UI/UX systems, and graphic & brand design.' },
      { property: 'og:title', content: 'IRIHO Kennedy Kenny (Sir Kenny) — Frontend Developer, Figma Expert & Graphic Designer' },
      { property: 'og:type', content: 'website' },
    ],
  }),
  component: App,
});
