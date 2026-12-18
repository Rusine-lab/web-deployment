import { useState } from 'react';
import { KENNY_PROFILE } from '../data/portfolioData';

const WORKING_PRINCIPLES = [
  {
    index: '01',
    title: 'Design in Figma, ship in code',
    detail:
      'Every component, spacing rule, and state starts structured in Figma so React builds stay true to the layout.',
  },
  {
    index: '02',
    title: 'Fast on cellular connections',
    detail:
      'Lean bundles, zero runtime bloat, and crisp typography so sites load fast on phones across Kigali and beyond.',
  },
  {
    index: '03',
    title: 'Cohesive from web to print',
    detail:
      'From storefronts and UI kits to printed event posters and packaging, your visual identity stays unified.',
  },
];

export function AboutSection() {
  const [studioImgError, setStudioImgError] = useState(false);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-14 sm:py-20 bg-[#FFFFFF] dark:bg-[#111210] border-b border-[#E4E4DF] dark:border-[#242622] transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-12">
        {/* Top Editorial Intro + Studio Workspace Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-mono text-[#D9381E] dark:text-[#EE4B2F]">
                02 / About — {KENNY_PROFILE.fullName}
              </p>

              <h2
                id="about-heading"
                className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#121311] dark:text-[#F4F4F0] leading-[1.02]"
                style={{ textWrap: 'balance' }}
              >
                Where systems engineering meets print-sharp visual design.
              </h2>

              <p className="text-sm sm:text-base text-[#5A5B56] dark:text-[#A6A69E] leading-relaxed max-w-[54ch]">
                Based in Kigali, Rwanda, I work across UI design and frontend code—helping startups,
                founders, and events move from brand direction and Figma prototypes to fast React sites.
              </p>

              <p className="text-sm sm:text-base text-[#5A5B56] dark:text-[#A6A69E] leading-relaxed max-w-[54ch]">
                Certified in both French (DELF B2) and English (Duolingo B2), I collaborate cleanly
                with founders and product teams from first sketch to launch.
              </p>
            </div>

            <div className="pt-6 border-t border-[#E4E4DF] dark:border-[#242622] grid grid-cols-2 gap-6">
              <div>
                <div className="text-xs font-mono text-[#5A5B56] dark:text-[#A6A69E]">Base</div>
                <div className="text-sm font-semibold text-[#121311] dark:text-[#F4F4F0] mt-1">
                  {KENNY_PROFILE.location}
                </div>
              </div>
              <div>
                <div className="text-xs font-mono text-[#5A5B56] dark:text-[#A6A69E]">Languages</div>
                <div className="text-sm font-semibold text-[#121311] dark:text-[#F4F4F0] mt-1">
                  French (B2) · English (B2)
                </div>
              </div>
            </div>
          </div>

          <figure className="lg:col-span-6 studio-surface p-3 flex flex-col justify-between">
            <div className="flex-1 min-h-[340px] sm:min-h-[420px] aspect-[4/5] lg:aspect-auto overflow-hidden bg-[#EAEAE5] dark:bg-[#1A1C19]">
              {!studioImgError ? (
                <img
                  src="/assets/aistudio/motion_photo_2110649949584064227_f1eaaa57.jpg"
                  alt="IRIHO Kennedy Kenny standing beside a brick wall overlooking the outdoor court"
                  referrerPolicy="no-referrer"
                  onError={() => setStudioImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex items-end p-6 bg-[#151715]">
                  <span className="font-display text-2xl text-[#F4F4F0]">
                    Studio &amp; Frontend Practice
                  </span>
                </div>
              )}
            </div>
            <figcaption className="pt-3 flex items-center justify-between text-[11px] font-mono text-[#5A5B56] dark:text-[#A6A69E]">
              <span>02 / Focus &amp; Craft</span>
              <span>Kigali</span>
            </figcaption>
          </figure>
        </div>

        {/* 3-Column Working Principles Hairline Ledger */}
        <div className="border-t border-[#E4E4DF] dark:border-[#242622] pt-8 grid grid-cols-1 md:grid-cols-3 gap-7 md:divide-x md:divide-[#E4E4DF] dark:md:divide-[#242622]">
          {WORKING_PRINCIPLES.map((item, idx) => (
            <div key={item.index} className={`space-y-2.5 ${idx > 0 ? 'md:pl-8' : ''}`}>
              <div className="font-mono text-xs text-[#D9381E] dark:text-[#EE4B2F] tabular-nums">
                {item.index}
              </div>
              <h3 className="font-display text-xl font-bold text-[#121311] dark:text-[#F4F4F0] leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-[#5A5B56] dark:text-[#A6A69E] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
