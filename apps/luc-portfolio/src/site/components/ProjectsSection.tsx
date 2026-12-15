import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';
import { ScrollFlipCard, ScrollTiltFrame } from './ScrollPrimitives';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: Array<'All Work' | ProjectCategory> = [
  'All Work',
  'Frontend & Web',
  'Graphic Design',
];

function ProjectThumbnail({ project }: { project: ProjectItem }) {
  const [failed, setFailed] = useState(false);

  if (!project.imageUrl || failed) {
    return (
      <div className="w-full h-full flex flex-col justify-end p-6 bg-[#252821] dark:bg-[#121410]">
        <span className="font-mono text-xs text-[#C5A46D] tabular-nums">
          {project.category} · {project.year}
        </span>
        <div className="font-display text-2xl font-bold text-[#FAF8F3] mt-2">{project.title}</div>
      </div>
    );
  }

  return (
    <img
      src={project.imageUrl}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All Work' | ProjectCategory>('All Work');
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects =
    activeFilter === 'All Work'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 sm:py-28 bg-[#F3EBDD] dark:bg-[#252821] border-b border-[#DED6C8] dark:border-[#DED6C8]/15 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-12 sm:space-y-14">
        {/* Editorial Header & Filter Tabs */}
        <ScrollFlipCard direction="up" flipDegrees={14} distance={28}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-7 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
              <p className="text-xs sm:text-sm font-mono text-[#A65B43] dark:text-[#D47E63]">
                Selected Exhibition
              </p>
            </div>
            <h2
              id="projects-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#252821] dark:text-[#FAF8F3] leading-[0.98]"
              style={{ textWrap: 'balance' }}
            >
              Projects &amp; <span className="italic font-semibold">case studies.</span>
            </h2>
            <p className="text-sm text-[#4A4E43] dark:text-[#CFC7B8]">
              Open any study to review the context, architecture, deliverables, and measurable
              results.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FAF8F3] dark:bg-[#2C3028] border border-[#DED6C8] dark:border-[#DED6C8]/20 rounded-sm self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option)}
                  className={`relative px-4 py-2 min-h-[38px] text-xs font-semibold rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43] ${
                    isActive
                      ? 'text-[#FAF8F3]'
                      : 'text-[#5B5F52] dark:text-[#CFC7B8] hover:text-[#252821] dark:hover:text-[#FAF8F3]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-[2px] bg-[#A65B43]"
                    />
                  )}
                  <span className="relative z-10">{option}</span>
                </button>
              );
            })}
          </div>
          </div>
        </ScrollFlipCard>

        {/* Editorial Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isWideSpotlight = idx === 0 && activeFilter === 'All Work';
              const photoOnLeft = idx % 2 === 1 || isWideSpotlight;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 26, rotateX: -22, transformPerspective: 1000 }
                  }
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: false, amount: 0.16 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.94, rotateX: 12, transformPerspective: 1000 }
                  }
                  transition={{
                    duration: 0.55,
                    delay: Math.min(idx * 0.05, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`group editorial-card hover:border-[#A65B43] dark:hover:border-[#D47E63] transition-colors duration-200 overflow-hidden ${
                    isWideSpotlight ? 'lg:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className={`w-full h-full p-6 sm:p-8 flex flex-col sm:flex-row ${
                      photoOnLeft ? 'sm:flex-row-reverse' : 'sm:flex-row'
                    } items-center justify-between gap-7 sm:gap-9 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43] focus-visible:ring-inset`}
                  >
                    {/* Editorial Narrative Column */}
                    <div className="flex-1 min-w-0 space-y-3.5">
                      <div className="font-mono text-xs text-[#A65B43] dark:text-[#D47E63] tabular-nums">
                        {project.category} · {project.year} · {project.client}
                      </div>

                      <h3
                        className={`font-display font-bold tracking-tight text-[#252821] dark:text-[#FAF8F3] leading-[1.02] group-hover:text-[#A65B43] dark:group-hover:text-[#D47E63] transition-colors ${
                          isWideSpotlight ? 'text-3xl sm:text-4xl md:text-5xl' : 'text-2xl sm:text-3xl'
                        }`}
                      >
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-[#4A4E43] dark:text-[#CFC7B8] leading-relaxed max-w-[56ch]">
                        {isWideSpotlight ? project.summary : project.subtitle}
                      </p>

                      {/* Clean Unboxed Technologies Line */}
                      <div className="text-[11px] sm:text-xs font-mono text-[#5B5F52] dark:text-[#A8A295] pt-0.5">
                        {project.technologies.join(' · ')}
                      </div>

                      {isWideSpotlight && (
                        <div className="grid grid-cols-3 gap-5 pt-3 border-t border-[#DED6C8] dark:border-[#383D32] max-w-md">
                          {project.metrics.map((metric) => (
                            <div key={metric.label}>
                              <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums leading-none text-[#252821] dark:text-[#FAF8F3]">
                                {metric.value}
                              </div>
                              <div className="text-[11px] font-mono text-[#5B5F52] dark:text-[#A8A295] mt-1">
                                {metric.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="pt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A65B43] dark:text-[#D47E63]">
                        <span>Read case study</span>
                        <ArrowUpRight
                          className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    {/* Matted Editorial Thumbnail Placed Aside (Scroll-Reactive 3D Tilt) */}
                    <ScrollTiltFrame
                      side={photoOnLeft ? 'left' : 'right'}
                      className={`shrink-0 ${
                        isWideSpotlight
                          ? 'w-full sm:w-72 md:w-84 h-56 sm:h-64'
                          : 'w-full sm:w-48 md:w-52 h-52 sm:h-52'
                      }`}
                    >
                      <div className="w-full h-full bg-[#F3EBDD] dark:bg-[#252821] border border-[#DED6C8] dark:border-[#DED6C8]/20 p-2 transition-colors duration-200">
                        <div className="w-full h-full overflow-hidden bg-[#DED6C8]/40 dark:bg-[#1E211B]">
                          <ProjectThumbnail project={project} />
                        </div>
                      </div>
                    </ScrollTiltFrame>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
