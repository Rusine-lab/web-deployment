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
  { id: 'projects', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Practice' },
  { id: 'experience', label: 'Experience' },
  { id: 'hobbies', label: 'Off Clock' },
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
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const isDark = theme === 'dark';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
          ? 'bg-[#F6F6F3]/95 dark:bg-[#0D0E0D]/95 backdrop-blur-md border-b border-[#E4E4DF] dark:border-[#242622]'
          : 'bg-[#F6F6F3]/85 dark:bg-[#0D0E0D]/85 backdrop-blur-sm border-b border-[#E4E4DF]/75 dark:border-[#242622]/80'
      }`}
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelectTarget('hero')}
          className="inline-flex items-center gap-2.5 text-left group shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E] rounded-[2px]"
        >
          <BrandLogo size="sm" />
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#121311] dark:text-[#F4F4F0] group-hover:text-[#D9381E] dark:group-hover:text-[#EE4B2F] transition-colors whitespace-nowrap shrink-0">
            {brandName}
          </span>
        </button>

        {/* Single-Line Nav Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 lg:gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTarget(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative text-[13px] tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E] rounded-[2px] ${
                  isActive
                    ? 'text-[#121311] dark:text-[#F4F4F0] font-semibold'
                    : 'text-[#5A5B56] dark:text-[#A6A69E] font-medium hover:text-[#121311] dark:hover:text-[#F4F4F0]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="header-active-indicator"
                    transition={{ type: 'spring', stiffness: 440, damping: 36 }}
                    className="absolute left-0 right-0 bottom-0.5 h-[1.5px] bg-[#D9381E] dark:bg-[#EE4B2F]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Theme Switcher + Primary Action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 lg:px-3 h-10 rounded-[2px] border border-[#E4E4DF] dark:border-[#262824] bg-[#FFFFFF] dark:bg-[#151715] text-xs font-medium text-[#121311] dark:text-[#F4F4F0] hover:border-[#D9381E] dark:hover:border-[#EE4B2F] hover:text-[#D9381E] dark:hover:text-[#EE4B2F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#EE4B2F]" aria-hidden="true" />
                <span className="hidden lg:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#D9381E]" aria-hidden="true" />
                <span className="hidden lg:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSelectTarget('contact')}
            className="hidden md:inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-[#121311] dark:bg-[#F4F4F0] dark:text-[#121311] hover:bg-[#D9381E] dark:hover:bg-[#EE4B2F] dark:hover:text-white rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#121311] dark:text-[#F4F4F0] hover:bg-[#E4E4DF]/60 dark:hover:bg-[#1E201D] rounded-[2px] border border-[#E4E4DF] dark:border-[#262824] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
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
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#E4E4DF] dark:border-[#242622] bg-[#FFFFFF] dark:bg-[#151715] px-4 sm:px-6 py-4 space-y-1 max-h-[80dvh] overflow-y-auto"
          >
            {[...NAV_ITEMS, { id: 'contact' as SectionId, label: 'Contact' }].map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTarget(item.id)}
                  className={`w-full text-left py-3 px-3.5 min-h-[44px] rounded-[2px] text-sm font-medium transition-colors cursor-pointer flex items-center justify-between ${
                    isActive
                      ? 'bg-[#F6F6F3] dark:bg-[#1F221E] text-[#D9381E] dark:text-[#EE4B2F] font-semibold'
                      : 'text-[#5A5B56] dark:text-[#A6A69E] hover:text-[#121311] dark:hover:text-[#F4F4F0]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-[11px] font-mono text-[#D9381E] dark:text-[#EE4B2F]">
                      Active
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
                className="flex-1 min-h-[44px] py-2.5 px-4 text-sm font-medium text-[#121311] dark:text-[#F4F4F0] bg-[#F6F6F3] dark:bg-[#0D0E0D] border border-[#E4E4DF] dark:border-[#262824] rounded-[2px] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                {isDark ? (
                  <>
                    <Sun className="w-4 h-4 text-[#EE4B2F]" aria-hidden="true" />
                    <span>Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-[#D9381E]" aria-hidden="true" />
                    <span>Dark Mode</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleSelectTarget('contact')}
                className="flex-1 min-h-[44px] py-2.5 px-4 text-sm font-semibold text-white bg-[#D9381E] hover:bg-[#B82D17] dark:bg-[#EE4B2F] rounded-[2px] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hairline Scroll Progress Rule */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[1.5px] w-full origin-left bg-[#D9381E] dark:bg-[#EE4B2F]"
      />
    </header>
  );
}
