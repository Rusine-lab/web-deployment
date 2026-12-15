import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award } from 'lucide-react';
import {
  CERTIFICATIONS_LIST,
  EXPERIENCE_TIMELINE,
  TESTIMONIALS_LIST,
} from '../data/portfolioData';
import { ScrollFlipCard } from './ScrollPrimitives';

export function ExperienceSection() {
  const [timelineFilter, setTimelineFilter] = useState<'All' | 'Experience' | 'Education'>('All');
  const prefersReducedMotion = useReducedMotion();

  const items =
    timelineFilter === 'All'
      ? EXPERIENCE_TIMELINE
      : EXPERIENCE_TIMELINE.filter((item) => item.kind === timelineFilter);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-20 sm:py-28 bg-[#FAF8F3] dark:bg-[#252821] border-b border-[#DED6C8] dark:border-[#DED6C8]/15 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-20">
        {/* Resume-Style Architectural Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <div className="flex items-center gap-3">
              <span className="w-7 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
              <p className="text-xs sm:text-sm font-mono text-[#A65B43] dark:text-[#D47E63]">
                Experience &amp; Education
              </p>
            </div>
            <h2
              id="experience-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#252821] dark:text-[#FAF8F3] leading-[0.98]"
              style={{ textWrap: 'balance' }}
            >
              Where I’ve <span className="italic font-semibold">worked and trained.</span>
            </h2>
            <p className="text-sm text-[#4A4E43] dark:text-[#CFC7B8] leading-relaxed">
              Frontend engineering, Figma UI/UX systems, graphic design, and applied design
              studies.
            </p>

            {/* Filter Switch */}
            <div
              role="tablist"
              aria-label="Filter journey by type"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3EBDD] dark:bg-[#2C3028] border border-[#DED6C8] dark:border-[#DED6C8]/20 rounded-sm"
            >
              {(['All', 'Experience', 'Education'] as const).map((tab) => {
                const active = timelineFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTimelineFilter(tab)}
                    className={`relative px-3.5 py-1.5 min-h-[36px] text-xs font-semibold rounded-[2px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43] ${
                      active
                        ? 'text-[#FAF8F3]'
                        : 'text-[#5B5F52] dark:text-[#CFC7B8] hover:text-[#252821] dark:hover:text-[#FAF8F3]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="experience-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-[2px] bg-[#A65B43]"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hairline-Divided Timeline Rows */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={timelineFilter}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 10, rotateX: -6, transformPerspective: 1000 }
                }
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -8, rotateX: 5, transformPerspective: 1000 }
                }
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="border-t border-[#DED6C8] dark:border-[#DED6C8]/15 divide-y divide-[#DED6C8] dark:divide-[#DED6C8]/15"
              >
                {items.map((item, idx) => (
                  <motion.article
                    key={`${item.period}-${item.title}`}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 24, rotateX: -20, transformPerspective: 950 }
                    }
                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      duration: 0.52,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 origin-top"
                  >
                    <div className="sm:col-span-4 space-y-1">
                      <div className="font-mono text-xs text-[#A65B43] dark:text-[#D47E63] tabular-nums">
                        {item.period}
                      </div>
                      <div className="text-xs font-semibold text-[#252821] dark:text-[#FAF8F3]">
                        {item.organization}
                      </div>
                      <div className="text-xs text-[#5B5F52] dark:text-[#A8A295]">
                        {item.kind} · {item.location}
                      </div>
                    </div>

                    <div className="sm:col-span-8 space-y-3">
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#252821] dark:text-[#FAF8F3] leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#4A4E43] dark:text-[#CFC7B8] leading-relaxed">
                        {item.detail}
                      </p>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-[#252821]/90 dark:text-[#F3EBDD]/90 list-disc pl-4 marker:text-[#C5A46D]">
                        {item.achievements.map((ach) => (
                          <li key={ach}>{ach}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Languages & Certified Credentials */}
        <div
          id="certifications"
          className="space-y-8 pt-10 border-t border-[#DED6C8] dark:border-[#DED6C8]/15"
        >
          <ScrollFlipCard direction="up" flipDegrees={14} distance={26}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
                  <p className="text-xs sm:text-sm font-mono text-[#A65B43] dark:text-[#D47E63]">
                    Languages &amp; Certificates
                  </p>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#252821] dark:text-[#FAF8F3] leading-[1.0]">
                  Certified bilingual communication <span className="italic font-semibold">&amp; business training.</span>
                </h3>
              </div>
              <p className="text-sm text-[#4A4E43] dark:text-[#CFC7B8] max-w-md leading-relaxed">
                Alongside engineering and design, I work fluently across French and English with
                formal language and business competition credentials.
              </p>
            </div>
          </ScrollFlipCard>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CERTIFICATIONS_LIST.map((cert, idx) => (
              <ScrollFlipCard
                key={cert.id}
                direction={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
                flipDegrees={18}
                distance={30}
              >
                <motion.article
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-[#F3EBDD] dark:bg-[#2C3028] border border-[#DED6C8] dark:border-[#DED6C8]/20 hover:border-[#A65B43]/50 dark:hover:border-[#D47E63]/50 rounded-sm p-6 sm:p-7 flex flex-col justify-between gap-5 transition-colors duration-200"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A65B43] dark:text-[#D47E63]">
                        <Award className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                        <span>{cert.category}</span>
                      </span>
                      <span className="font-mono text-xs text-[#C5A46D] tabular-nums">
                        {cert.index}
                      </span>
                    </div>

                    <h4 className="font-display text-2xl font-bold text-[#252821] dark:text-[#FAF8F3] leading-tight">
                      {cert.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-[#4A4E43] dark:text-[#CFC7B8] leading-relaxed">
                      {cert.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DED6C8] dark:border-[#DED6C8]/15 space-y-1">
                    <div className="text-xs font-semibold text-[#252821] dark:text-[#FAF8F3]">
                      {cert.level}
                    </div>
                    <div className="text-[11px] font-mono text-[#5B5F52] dark:text-[#A8A295]">
                      {cert.issuer}
                    </div>
                  </div>
                </motion.article>
              </ScrollFlipCard>
            ))}
          </div>
        </div>

        {/* Direct Collaborator & Client Notes */}
        <div
          id="testimonials"
          className="space-y-8 pt-10 border-t border-[#DED6C8] dark:border-[#DED6C8]/15"
        >
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
              <p className="text-xs sm:text-sm font-mono text-[#A65B43] dark:text-[#D47E63]">
                In Their Words
              </p>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#252821] dark:text-[#FAF8F3] leading-[1.0]">
              Notes from people I’ve worked alongside.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TESTIMONIALS_LIST.map((item, idx) => (
              <ScrollFlipCard
                key={item.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                flipDegrees={18}
                distance={32}
              >
                <motion.figure
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-[#F3EBDD] dark:bg-[#2C3028] border border-[#DED6C8] dark:border-[#DED6C8]/20 hover:border-[#A65B43]/50 dark:hover:border-[#D47E63]/50 rounded-sm p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-200"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#5B5F52] dark:text-[#CFC7B8]">
                      <span>{item.discipline}</span>
                      <span className="text-[#A65B43] dark:text-[#D47E63]">{item.outcome}</span>
                    </div>
                    <blockquote className="text-sm sm:text-base text-[#252821] dark:text-[#F3EBDD] leading-relaxed font-normal">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="pt-4 border-t border-[#DED6C8] dark:border-[#DED6C8]/15">
                    <div className="font-display text-xl font-bold text-[#252821] dark:text-[#FAF8F3]">
                      {item.author}
                    </div>
                    <div className="text-xs text-[#5B5F52] dark:text-[#A8A295] mt-0.5">
                      {item.role} · {item.organization}
                    </div>
                  </figcaption>
                </motion.figure>
              </ScrollFlipCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
