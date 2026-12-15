import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { KENNY_PROFILE } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

interface SplashScreenProps {
  visible: boolean;
  onComplete: () => void;
}

export function SplashScreen({ visible, onComplete }: SplashScreenProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return;

    const timer = window.setTimeout(
      () => onComplete(),
      prefersReducedMotion ? 900 : 3400
    );

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        onComplete();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible, onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="IRIHO Kennedy Kenny welcome screen"
          initial={{ opacity: 1, y: 0 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.25 } }
              : {
                  y: '-100%',
                  transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
                }
          }
          onClick={onComplete}
          className="fixed inset-0 z-50 flex flex-col justify-between p-6 sm:p-10 md:p-14 bg-[#F3EBDD] text-[#252821] select-none cursor-pointer"
        >
          {/* Top Editorial Ledger */}
          <div className="mx-auto w-full max-w-[1220px] flex items-center justify-between gap-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="flex items-center gap-3"
            >
              <BrandLogo size="sm" />
              <span className="font-mono text-xs text-[#A65B43] tracking-wide">Portfolio</span>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onComplete();
              }}
              className="px-3 py-1.5 min-h-[36px] font-mono text-xs text-[#4A4E43] hover:text-[#252821] bg-[#FAF8F3] border border-[#DED6C8] hover:border-[#A65B43] rounded-sm transition-colors cursor-pointer"
            >
              Skip
            </button>
          </div>

          {/* Centerpiece Name Typography */}
          <div className="mx-auto w-full max-w-[1220px] flex flex-col items-center text-center space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 10, letterSpacing: '0.32em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.2em' }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs sm:text-sm text-[#A65B43]"
            >
              {KENNY_PROFILE.moniker}
            </motion.div>

            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      y: 22,
                      rotateX: 42,
                      transformPerspective: 900,
                      filter: 'blur(5px)',
                    }
              }
              animate={{
                opacity: 1,
                y: 0,
                rotateX: 0,
                transformPerspective: 900,
                filter: 'blur(0px)',
              }}
              transition={{ duration: 0.72, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold tracking-[-0.02em] text-[#252821] leading-[0.94] origin-bottom"
              style={{ fontSize: 'clamp(2.65rem, 7.6vw, 6.1rem)', textWrap: 'balance' }}
            >
              IRIHO{' '}
              <span className="italic font-semibold text-[#A65B43]">Kennedy Kenny</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm text-[#4A4E43] tracking-wide"
            >
              Frontend Developer · Figma Expert · Graphic Designer
            </motion.p>

            {/* Animated Hairline Progress Rule */}
            <div className="w-44 sm:w-56 h-[1.5px] bg-[#DED6C8] overflow-hidden mt-2">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.5 : 3.0,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full w-full origin-left bg-[#A65B43]"
              />
            </div>
          </div>

          {/* Bottom Location Stamp */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="mx-auto w-full max-w-[1220px] flex items-center justify-between gap-4 font-mono text-xs text-[#5B5F52]"
          >
            <span>{KENNY_PROFILE.location}</span>
            <span className="tabular-nums">{new Date().getFullYear()}</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
