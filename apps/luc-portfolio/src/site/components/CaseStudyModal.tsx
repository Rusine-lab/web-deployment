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
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-[#F3EBDD]/98 dark:bg-[#252821]/98 backdrop-blur-md text-[#252821] dark:text-[#FAF8F3] overflow-y-auto"
        >
          {/* Top Sticky Bar */}
          <div className="sticky top-0 z-10 bg-[#FAF8F3]/95 dark:bg-[#252821]/95 backdrop-blur-md border-b border-[#DED6C8] dark:border-[#DED6C8]/15">
            <div className="mx-auto max-w-[1100px] px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#5B5F52] dark:text-[#CFC7B8] tabular-nums truncate min-w-0">
                <span className="truncate text-[#A65B43] dark:text-[#D47E63]">{project.client}</span>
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
                      className="inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-sm border border-[#DED6C8] dark:border-[#383D32] bg-[#F3EBDD] dark:bg-[#181A15] text-[#252821] dark:text-[#FAF8F3] hover:border-[#A65B43] dark:hover:border-[#D47E63] hover:text-[#A65B43] dark:hover:text-[#D47E63] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43]"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('next')}
                      aria-label="Next project"
                      className="inline-flex items-center justify-center w-11 h-11 sm:w-10 sm:h-10 rounded-sm border border-[#DED6C8] dark:border-[#383D32] bg-[#F3EBDD] dark:bg-[#181A15] text-[#252821] dark:text-[#FAF8F3] hover:border-[#A65B43] dark:hover:border-[#D47E63] hover:text-[#A65B43] dark:hover:text-[#D47E63] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43]"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="inline-flex items-center gap-1.5 px-4 h-11 sm:h-10 rounded-sm bg-[#A65B43] hover:bg-[#8E4B35] text-[#FAF8F3] text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43]"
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
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: 18, scale: 0.985, rotateY: 4, transformPerspective: 1100 }
              }
              animate={{ opacity: 1, x: 0, scale: 1, rotateY: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: -18, scale: 0.985, rotateY: -4, transformPerspective: 1100 }
              }
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-[1100px] px-4 sm:px-6 py-8 sm:py-10 md:py-14 space-y-10 md:space-y-12"
            >
              <header className="space-y-4 max-w-3xl">
                <p className="text-xs font-mono text-[#A65B43] dark:text-[#D47E63]">
                  {project.technologies.join(' · ')}
                </p>
                <h2
                  id="case-study-title"
                  className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#252821] dark:text-[#FAF8F3] leading-[0.98]"
                  style={{ textWrap: 'balance' }}
                >
                  {project.title}
                </h2>
                <p className="text-base sm:text-lg text-[#4A4E43] dark:text-[#CFC7B8] leading-relaxed">
                  {project.summary}
                </p>
              </header>

              {/* Matted Hero Artwork */}
              <div className="bg-[#FAF8F3] dark:bg-[#23261F] border border-[#DED6C8] dark:border-[#383D32] p-2.5 sm:p-3">
                <div className="overflow-hidden bg-[#DED6C8]/40 dark:bg-[#121410] aspect-[16/9]">
                  {project.imageUrl && !imgError ? (
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col justify-between p-10 bg-[#252821] dark:bg-[#121410]">
                      <span className="font-mono text-xs text-[#C5A46D]">PROJECT SPECIFICATION</span>
                      <div>
                        <p className="font-display text-4xl font-bold text-[#FAF8F3]">{project.title}</p>
                        <p className="text-sm text-[#DED6C8] mt-2">{project.subtitle}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Tabular Metadata & Outcomes Strip */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 py-8 border-y border-[#DED6C8] dark:border-[#363B30]">
                <div>
                  <div className="text-xs font-mono text-[#5B5F52] dark:text-[#A8A295] mb-1">Role</div>
                  <div className="text-sm font-semibold text-[#252821] dark:text-[#FAF8F3]">
                    {project.role}
                  </div>
                </div>
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <div className="text-xs font-mono text-[#5B5F52] dark:text-[#A8A295] mb-1">
                      {metric.label}
                    </div>
                    <div className="font-display text-3xl sm:text-4xl font-bold text-[#A65B43] dark:text-[#D47E63] tabular-nums leading-none">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Narrative Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                <div className="md:col-span-8 space-y-8">
                  <motion.div
                    initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.34, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-2"
                  >
                    <h3 className="font-display text-2xl font-bold text-[#252821] dark:text-[#FAF8F3]">
                      <span className="font-mono text-sm text-[#C5A46D] mr-2">01.</span>
                      The Challenge
                    </h3>
                    <p className="text-base text-[#4A4E43] dark:text-[#CFC7B8] leading-relaxed">
                      {project.challenge}
                    </p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.34, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-2"
                  >
                    <h3 className="font-display text-2xl font-bold text-[#252821] dark:text-[#FAF8F3]">
                      <span className="font-mono text-sm text-[#C5A46D] mr-2">02.</span>
                      Architecture &amp; Execution
                    </h3>
                    <p className="text-base text-[#4A4E43] dark:text-[#CFC7B8] leading-relaxed">
                      {project.approach}
                    </p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.34, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-2"
                  >
                    <h3 className="font-display text-2xl font-bold text-[#252821] dark:text-[#FAF8F3]">
                      <span className="font-mono text-sm text-[#C5A46D] mr-2">03.</span>
                      Measurable Outcome
                    </h3>
                    <p className="text-base text-[#4A4E43] dark:text-[#CFC7B8] leading-relaxed">
                      {project.outcome}
                    </p>
                  </motion.div>
                </div>

                <motion.aside
                  initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.36, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="md:col-span-4 space-y-6"
                >
                  <div className="rounded-sm border border-[#DED6C8] dark:border-[#DED6C8]/20 bg-[#FAF8F3] dark:bg-[#2C3028] p-6 space-y-4">
                    <h4 className="font-display text-2xl font-bold text-[#252821] dark:text-[#FAF8F3]">
                      Deliverables
                    </h4>
                    <ul className="divide-y divide-[#DED6C8] dark:divide-[#383D32] text-sm text-[#4A4E43] dark:text-[#CFC7B8]">
                      {project.deliverables.map((item) => (
                        <li
                          key={item}
                          className="py-2.5 first:pt-0 last:pb-0 text-[#252821] dark:text-[#F3EBDD]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.aside>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
