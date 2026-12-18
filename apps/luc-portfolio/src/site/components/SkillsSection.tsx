import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICE_OFFERINGS, SKILL_GROUPS } from '../data/portfolioData';
import { InteractiveCraftLab } from './InteractiveCraftLab';
import { ScrollFlipCard } from './ScrollPrimitives';

interface SkillsSectionProps {
  onRequestService: (serviceTitle: string) => void;
}

export function SkillsSection({ onRequestService }: SkillsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-28 bg-[#252821] text-[#FAF8F3] border-b border-[#DED6C8]/15 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-18">
        {/* Section Heading */}
        <ScrollFlipCard direction="up" flipDegrees={14} distance={30}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="w-7 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-mono text-[#C5A46D]">Core Skills &amp; Craft</p>
              </div>
              <h2
                id="skills-heading"
                className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#FAF8F3] leading-[0.98]"
                style={{ textWrap: 'balance' }}
              >
                Engineering, UI &amp; <span className="italic font-semibold text-[#C5A46D]">visual craft.</span>
              </h2>
            </div>
            <p className="text-sm text-[#DED6C8] max-w-md leading-relaxed">
              Practical frontend engineering, Figma UI/UX systems, and graphic design habits built
              across responsive web launches and visual identities.
            </p>
          </div>
        </ScrollFlipCard>

        {/* Primary 3-Column Core Technical & Design Capability Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, idx) => (
            <ScrollFlipCard
              key={group.id}
              direction={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
              flipDegrees={18}
              distance={32}
            >
              <motion.article
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="h-full editorial-card-dark p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#C5A46D]/45 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FAF8F3] leading-tight">
                      {group.title}
                    </h3>
                    <span className="font-mono text-xs text-[#C5A46D] tabular-nums">
                      {group.index}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#DED6C8] leading-relaxed">{group.focus}</p>

                  <ul className="space-y-2.5 pt-2">
                    {group.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F3EBDD]"
                      >
                        <Check
                          className="w-4 h-4 text-[#A65B43] dark:text-[#D47E63] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#DED6C8]/15 text-xs font-mono text-[#C5A46D]">
                  {group.tools.join(' · ')}
                </div>
              </motion.article>
            </ScrollFlipCard>
          ))}
        </div>

        {/* Personal photo space */}
        <ScrollFlipCard direction="up" flipDegrees={14} distance={34}>
          <figure className="editorial-card-dark overflow-hidden grid grid-cols-1 md:grid-cols-5">
            <div className="md:col-span-2 aspect-[3/4] md:aspect-auto md:min-h-[460px]">
              <img
                src="/images/kenny_skills.jpg"
                alt="IRIHO Kennedy Kenny standing by a brick wall, looking out"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="md:col-span-3 p-6 sm:p-10 flex flex-col justify-center gap-4">
              <div className="flex items-center gap-3">
                <span className="w-6 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
                <p className="text-xs font-mono text-[#C5A46D]">Focus &amp; Discipline</p>
              </div>
              <p className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#FAF8F3] leading-tight">
                Every skill starts with <span className="italic text-[#C5A46D]">showing up.</span>
              </p>
              <p className="text-sm text-[#DED6C8] leading-relaxed max-w-md">
                The same focus I bring to the court goes into every interface I build and every
                design I shape.
              </p>
            </figcaption>
          </figure>
        </ScrollFlipCard>

        {/* Interactive Studio Sandbox (Figma & Design) */}
        <ScrollFlipCard direction="up" flipDegrees={14} distance={34}>
          <InteractiveCraftLab />
        </ScrollFlipCard>

        {/* Services Editorial Ledger (Focused on Engineering & Design) */}
        <div className="space-y-6 pt-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
              <p className="text-xs font-mono text-[#C5A46D]">Services &amp; Commissions</p>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF8F3] leading-[1.02]">
              How we can work together.
            </h3>
          </div>

          <div className="border-t border-[#DED6C8]/20 divide-y divide-[#DED6C8]/20">
            {SERVICE_OFFERINGS.map((service, idx) => (
              <motion.div
                key={service.index}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 24, rotateX: -20, transformPerspective: 950 }
                }
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.52, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start origin-top"
              >
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="text-xs font-mono text-[#C5A46D] tabular-nums">
                    {service.index} · {service.category} · {service.timeline}
                  </div>
                  <h4 className="font-display text-2xl sm:text-3xl font-bold text-[#FAF8F3] group-hover:text-[#C5A46D] transition-colors leading-tight">
                    {service.title}
                  </h4>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <p className="text-sm text-[#DED6C8] leading-relaxed">{service.description}</p>
                  <div className="text-xs font-mono text-[#F3EBDD]/80">
                    {service.deliverables.join(' · ')}
                  </div>
                </div>

                <div className="lg:col-span-3 flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() => onRequestService(service.title)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-xs font-semibold text-[#FAF8F3] bg-[#A65B43] hover:bg-[#8E4B35] rounded-sm transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>Book or Inquire</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
