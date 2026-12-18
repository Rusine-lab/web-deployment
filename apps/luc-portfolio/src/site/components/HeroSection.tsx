import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  CustomPhotos,
  HOME_HIGHLIGHTS,
  KENNY_PROFILE,
  SectionId,
} from '../data/portfolioData';

interface HeroSectionProps {
  photos: CustomPhotos;
  onNavigateSection: (section: SectionId) => void;
}

export function HeroSection({
  photos,
  onNavigateSection,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setImgError(false);
  }, [photos.heroPhoto]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % KENNY_PROFILE.heroRoles.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative pt-10 pb-0 sm:pt-14 lg:pt-16 overflow-x-clip bg-[#F6F6F3] dark:bg-[#0D0E0D] transition-colors duration-200"
    >
      <div className="mx-auto w-full max-w-[1220px] px-4 sm:px-6 md:px-10">
        {/* Main 12-Column Editorial Split (matched height on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Composition */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-4 space-y-8"
          >
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#5A5B56] dark:text-[#A6A69E]">
                <span className="text-[#D9381E] dark:text-[#EE4B2F] font-medium">
                  {KENNY_PROFILE.moniker}
                </span>
                <span aria-hidden="true">/</span>
                <span>{KENNY_PROFILE.location}</span>
                <span aria-hidden="true">/</span>
                <span>{KENNY_PROFILE.availability}</span>
              </div>

              <h1
                className="font-display font-bold tracking-[-0.03em] text-[#121311] dark:text-[#F4F4F0] leading-[0.95]"
                style={{
                  fontSize: 'clamp(2.75rem, 6.2vw, 5.25rem)',
                  textWrap: 'balance',
                }}
              >
                {KENNY_PROFILE.fullName}
              </h1>

              {/* Subtle Discipline Switcher Line */}
              <div className="min-h-[44px] flex items-center overflow-hidden border-y border-[#E4E4DF] dark:border-[#242622] py-2.5">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={KENNY_PROFILE.heroRoles[roleIndex]}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="text-sm sm:text-base font-medium text-[#121311] dark:text-[#F4F4F0]"
                  >
                    {KENNY_PROFILE.heroRoles[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <p className="text-base sm:text-lg text-[#5A5B56] dark:text-[#A6A69E] leading-relaxed max-w-[50ch]">
                {KENNY_PROFILE.bio} Every build starts structured in Figma and ships as fast,
                accessible React code paired with crisp print-grade graphics.
              </p>
            </div>

            {/* Dominant Single Primary CTA + Clean Text Action */}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                onClick={() => onNavigateSection('projects')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] text-sm font-semibold text-white bg-[#D9381E] hover:bg-[#B82D17] dark:bg-[#EE4B2F] dark:hover:bg-[#D9381E] rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F6F3] dark:focus-visible:ring-offset-[#0D0E0D]"
              >
                <span>Explore Selected Work</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection('contact')}
                className="inline-flex items-center gap-1.5 py-2 min-h-[44px] text-sm font-semibold text-[#121311] dark:text-[#F4F4F0] hover:text-[#D9381E] dark:hover:text-[#EE4B2F] border-b border-[#121311]/30 dark:border-[#F4F4F0]/30 hover:border-[#D9381E] dark:hover:border-[#EE4B2F] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
              >
                <span>Discuss a Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Right Gallery-Framed Portrait (Full Height Match) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <figure className="h-full studio-surface p-3 flex flex-col justify-between transition-colors duration-200">
              <div className="relative flex-1 min-h-[340px] sm:min-h-[400px] lg:min-h-[440px] overflow-hidden bg-[#EAEAE5] dark:bg-[#1A1C19]">
                {!imgError && photos.heroPhoto ? (
                  <img
                    src={photos.heroPhoto}
                    alt={`${KENNY_PROFILE.fullName} studio portrait`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col justify-end p-8 bg-[#151715]">
                    <span className="font-mono text-xs text-[#EE4B2F]">PORTRAIT</span>
                    <span className="font-display text-3xl font-bold text-[#F4F4F0] mt-1">
                      {KENNY_PROFILE.fullName}
                    </span>
                  </div>
                )}
              </div>

              <figcaption className="pt-3 flex items-center justify-between gap-3 text-[11px] font-mono text-[#5A5B56] dark:text-[#A6A69E] tabular-nums">
                <span>01 / Studio Portrait</span>
                <span>{KENNY_PROFILE.location}</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Practice Ledger */}
        <div className="mt-10 sm:mt-12 border-y border-[#E4E4DF] dark:border-[#242622] py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 lg:divide-x lg:divide-[#E4E4DF] dark:lg:divide-[#242622]">
          {HOME_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              className={`space-y-1 ${idx > 0 ? 'lg:pl-8' : ''}`}
            >
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#121311] dark:text-[#F4F4F0] tabular-nums leading-none">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#121311] dark:text-[#F4F4F0] pt-1">
                {item.label}
              </div>
              <div className="text-xs text-[#5A5B56] dark:text-[#A6A69E] leading-snug">
                {item.context}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Crisp Dark Architectural Ribbon Divider */}
      <div
        className="mt-10 bg-[#121311] dark:bg-[#151715] text-[#F4F4F0] border-y border-[#242622] py-3 overflow-hidden select-none"
        aria-hidden="true"
      >
        <div className="animate-marquee font-mono text-xs tracking-wider uppercase text-[#A6A69E]">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span key={idx} className="inline-flex items-center gap-6 pr-6 whitespace-nowrap">
              <span className="text-[#F4F4F0] font-medium">Selected Works</span>
              <span className="text-[#EE4B2F]">/</span>
              <span>React &amp; TypeScript</span>
              <span className="text-[#EE4B2F]">/</span>
              <span>Figma Design Systems</span>
              <span className="text-[#EE4B2F]">/</span>
              <span>Brand &amp; Print Identity</span>
              <span className="text-[#EE4B2F]">/</span>
              <span>Kigali, Rwanda</span>
              <span className="text-[#EE4B2F]">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
