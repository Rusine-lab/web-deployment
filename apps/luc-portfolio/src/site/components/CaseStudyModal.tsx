import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  hasMultiple: boolean;
}

export function CaseStudyModal({
  project,
  onClose,
  onNavigate,
  hasMultiple,
}: CaseStudyModalProps) {
  const [imgError, setImgError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft' && hasMultiple) onNavigate('prev');
      if (event.key === 'ArrowRight' && hasMultiple) onNavigate('next');
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose, onNavigate, hasMultiple]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#F6F6F3]/98 dark:bg-[#0D0E0D]/98 backdrop-blur-md text-[#121311] dark:text-[#F4F4F0] overflow-y-auto"
        >
          {/* Top Sticky Bar */}
          <div className="sticky top-0 z-10 bg-[#FFFFFF]/95 dark:bg-[#111210]/95 backdrop-blur-md border-b border-[#E4E4DF] dark:border-[#242622]">
            <div className="mx-auto max-w-[1100px] px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#5A5B56] dark:text-[#A6A69E] tabular-nums truncate min-w-0">
                <span className="truncate text-[#D9381E] dark:text-[#EE4B2F]">{project.client}</span>
                <span aria-hidden="true">/</span>
                <span className="hidden sm:inline">{project.category}</span>
                <span aria-hidden="true" className="hidden sm:inline">/</span>
                <span>{project.year}</span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={() => onNavigate('prev')}
                      aria-label="Previous project"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-[#E4E4DF] dark:border-[#262824] bg-[#F6F6F3] dark:bg-[#151715] text-[#121311] dark:text-[#F4F4F0] hover:border-[#D9381E] dark:hover:border-[#EE4B2F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('next')}
                      aria-label="Next project"
                      className="inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-[#E4E4DF] dark:border-[#262824] bg-[#F6F6F3] dark:bg-[#151715] text-[#121311] dark:text-[#F4F4F0] hover:border-[#D9381E] dark:hover:border-[#EE4B2F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="inline-flex items-center gap-1.5 px-4 h-10 rounded-[2px] bg-[#121311] dark:bg-[#EE4B2F] hover:bg-[#D9381E] dark:hover:bg-[#D9381E] text-white text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E]"
                >
                  <span>Close</span>
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Main Lightbox Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={project.id}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-[1100px] px-4 sm:px-6 py-8 sm:py-10 md:py-14 space-y-10 md:space-y-12"
            >
              <header className="space-y-4 max-w-3xl">
                <p className="text-xs font-mono text-[#D9381E] dark:text-[#EE4B2F]">
                  {project.technologies.join(' · ')}
                </p>
                <h2
                  id="case-study-title"
                  className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#121311] dark:text-[#F4F4F0] leading-[1.0]"
                  style={{ textWrap: 'balance' }}
                >
                  {project.title}
                </h2>
                <p className="text-base sm:text-lg text-[#5A5B56] dark:text-[#A6A69E] leading-relaxed">
                  {project.summary}
                </p>
              </header>

              {/* Matted Hero Artwork */}
              <div className="studio-surface p-2.5 sm:p-3">
                <div className="overflow-hidden bg-[#EAEAE5] dark:bg-[#1A1C19] aspect-[16/9]">
                  {project.imageUrl && !imgError ? (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#151715]">
                      <span className="font-mono text-xs text-[#EE4B2F]">PROJECT SPECIFICATION</span>
                      <div>
                        <p className="font-display text-4xl font-bold text-[#F4F4F0]">{project.title}</p>
                        <p className="text-sm text-[#A6A69E] mt-2">{project.subtitle}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Tabular Metadata & Outcomes Strip */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 py-8 border-y border-[#E4E4DF] dark:border-[#242622]">
                <div>
                  <div className="text-xs font-mono text-[#5A5B56] dark:text-[#A6A69E] mb-1">Role</div>
                  <div className="text-sm font-semibold text-[#121311] dark:text-[#F4F4F0]">
                    {project.role}
                  </div>
                </div>
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="text-xs font-mono text-[#5A5B56] dark:text-[#A6A69E] mb-1">
                      {metric.label}
                    </div>
                    <div className="font-display text-3xl sm:text-4xl font-bold text-[#D9381E] dark:text-[#EE4B2F] tabular-nums leading-none">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Narrative Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                <div className="md:col-span-8 space-y-8">
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-[#121311] dark:text-[#F4F4F0]">
                      <span className="font-mono text-sm text-[#D9381E] dark:text-[#EE4B2F] mr-2">01.</span>
                      The Challenge
                    </h3>
                    <p className="text-base text-[#5A5B56] dark:text-[#A6A69E] leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-[#121311] dark:text-[#F4F4F0]">
                      <span className="font-mono text-sm text-[#D9381E] dark:text-[#EE4B2F] mr-2">02.</span>
                      Architecture &amp; Execution
                    </h3>
                    <p className="text-base text-[#5A5B56] dark:text-[#A6A69E] leading-relaxed">
                      {project.approach}
                    </p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold text-[#121311] dark:text-[#F4F4F0]">
                      <span className="font-mono text-sm text-[#D9381E] dark:text-[#EE4B2F] mr-2">03.</span>
                      Measurable Outcome
                    </h3>
                    <p className="text-base text-[#5A5B56] dark:text-[#A6A69E] leading-relaxed">
                      {project.outcome}
                    </p>
                  </div>
                </div>

                <aside className="md:col-span-4 space-y-6">
                  <div className="studio-surface p-6 space-y-4">
                    <h4 className="font-display text-xl font-bold text-[#121311] dark:text-[#F4F4F0]">
                      Deliverables
                    </h4>
                    <ul className="divide-y divide-[#E4E4DF] dark:divide-[#262824] text-sm">
                      {project.deliverables.map((item) => (
                        <li
                          key={item}
                          className="py-2.5 first:pt-0 last:pb-0 text-[#121311] dark:text-[#F4F4F0]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </aside>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
