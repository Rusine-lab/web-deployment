import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: Array<'All Work' | ProjectCategory> = [
  'All Work',
  'Frontend & Web',
  'Graphic Design',
];

function ProjectThumbnail({
  project,
  focusLeft,
}: {
  project: ProjectItem;
  focusLeft?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (!project.imageUrl || failed) {
    return (
      <div className="w-full h-full flex flex-col justify-end p-6 bg-[#151715]">
        <span className="font-mono text-xs text-[#EE4B2F] tabular-nums">
          {project.category} · {project.year}
        </span>
        <div className="font-display text-2xl font-bold text-[#F4F4F0] mt-2">{project.title}</div>
      </div>
    );
  }

  return (
    <img
      src={project.imageUrl}
      alt={project.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${
        focusLeft ? 'object-[22%_50%]' : 'object-center'
      } transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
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
      className="py-14 sm:py-20 bg-[#F6F6F3] dark:bg-[#0D0E0D] border-b border-[#E4E4DF] dark:border-[#242622] transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-10 sm:space-y-12">
        {/* Section Header + Filter Segmented Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono text-[#D9381E] dark:text-[#EE4B2F]">
              01 / Selected Exhibition
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#121311] dark:text-[#F4F4F0] leading-[1.0]"
              style={{ textWrap: 'balance' }}
            >
              Selected projects &amp; case studies.
            </h2>
            <p className="text-sm sm:text-base text-[#5A5B56] dark:text-[#A6A69E]">
              Client storefronts, Figma component architectures, and printed brand identities.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FFFFFF] dark:bg-[#151715] border border-[#E4E4DF] dark:border-[#262824] rounded-[2px] self-start lg:self-auto"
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
                  className={`relative px-4 py-2 min-h-[38px] text-xs font-semibold rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E] ${
                    isActive
                      ? 'text-white'
                      : 'text-[#5A5B56] dark:text-[#A6A69E] hover:text-[#121311] dark:hover:text-[#F4F4F0]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-[2px] bg-[#121311] dark:bg-[#EE4B2F]"
                    />
                  )}
                  <span className="relative z-10">{option}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Exhibition Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isWideLead = idx === 0 && activeFilter === 'All Work';
              const isFourthWide = idx === 3 && activeFilter === 'All Work';
              const colSpanClass =
                isWideLead || isFourthWide ? 'lg:col-span-12' : 'lg:col-span-6';

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className={`group studio-surface hover:border-[#121311]/45 dark:hover:border-[#F4F4F0]/35 transition-colors duration-200 overflow-hidden ${colSpanClass}`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className={`w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E] focus-visible:ring-inset ${
                      isWideLead
                        ? 'grid grid-cols-1 lg:grid-cols-12 items-stretch'
                        : isFourthWide
                          ? 'grid grid-cols-1 lg:grid-cols-12 items-stretch'
                          : 'flex flex-col justify-between'
                    }`}
                  >
                    {/* Media Frame */}
                    <div
                      className={`overflow-hidden bg-[#EAEAE5] dark:bg-[#1A1C19] ${
                        isWideLead
                          ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[380px] lg:order-2 border-b lg:border-b-0 lg:border-l border-[#E4E4DF] dark:border-[#262824]'
                          : isFourthWide
                            ? 'lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[320px] border-b lg:border-b-0 lg:border-r border-[#E4E4DF] dark:border-[#262824]'
                            : 'aspect-[16/10] w-full border-b border-[#E4E4DF] dark:border-[#262824]'
                      }`}
                    >
                      <ProjectThumbnail
                        project={project}
                        focusLeft={project.id === 'swiss-type-posters'}
                      />
                    </div>

                    {/* Editorial Narrative Column */}
                    <div
                      className={`p-5 sm:p-7 flex flex-col justify-between gap-5 ${
                        isWideLead
                          ? 'lg:col-span-5 lg:order-1'
                          : isFourthWide
                            ? 'lg:col-span-6'
                            : 'flex-1'
                      }`}
                    >
                      <div className="space-y-3.5">
                        <div className="font-mono text-xs text-[#5A5B56] dark:text-[#A6A69E] tabular-nums">
                          <span className="text-[#D9381E] dark:text-[#EE4B2F]">{project.category}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{project.year}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{project.client}</span>
                        </div>

                        <h3
                          className={`font-display font-bold tracking-tight text-[#121311] dark:text-[#F4F4F0] leading-[1.04] group-hover:text-[#D9381E] dark:group-hover:text-[#EE4B2F] transition-colors ${
                            isWideLead ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
                          }`}
                        >
                          {project.title}
                        </h3>

                        <p className="text-sm text-[#5A5B56] dark:text-[#A6A69E] leading-relaxed max-w-[54ch]">
                          {isWideLead || isFourthWide ? project.summary : project.subtitle}
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#E4E4DF] dark:border-[#262824]">
                          {project.metrics.map((metric) => (
                            <div key={metric.label}>
                              <div className="font-display text-xl sm:text-2xl font-bold tabular-nums leading-none text-[#121311] dark:text-[#F4F4F0]">
                                {metric.value}
                              </div>
                              <div className="text-[11px] font-mono text-[#5A5B56] dark:text-[#A6A69E] mt-1">
                                {metric.label}
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center justify-between gap-4 pt-1">
                          <span className="text-[11px] font-mono text-[#5A5B56] dark:text-[#A6A69E] truncate">
                            {project.technologies.join(' · ')}
                          </span>

                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9381E] dark:text-[#EE4B2F] whitespace-nowrap shrink-0">
                            <span>Read case study</span>
                            <ArrowUpRight
                              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                      </div>
                    </div>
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
