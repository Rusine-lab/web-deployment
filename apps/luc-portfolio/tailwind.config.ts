import type { Config } from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}', '../../packages/components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-display)'],
        mono: ['var(--font-mono)'],
      },
      colors: Object.fromEntries(
        ['border','input','ring','background','foreground','primary','primary-foreground','secondary','secondary-foreground','destructive','destructive-foreground','muted','muted-foreground','accent','accent-foreground','popover','popover-foreground','card','card-foreground']
          .map((c) => [c, `hsl(var(--${c}) / <alpha-value>)`]),
      ),
      borderRadius: { lg: 'var(--radius)', md: 'calc(var(--radius) - 2px)', sm: 'calc(var(--radius) - 4px)' },
    },
  },
  plugins: [],
} satisfies Config;
