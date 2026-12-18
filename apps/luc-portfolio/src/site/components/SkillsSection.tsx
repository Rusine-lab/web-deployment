import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICE_OFFERINGS, SKILL_GROUPS } from '../data/portfolioData';
import { EditorialCarousel } from './EditorialCarousel';

interface SkillsSectionProps {
  onRequestService: (serviceTitle: string) => void;
}

export function SkillsSection({ onRequestService }: SkillsSectionProps) {
  const capabilitySlides = SKILL_GROUPS.map((group) => (
    <article
      key={group.id}
      className="py-10 px-14 sm:p-12 md:px-16 lg:px-20 flex flex-col justify-between gap-8 min-h-[290px]"
    >
      <div className="space-y-5">
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-mono text-xs sm:text-sm text-[#EE4B2F] tabular-nums">
            {group.index} / Capability
          </span>
        </div>

        <div className="space-y-3">
          <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F4F4F0] leading-[1.05]">
            {group.title}
          </h3>
          <p className="text-base sm:text-lg text-[#A6A69E] leading-relaxed max-w-2xl">
            {group.focus}
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {group.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm sm:text-base text-[#F4F4F0]/90"
            >
              <Check className="w-4 h-4 text-[#EE4B2F] shrink-0 mt-1" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-5 border-t border-[#2C2F2A] text-xs sm:text-sm font-mono text-[#A6A69E]">
        {group.tools.join(' · ')}
      </div>
    </article>
  ));

  const serviceSlides = SERVICE_OFFERINGS.map((service) => (
    <article
      key={service.index}
      className="py-10 px-14 sm:p-12 md:px-16 lg:px-20 flex flex-col justify-between gap-8 min-h-[290px]"
    >
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="text-xs sm:text-sm font-mono text-[#EE4B2F] tabular-nums">
            {service.index} · {service.category} · {service.timeline}
          </div>
          <h4 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F4F4F0] leading-[1.05]">
            {service.title}
          </h4>
          <p className="text-base sm:text-lg text-[#A6A69E] leading-relaxed">
            {service.description}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onRequestService(service.title)}
          className="self-start inline-flex items-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#EE4B2F] hover:bg-[#D9381E] rounded-[2px] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Book or Inquire</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="pt-5 border-t border-[#2C2F2A] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-mono text-[#F4F4F0]/80">
        {service.deliverables.map((item) => (
          <div key={item} className="flex items-center gap-2.5">
            <Check className="w-4 h-4 text-[#EE4B2F] shrink-0" aria-hidden="true" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </article>
  ));

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-14 sm:py-20 bg-[#121311] text-[#F4F4F0] border-b border-[#242622] transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-12 sm:space-y-14">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono text-[#EE4B2F]">03 / Practice &amp; Capabilities</p>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F4F0] leading-[1.0]"
              style={{ textWrap: 'balance' }}
            >
              Engineering, Figma systems &amp; visual identity.
            </h2>
          </div>
          <p className="text-sm text-[#A6A69E] max-w-md leading-relaxed">
            Three disciplines aligned under one roof so brand direction never breaks between design and production code.
          </p>
        </div>

        {/* Enlarged Scrollable Capabilities Track */}
        <EditorialCarousel items={capabilitySlides} label="capability" tone="dark" />

        {/* Services & Commissions Scrollable Track */}
        <div className="space-y-6 pt-2">
          <div className="space-y-2">
            <p className="text-xs font-mono text-[#EE4B2F]">Commissions &amp; Availability</p>
            <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F4F4F0] leading-[1.04]">
              Ways we can work together.
            </h3>
          </div>

          <EditorialCarousel items={serviceSlides} label="commission offering" tone="dark" />
        </div>
      </div>
    </section>
  );
}
