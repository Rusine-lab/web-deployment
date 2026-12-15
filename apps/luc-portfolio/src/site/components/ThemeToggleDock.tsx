import { Moon, Sun } from 'lucide-react';

interface ThemeToggleDockProps {
  theme: 'light' | 'dark';
  onSelectTheme: (theme: 'light' | 'dark') => void;
}

export function ThemeToggleDock({ theme, onSelectTheme }: ThemeToggleDockProps) {
  return (
    <div
      role="group"
      aria-label="Color theme switcher"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center gap-0.5 p-1 bg-[#FAF8F3]/95 dark:bg-[#2C3028]/95 backdrop-blur-md border border-[#DED6C8] dark:border-[#DED6C8]/20 rounded-sm shadow-[0_12px_28px_-10px_rgba(37,40,33,0.28)] dark:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.6)] transition-colors duration-200"
    >
      <button
        type="button"
        onClick={() => onSelectTheme('light')}
        aria-pressed={theme === 'light'}
        aria-label="Activate Light Mode"
        className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 h-7 sm:h-8 text-[11px] font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43] ${
          theme === 'light'
            ? 'bg-[#A65B43] text-[#FAF8F3]'
            : 'text-[#5B5F52] dark:text-[#CFC7B8] hover:text-[#252821] dark:hover:text-[#FAF8F3]'
        }`}
      >
        <Sun className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Light</span>
      </button>

      <button
        type="button"
        onClick={() => onSelectTheme('dark')}
        aria-pressed={theme === 'dark'}
        aria-label="Activate Dark Mode"
        className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 h-7 sm:h-8 text-[11px] font-semibold rounded-[2px] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43] ${
          theme === 'dark'
            ? 'bg-[#A65B43] text-[#FAF8F3]'
            : 'text-[#5B5F52] dark:text-[#CFC7B8] hover:text-[#252821] dark:hover:text-[#FAF8F3]'
        }`}
      >
        <Moon className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Dark</span>
      </button>
    </div>
  );
}
