import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown, ArrowUpRight, Camera, RotateCw } from 'lucide-react';
import {
  CustomPhotos,
  HOME_HIGHLIGHTS,
  KENNY_PROFILE,
  SectionId,
} from '../data/portfolioData';

interface HeroSectionProps {
  photos: CustomPhotos;
  onNavigateSection: (section: SectionId) => void;
  onOpenPhotoUpload: () => void;
}

export function HeroSection({
  photos,
  onNavigateSection,
  onOpenPhotoUpload,
}: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [portraitFlipped, setPortraitFlipped] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const scrollSmooth = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
  const portraitScrollY = useTransform(scrollSmooth, [0, 1], [0, 56]);
  const portraitScrollRotateX = useTransform(scrollSmooth, [0, 1], [0, -14]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(pointerY, { stiffness: 180, damping: 22 });
  const tiltY = useSpring(pointerX, { stiffness: 180, damping: 22 });

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || portraitFlipped) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx * 14);
    pointerY.set(-ny * 14);
  };

  const handleCardPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  useEffect(() => {
    setImgError(false);
  }, [photos.heroPhoto]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % KENNY_PROFILE.heroRoles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Hero introduction"
      className="relative min-h-[calc(100dvh-4rem)] flex flex-col justify-between pt-10 pb-0 sm:pt-14 lg:pt-20 overflow-x-clip bg-[#F3EBDD] dark:bg-[#252821] transition-colors duration-200"
    >
      <div className="mx-auto w-full max-w-[1220px] px-4 sm:px-6 md:px-10 flex-1 flex flex-col justify-center">
        {/* Main 12-Column Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Typographic Composition */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6 sm:space-y-8"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-mono text-[#5B5F52] dark:text-[#CFC7B8] tracking-wide">
                  {KENNY_PROFILE.kicker}
                </p>
              </div>

              <h1
                className="font-display font-bold tracking-[-0.02em] text-[#252821] dark:text-[#FAF8F3] leading-[0.94]"
                style={{
                  fontSize: 'clamp(3.0rem, 7.2vw, 6.2rem)',
                  textWrap: 'balance',
                }}
              >
                MEET WITH{' '}
                <span className="italic font-semibold text-[#A65B43] dark:text-[#D47E63]">
                  KENNY
                </span>
              </h1>

              {/* 3D Editorial Discipline Flip Line */}
              <div className="h-8 flex items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={KENNY_PROFILE.heroRoles[roleIndex]}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            y: 10,
                            rotateX: -65,
                            transformPerspective: 550,
                          }
                    }
                    animate={{
                      opacity: 1,
                      y: 0,
                      rotateX: 0,
                      transformPerspective: 550,
                    }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            y: -10,
                            rotateX: 65,
                            transformPerspective: 550,
                          }
                    }
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="text-base sm:text-lg font-medium text-[#252821] dark:text-[#F3EBDD] origin-center"
                  >
                    {KENNY_PROFILE.heroRoles[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#4A4E43] dark:text-[#CFC7B8] leading-relaxed max-w-[54ch]">
              {KENNY_PROFILE.bio}
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigateSection('projects')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-[#FAF8F3] bg-[#A65B43] hover:bg-[#8E4B35] rounded-sm transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3EBDD] dark:focus-visible:ring-offset-[#181A15]"
              >
                <span>View My Work</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-[#252821] dark:text-[#FAF8F3] bg-[#FAF8F3] dark:bg-[#2C3028] border border-[#DED6C8] dark:border-[#DED6C8]/20 hover:border-[#A65B43] dark:hover:border-[#D47E63] hover:text-[#A65B43] dark:hover:text-[#D47E63] rounded-sm transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43]"
              >
                <span>Let’s Talk</span>
                <ArrowUpRight className="w-4 h-4 text-[#A65B43] dark:text-[#D47E63]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenPhotoUpload}
                className="inline-flex items-center gap-2 px-3 py-2.5 min-h-[44px] text-xs font-medium text-[#5B5F52] dark:text-[#CFC7B8] hover:text-[#A65B43] dark:hover:text-[#D47E63] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43] rounded-sm"
              >
                <Camera className="w-3.5 h-3.5 text-[#A65B43] dark:text-[#D47E63]" aria-hidden="true" />
                <span>Use my own photos</span>
              </button>
            </div>
          </motion.div>

          {/* Right Interactive Flippable Gallery-Matted Portrait Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={
              prefersReducedMotion
                ? undefined
                : { y: portraitScrollY, rotateX: portraitScrollRotateX, transformPerspective: 1200 }
            }
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
              className="relative w-full max-w-[360px] sm:max-w-[400px]"
              style={{ perspective: '1200px' }}
            >
              {/* Quiet Champagne Gold Corner Detail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -right-2 w-8 h-8 border-t border-r border-[#C5A46D] z-20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -left-2 w-8 h-8 border-b border-l border-[#C5A46D] z-20"
              />

              <motion.div
                animate={{ rotateY: portraitFlipped ? 180 : 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0.2 }
                    : { duration: 0.72, ease: [0.16, 1, 0.3, 1] }
                }
                style={
                  prefersReducedMotion
                    ? { transformStyle: 'preserve-3d' }
                    : {
                        transformStyle: 'preserve-3d',
                        rotateX: portraitFlipped ? 0 : tiltX,
                        rotateZ: 0,
                      }
                }
                className="relative w-full"
              >
                <motion.div
                  style={
                    prefersReducedMotion || portraitFlipped
                      ? { transformStyle: 'preserve-3d' }
                      : { transformStyle: 'preserve-3d', rotateY: tiltY }
                  }
                  className="relative w-full"
                >
                {/* Front Face: Matted Studio Portrait */}
                <div
                  style={{ backfaceVisibility: 'hidden' }}
                  className="bg-[#FAF8F3] dark:bg-[#2C3028] border border-[#DED6C8] dark:border-[#DED6C8]/20 p-3.5 shadow-[0_24px_48px_-24px_rgba(37,40,33,0.22)] dark:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.55)] transition-colors duration-200"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#DED6C8]/40 dark:bg-[#1E211B]">
                    {!imgError && photos.heroPhoto ? (
                      <img
                        src={photos.heroPhoto}
                        alt={`${KENNY_PROFILE.fullName} studio portrait`}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col justify-end p-8 bg-[#252821] dark:bg-[#1E211B]">
                        <span className="font-mono text-xs text-[#C5A46D]">MEET WITH KENNY</span>
                        <span className="font-display text-4xl font-bold text-[#FAF8F3] mt-1">
                          {KENNY_PROFILE.fullName}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="pt-3.5 pb-0.5 flex items-center justify-between gap-3 border-t border-[#DED6C8] dark:border-[#DED6C8]/15 mt-3.5">
                    <div>
                      <div className="font-display text-lg font-bold text-[#252821] dark:text-[#FAF8F3] leading-none">
                        {KENNY_PROFILE.fullName}
                      </div>
                      <div className="text-xs text-[#5B5F52] dark:text-[#CFC7B8] mt-1">
                        {KENNY_PROFILE.location}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setPortraitFlipped(true)}
                      aria-label="Flip portrait card to view studio notes"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[34px] text-[11px] font-mono text-[#A65B43] dark:text-[#D47E63] hover:bg-[#F3EBDD] dark:hover:bg-[#252821] border border-[#DED6C8] dark:border-[#DED6C8]/20 rounded-[2px] transition-colors cursor-pointer shrink-0"
                    >
                      <RotateCw className="w-3 h-3" aria-hidden="true" />
                      <span>Flip card</span>
                    </button>
                  </div>
                </div>

                {/* Back Face: Studio Dossier Card */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 bg-[#252821] dark:bg-[#2C3028] border border-[#C5A46D]/40 p-6 sm:p-7 flex flex-col justify-between text-[#FAF8F3] shadow-[0_24px_48px_-24px_rgba(37,40,33,0.3)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono text-[#C5A46D]">
                      <span>{KENNY_PROFILE.fullName}</span>
                      <span>Kigali, RW</span>
                    </div>

                    <h2 className="font-display text-3xl font-bold text-[#FAF8F3] leading-tight">
                      Engineering, systems &amp; <span className="italic text-[#D47E63]">visual craft.</span>
                    </h2>

                    <div className="divide-y divide-[#DED6C8]/15 text-xs sm:text-sm pt-2">
                      <div className="py-2.5 flex justify-between gap-2">
                        <span className="text-[#DED6C8]">Frontend Dev</span>
                        <span className="font-mono text-[#C5A46D]">React · TypeScript</span>
                      </div>
                      <div className="py-2.5 flex justify-between gap-2">
                        <span className="text-[#DED6C8]">UI/UX Systems</span>
                        <span className="font-mono text-[#C5A46D]">Figma · Tokens</span>
                      </div>
                      <div className="py-2.5 flex justify-between gap-2">
                        <span className="text-[#DED6C8]">Graphic Design</span>
                        <span className="font-mono text-[#C5A46D]">Brand · Print</span>
                      </div>
                      <div className="py-2.5 flex justify-between gap-2">
                        <span className="text-[#DED6C8]">Performance</span>
                        <span className="font-mono text-[#C5A46D]">99/100 · WCAG AA</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#DED6C8]/15 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPortraitFlipped(false);
                        onNavigateSection('contact');
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] text-xs font-semibold text-[#FAF8F3] bg-[#A65B43] hover:bg-[#8E4B35] rounded-[2px] transition-colors cursor-pointer"
                    >
                      <span>Start a project</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setPortraitFlipped(false)}
                      aria-label="Flip back to portrait"
                      className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-mono text-[#DED6C8] hover:text-[#FAF8F3] border border-[#DED6C8]/25 rounded-[2px] transition-colors cursor-pointer"
                    >
                      <RotateCw className="w-3 h-3" aria-hidden="true" />
                      <span>Portrait</span>
                    </button>
                  </div>
                </div>
              </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Practice Ledger */}
        <div className="mt-14 sm:mt-18 border-y border-[#DED6C8] dark:border-[#DED6C8]/15 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 lg:divide-x lg:divide-[#DED6C8] dark:lg:divide-[#DED6C8]/15">
          {HOME_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.value}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 24, rotateX: -24, transformPerspective: 900 }
              }
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className={`space-y-1.5 ${idx > 0 ? 'lg:pl-8' : ''}`}
            >
              <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#252821] dark:text-[#FAF8F3] leading-none">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#A65B43] dark:text-[#D47E63] pt-0.5">
                {item.label}
              </div>
              <div className="text-xs text-[#5B5F52] dark:text-[#CFC7B8] leading-snug">
                {item.context}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dark Forest Charcoal Editorial Ticker Band */}
      <div
        className="mt-12 bg-[#252821] dark:bg-[#1E211B] text-[#F3EBDD] border-y border-[#252821] dark:border-[#DED6C8]/15 py-3.5 overflow-hidden select-none"
        aria-hidden="true"
      >
        <div className="animate-marquee font-display text-lg sm:text-xl italic tracking-wide">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span key={idx} className="inline-flex items-center gap-7 pr-7 whitespace-nowrap">
              <span className="not-italic font-bold text-[#FAF8F3]">MEET WITH KENNY</span>
              <span className="text-[#C5A46D]">·</span>
              <span>Frontend Engineering</span>
              <span className="text-[#C5A46D]">·</span>
              <span>React &amp; TypeScript</span>
              <span className="text-[#C5A46D]">·</span>
              <span>Figma Design Systems</span>
              <span className="text-[#C5A46D]">·</span>
              <span>Graphic &amp; Brand Design</span>
              <span className="text-[#C5A46D]">·</span>
              <span>Accessible Web Architecture</span>
              <span className="text-[#C5A46D]">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
