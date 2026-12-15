import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { SectionId } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  brandName: string;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  activeSection: SectionId;
  onNavigate: (target: SectionId) => void;
}

const NAV_ITEMS: Array<{ id: SectionId; label: string }> = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'hobbies', label: 'Hobbies' },
];

export function Header({
  brandName,
  theme,
  onToggleTheme,
  activeSection,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const isDark = theme === 'dark';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileMenuOpen]);

  const handleSelectTarget = (target: SectionId) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F3EBDD]/95 dark:bg-[#252821]/95 backdrop-blur-md border-b border-[#DED6C8] dark:border-[#DED6C8]/15'
          : 'bg-[#F3EBDD]/85 dark:bg-[#252821]/85 backdrop-blur-sm border-b border-[#DED6C8]/75 dark:border-[#DED6C8]/15'
      }`}
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 h-16 flex items-center justify-between gap-3 md:gap-5">
        {/* Zone 1: Architectural monogram logo + IRIHO Kennedy Kenny */}
        <button
          type="button"
          onClick={() => handleSelectTarget('hero')}
          className="inline-flex items-center gap-2.5 text-left group shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43] rounded-[2px]"
        >
          <BrandLogo size="sm" />
          <span className="font-display text-base sm:text-lg lg:text-xl font-bold tracking-tight text-[#252821] dark:text-[#FAF8F3] group-hover:text-[#A65B43] dark:group-hover:text-[#D47E63] transition-colors whitespace-nowrap truncate max-w-[165px] sm:max-w-none">
            {brandName}
          </span>
        </button>

        {/* Zone 2: Clean minimal sans-serif links (Hobbies sits before Contact) */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center md:gap-3.5 lg:gap-5 xl:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTarget(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative text-xs lg:text-[13px] tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43] rounded-[2px] ${
                  isActive
                    ? 'text-[#A65B43] dark:text-[#D47E63] font-semibold'
                    : 'text-[#252821]/75 dark:text-[#CFC7B8] font-medium hover:text-[#252821] dark:hover:text-[#FAF8F3]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="header-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute left-0 right-0 bottom-0.5 h-[1.5px] bg-[#A65B43] dark:bg-[#D47E63]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme Switcher + Primary Terracotta Action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 lg:px-3 h-10 rounded-sm border border-[#DED6C8] dark:border-[#DED6C8]/20 bg-[#FAF8F3] dark:bg-[#2C3028] text-xs font-medium text-[#252821] dark:text-[#FAF8F3] hover:border-[#A65B43] dark:hover:border-[#D47E63] hover:text-[#A65B43] dark:hover:text-[#D47E63] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43]"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                <span className="hidden lg:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#A65B43]" aria-hidden="true" />
                <span className="hidden lg:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSelectTarget('contact')}
            className="hidden md:inline-flex items-center justify-center gap-1.5 px-3.5 lg:px-4 py-2 min-h-[40px] text-xs font-semibold text-[#FAF8F3] bg-[#A65B43] hover:bg-[#8E4B35] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3EBDD] dark:focus-visible:ring-offset-[#252821]"
          >
            <span>Let’s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#252821] dark:text-[#FAF8F3] hover:bg-[#DED6C8]/60 dark:hover:bg-[#2C3028] rounded-sm border border-[#DED6C8] dark:border-[#DED6C8]/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#DED6C8] dark:border-[#DED6C8]/15 bg-[#FAF8F3] dark:bg-[#252821] px-4 sm:px-6 py-5 space-y-1.5 max-h-[80dvh] overflow-y-auto"
          >
            {[...NAV_ITEMS, { id: 'contact' as SectionId, label: 'Contact' }].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTarget(item.id)}
                  className={`w-full text-left py-3 px-4 min-h-[44px] rounded-sm text-base font-medium transition-colors cursor-pointer flex items-center justify-between ${
                    isActive
                      ? 'bg-[#F3EBDD] dark:bg-[#2C3028] text-[#A65B43] dark:text-[#D47E63] border border-[#DED6C8] dark:border-[#DED6C8]/20'
                      : 'text-[#252821]/80 dark:text-[#CFC7B8] hover:bg-[#F3EBDD]/60 dark:hover:bg-[#2C3028]/60 hover:text-[#252821] dark:hover:text-[#FAF8F3]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-mono text-[#A65B43] dark:text-[#D47E63]">
                      Current
                    </span>
                  )}
                </button>
              );
            })}
            <div className="pt-3 flex items-center gap-2.5">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-pressed={isDark}
                className="flex-1 min-h-[44px] py-3 px-4 text-sm font-medium text-[#252821] dark:text-[#FAF8F3] bg-[#F3EBDD] dark:bg-[#2C3028] border border-[#DED6C8] dark:border-[#DED6C8]/20 rounded-sm transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                {isDark ? (
                  <>
                    <Sun className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-[#A65B43]" aria-hidden="true" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleSelectTarget('contact')}
                className="flex-1 min-h-[44px] py-3 px-4 text-sm font-semibold text-[#FAF8F3] bg-[#A65B43] hover:bg-[#8E4B35] rounded-sm transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <span>Let’s Talk</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hairline Terracotta Scroll Progress Rule */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-[#A65B43] dark:bg-[#D47E63]"
      />
    </header>
  );
}
