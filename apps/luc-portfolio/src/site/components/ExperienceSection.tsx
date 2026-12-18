import { useState } from 'react';
import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import {
  CERTIFICATIONS_LIST,
  EXPERIENCE_TIMELINE,
  TESTIMONIALS_LIST,
} from '../data/portfolioData';
import { EditorialCarousel } from './EditorialCarousel';

export function ExperienceSection() {
  const [timelineFilter, setTimelineFilter] = useState<'All' | 'Experience' | 'Education'>('All');

  const items =
    timelineFilter === 'All'
      ? EXPERIENCE_TIMELINE
      : EXPERIENCE_TIMELINE.filter((item) => item.kind === timelineFilter);

  const timelineSlides = items.map((item) => (
    <article
      key={`${item.period}-${item.title}`}
      className="py-10 px-14 sm:p-10 md:px-14 flex flex-col justify-between gap-6 min-h-[260px]"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-mono">
          <span className="text-[#D9381E] dark:text-[#EE4B2F] tabular-nums">{item.period}</span>
          <span className="text-[#5A5B56] dark:text-[#A6A69E]">
            {item.kind} · {item.location}
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="text-xs sm:text-sm font-semibold text-[#5A5B56] dark:text-[#A6A69E]">
            {item.organization}
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#121311] dark:text-[#F4F4F0] leading-tight">
            {item.title}
          </h3>
        </div>

        <p className="text-base sm:text-lg text-[#5A5B56] dark:text-[#A6A69E] leading-relaxed">
          {item.detail}
        </p>
      </div>

      <ul className="pt-4 border-t border-[#E4E4DF] dark:border-[#262824] space-y-2 text-sm sm:text-base text-[#121311]/90 dark:text-[#F4F4F0]/90 list-disc pl-5 marker:text-[#D9381E] dark:marker:text-[#EE4B2F]">
        {item.achievements.map((ach) => (
          <li key={ach}>{ach}</li>
        ))}
      </ul>
    </article>
  ));

  const certificationSlides = CERTIFICATIONS_LIST.map((cert) => (
    <article
      key={cert.id}
      className="py-10 px-14 sm:p-12 md:px-16 lg:px-20 flex flex-col justify-between gap-8 min-h-[260px]"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-[#5A5B56] dark:text-[#A6A69E]">
            <Award className="w-4 h-4 text-[#D9381E] dark:text-[#EE4B2F]" aria-hidden="true" />
            <span>{cert.category}</span>
          </span>
          <span className="font-mono text-xs sm:text-sm text-[#D9381E] dark:text-[#EE4B2F] tabular-nums">
            {cert.index}
          </span>
        </div>

        <h4 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#121311] dark:text-[#F4F4F0] leading-[1.06]">
          {cert.title}
        </h4>

        <p className="text-base sm:text-lg text-[#5A5B56] dark:text-[#A6A69E] leading-relaxed max-w-2xl">
          {cert.summary}
        </p>
      </div>

      <div className="pt-5 border-t border-[#E4E4DF] dark:border-[#262824] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span className="text-sm sm:text-base font-semibold text-[#121311] dark:text-[#F4F4F0]">
          {cert.level}
        </span>
        <span className="text-xs sm:text-sm font-mono text-[#5A5B56] dark:text-[#A6A69E]">
          {cert.issuer}
        </span>
      </div>
    </article>
  ));

  const testimonialSlides = TESTIMONIALS_LIST.map((item) => (
    <figure
      key={item.id}
      className="py-12 px-14 sm:py-14 sm:px-16 md:px-20 flex flex-col items-center text-center justify-between gap-8 min-h-[290px]"
    >
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm font-mono text-[#5A5B56] dark:text-[#A6A69E]">
        <span>{item.discipline}</span>
        <span aria-hidden="true">·</span>
        <span className="text-[#D9381E] dark:text-[#EE4B2F]">{item.outcome}</span>
      </div>

      <blockquote className="text-lg sm:text-2xl font-medium text-[#121311] dark:text-[#F4F4F0] leading-relaxed max-w-3xl">
        “{item.quote}”
      </blockquote>

      <figcaption className="pt-5 border-t border-[#E4E4DF] dark:border-[#262824] w-full max-w-md space-y-1">
        <div className="font-display text-xl sm:text-2xl font-bold text-[#121311] dark:text-[#F4F4F0]">
          {item.author}
        </div>
        <div className="text-xs sm:text-sm text-[#5A5B56] dark:text-[#A6A69E]">
          {item.role} · {item.organization}
        </div>
      </figcaption>
    </figure>
  ));

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-14 sm:py-20 bg-[#FFFFFF] dark:bg-[#111210] border-b border-[#E4E4DF] dark:border-[#242622] transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-14">
        {/* Resume-Style Architectural Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <p className="text-xs font-mono text-[#D9381E] dark:text-[#EE4B2F]">
              04 / Experience &amp; Training
            </p>
            <h2
              id="experience-heading"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#121311] dark:text-[#F4F4F0] leading-[1.0]"
              style={{ textWrap: 'balance' }}
            >
              Where I’ve worked &amp; trained.
            </h2>
            <p className="text-sm text-[#5A5B56] dark:text-[#A6A69E] leading-relaxed">
              Independent frontend engineering, brand identity commissions, and structured UI design practice.
            </p>

            {/* Filter Switch */}
            <div
              role="tablist"
              aria-label="Filter journey by type"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F6F6F3] dark:bg-[#151715] border border-[#E4E4DF] dark:border-[#262824] rounded-[2px]"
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
                    className={`relative px-3.5 py-1.5 min-h-[36px] text-xs font-semibold rounded-[2px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9381E] ${
                      active
                        ? 'text-white'
                        : 'text-[#5A5B56] dark:text-[#A6A69E] hover:text-[#121311] dark:hover:text-[#F4F4F0]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="experience-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-[2px] bg-[#121311] dark:bg-[#EE4B2F]"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Enlarged Scrollable Timeline Cards */}
          <div className="lg:col-span-8">
            <EditorialCarousel
              items={timelineSlides}
              label="timeline entry"
              tone="light"
              resetKey={timelineFilter}
            />
          </div>
        </div>

        {/* Languages & Certified Credentials */}
        <div
          id="certifications"
          className="space-y-6 pt-10 border-t border-[#E4E4DF] dark:border-[#242622]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono text-[#D9381E] dark:text-[#EE4B2F]">
                Languages &amp; Certificates
              </p>
              <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#121311] dark:text-[#F4F4F0] leading-[1.04]">
                Bilingual communication &amp; business training.
              </h3>
            </div>
            <p className="text-sm text-[#5A5B56] dark:text-[#A6A69E] max-w-md leading-relaxed">
              Certified working fluency in both French and English.
            </p>
          </div>

          <EditorialCarousel items={certificationSlides} label="certificate" tone="light" />
        </div>

        {/* Direct Collaborator & Client Notes */}
        <div
          id="testimonials"
          className="space-y-6 pt-10 border-t border-[#E4E4DF] dark:border-[#242622]"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono text-[#D9381E] dark:text-[#EE4B2F]">
              Client &amp; Team Notes
            </p>
            <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#121311] dark:text-[#F4F4F0] leading-[1.04]">
              From founders &amp; teams I’ve shipped alongside.
            </h3>
          </div>

          <EditorialCarousel
            items={testimonialSlides}
            label="client testimonial"
            tone="light"
          />
        </div>
      </div>
    </section>
  );
}
