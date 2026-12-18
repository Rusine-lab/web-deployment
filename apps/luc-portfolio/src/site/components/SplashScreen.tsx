import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { KENNY_PROFILE } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

interface SplashScreenProps {
  visible: boolean;
  theme: 'light' | 'dark';
  onComplete: () => void;
}

export function SplashScreen({ visible, theme, onComplete }: SplashScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  // Intentionally invert splash polarity relative to the active page theme
  const splashIsDark = theme === 'light';

  useEffect(() => {
    if (!visible) return;

    const timer = window.setTimeout(
      () => onComplete(),
      prefersReducedMotion ? 600 : 1850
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
              ? { opacity: 0, transition: { duration: 0.22 } }
              : {
                  y: '-100%',
                  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                }
          }
          onClick={onComplete}
          className={`fixed inset-0 z-50 flex flex-col justify-between p-6 sm:p-10 md:p-14 select-none cursor-pointer transition-colors duration-200 ${
            splashIsDark
              ? 'bg-[#0D0E0D] text-[#F4F4F0]'
              : 'bg-[#F6F6F3] text-[#121311]'
          }`}
        >
          {/* Top Ledger */}
          <div className="mx-auto w-full max-w-[1220px] flex items-center justify-between gap-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.06 }}
              className="flex items-center gap-3"
            >
              <BrandLogo size="sm" inverted={splashIsDark} />
              <span
                className={`font-mono text-xs tracking-wide ${
                  splashIsDark ? 'text-[#EE4B2F]' : 'text-[#D9381E]'
                }`}
              >
                Portfolio
              </span>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onComplete();
              }}
              className={`px-3.5 py-1.5 min-h-[36px] font-mono text-xs border rounded-[2px] transition-colors cursor-pointer ${
                splashIsDark
                  ? 'text-[#A6A69E] hover:text-[#F4F4F0] bg-[#151715] border-[#262824] hover:border-[#EE4B2F]'
                  : 'text-[#5A5B56] hover:text-[#121311] bg-[#FFFFFF] border-[#E4E4DF] hover:border-[#D9381E]'
              }`}
            >
              Skip
            </button>
          </div>

          {/* Centerpiece Name Typography */}
          <div className="mx-auto w-full max-w-[1220px] flex flex-col items-center text-center space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`font-mono text-xs sm:text-sm tracking-[0.18em] uppercase ${
                splashIsDark ? 'text-[#EE4B2F]' : 'text-[#D9381E]'
              }`}
            >
              {KENNY_PROFILE.moniker}
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className={`font-display font-bold tracking-[-0.03em] leading-[0.94] ${
                splashIsDark ? 'text-[#F4F4F0]' : 'text-[#121311]'
              }`}
              style={{ fontSize: 'clamp(2.6rem, 7.2vw, 5.8rem)', textWrap: 'balance' }}
            >
              {KENNY_PROFILE.fullName}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className={`text-xs sm:text-sm tracking-wide ${
                splashIsDark ? 'text-[#A6A69E]' : 'text-[#5A5B56]'
              }`}
            >
              Frontend Developer · Figma UI/UX Designer · Graphic &amp; Brand Designer
            </motion.p>

            {/* Hairline Progress Rule */}
            <div
              className={`w-44 sm:w-56 h-[1.5px] overflow-hidden mt-2 ${
                splashIsDark ? 'bg-[#262824]' : 'bg-[#E4E4DF]'
              }`}
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.4 : 1.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`h-full w-full origin-left ${
                  splashIsDark ? 'bg-[#EE4B2F]' : 'bg-[#D9381E]'
                }`}
              />
            </div>
          </div>

          {/* Bottom Location Stamp */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.2 }}
            className={`mx-auto w-full max-w-[1220px] flex items-center justify-between gap-4 font-mono text-xs ${
              splashIsDark ? 'text-[#A6A69E]' : 'text-[#5A5B56]'
            }`}
          >
            <span>{KENNY_PROFILE.location}</span>
            <span className="tabular-nums">{new Date().getFullYear()}</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
