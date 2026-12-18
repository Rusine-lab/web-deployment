import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Camera, Code2, Gauge, Layers, Palette } from 'lucide-react';
import { CustomPhotos, KENNY_PROFILE } from '../data/portfolioData';
import { ScrollFlipCard, ScrollTiltFrame } from './ScrollPrimitives';
import { StudioSculpture3D } from './StudioSculpture3D';

interface AboutSectionProps {
  theme: 'light' | 'dark';
  photos: CustomPhotos;
  onOpenPhotoUpload: () => void;
}

const PILLARS = [
  {
    index: '01',
    icon: Code2,
    title: 'Frontend Engineering',
    detail: 'Accessible React, TypeScript, and Tailwind interfaces built to move fast on every screen.',
  },
  {
    index: '02',
    icon: Layers,
    title: 'Figma UI/UX Systems',
    detail: 'Structured component kits, responsive tokens, and prototypes built for clean code handoff.',
  },
  {
    index: '03',
    icon: Palette,
    title: 'Graphic & Brand Design',
    detail: 'Visual identities, Swiss-grid event posters, print collateral, and campaign graphics.',
  },
  {
    index: '04',
    icon: Gauge,
    title: 'Performance & Delivery',
    detail: 'Accessible, responsive builds tuned for real-world speed, clarity, and reliability.',
  },
];

interface AlternatingStoryRowProps {
  index: number;
  src: string;
  alt: string;
  kicker: string;
  title: string;
  description: string;
}

function AlternatingStoryRow({
  index,
  src,
  alt,
  kicker,
  title,
  description,
}: AlternatingStoryRowProps) {
  const [imgError, setImgError] = useState(false);
  const photoOnLeft = index % 2 === 1;

  return (
    <article
      className={`pt-10 border-t border-[#DED6C8] dark:border-[#DED6C8]/15 flex flex-col sm:flex-row ${
        photoOnLeft ? 'sm:flex-row-reverse' : 'sm:flex-row'
      } items-center justify-between gap-8 sm:gap-12`}
    >
      {/* Scroll-Driven Directional Editorial Copy */}
      <ScrollFlipCard
        direction={photoOnLeft ? 'right' : 'left'}
        flipDegrees={18}
        distance={28}
        className="flex-1 min-w-0"
      >
        <div className="space-y-3">
          <div className="font-mono text-xs text-[#A65B43] dark:text-[#D47E63] tabular-nums">
            {kicker}
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#252821] dark:text-[#FAF8F3] leading-[1.02]">
            {title}
          </h3>
          <p className="text-sm sm:text-base text-[#4A4E43] dark:text-[#CFC7B8] leading-relaxed max-w-[58ch]">
            {description}
          </p>
        </div>
      </ScrollFlipCard>

      {/* Scroll-Coupled 3D Rotating Photo Frame (Alternating Left/Right) */}
      <ScrollTiltFrame
        side={photoOnLeft ? 'left' : 'right'}
        className="w-full sm:w-60 md:w-72 shrink-0"
      >
        <div className="bg-[#F3EBDD] dark:bg-[#2C3028] border border-[#DED6C8] dark:border-[#DED6C8]/20 p-2.5 shadow-[0_18px_36px_-22px_rgba(37,40,33,0.28)] dark:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.55)] transition-colors duration-200">
          <div className="w-full h-56 sm:h-52 overflow-hidden bg-[#DED6C8]/40 dark:bg-[#1E211B]">
            {!imgError && src ? (
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
              />
            ) : (
              <div className="w-full h-full flex items-end p-4 bg-[#252821] dark:bg-[#1E211B]">
                <span className="text-xs font-medium text-[#FAF8F3]">{title}</span>
              </div>
            )}
          </div>
        </div>
      </ScrollTiltFrame>
    </article>
  );
}

export function AboutSection({ theme, photos, onOpenPhotoUpload }: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-28 bg-[#FAF8F3] dark:bg-[#252821] border-b border-[#DED6C8] dark:border-[#DED6C8]/15 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-18">
        {/* Top Asymmetrical Editorial Intro + 2x2 Discipline Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <ScrollFlipCard direction="up" flipDegrees={16} distance={32} className="lg:col-span-6">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-7 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-mono text-[#A65B43] dark:text-[#D47E63]">
                  About · {KENNY_PROFILE.fullName}
                </p>
              </div>
              <h2
                id="about-heading"
                className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#252821] dark:text-[#FAF8F3] leading-[0.98]"
                style={{ textWrap: 'balance' }}
              >
                Built in code. <span className="italic font-semibold">Designed with clarity.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#252821]/90 dark:text-[#F3EBDD]/90 leading-relaxed max-w-[60ch]">
                {KENNY_PROFILE.extendedBio}
              </p>
              <p className="text-sm sm:text-base text-[#5B5F52] dark:text-[#CFC7B8] leading-relaxed max-w-[60ch]">
                {KENNY_PROFILE.goals}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenPhotoUpload}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#252821] dark:text-[#FAF8F3] bg-[#F3EBDD] dark:bg-[#2C3028] border border-[#DED6C8] dark:border-[#DED6C8]/20 hover:border-[#A65B43] dark:hover:border-[#D47E63] hover:text-[#A65B43] dark:hover:text-[#D47E63] rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43]"
                >
                  <Camera className="w-4 h-4 text-[#A65B43] dark:text-[#D47E63]" aria-hidden="true" />
                  <span>Replace with your 2–3 personal photos</span>
                </button>
              </div>
            </div>
          </ScrollFlipCard>

          {/* Right 2x2 Architectural Hairline Grid */}
          <div className="lg:col-span-6 border border-[#DED6C8] dark:border-[#DED6C8]/20 bg-[#DED6C8] dark:bg-[#DED6C8]/15 grid grid-cols-1 sm:grid-cols-2 gap-px">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          y: 26,
                          rotateX: -28,
                          transformPerspective: 850,
                        }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    transformPerspective: 850,
                  }}
                  viewport={{ once: false, amount: 0.22 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="bg-[#F3EBDD] dark:bg-[#2C3028] p-6 sm:p-7 space-y-3 transition-colors duration-200 origin-top"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="w-4 h-4 text-[#A65B43] dark:text-[#D47E63]" aria-hidden="true" />
                    <span className="font-mono text-[11px] text-[#C5A46D]">{pillar.index}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#252821] dark:text-[#FAF8F3] leading-tight pt-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A4E43] dark:text-[#CFC7B8] leading-relaxed">
                    {pillar.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Interactive Three.js 3D Kinetic Studio Sculpture */}
        <ScrollFlipCard direction="up" flipDegrees={14} distance={40}>
          <StudioSculpture3D theme={theme} />
        </ScrollFlipCard>

        {/* Alternating Editorial Studio Story Rows */}
        <div className="space-y-10">
          <AlternatingStoryRow
            index={0}
            src="/images/kenny_cap.jpg"
            alt="IRIHO Kennedy Kenny studio portrait for frontend and design practice"
            kicker="01 · Engineering & Code"
            title="Frontend Engineering & React Craft"
            description="Building modular React and TypeScript interfaces, accessible component libraries, and responsive layouts tailored to feel fast on phones and crisp on widescreen displays."
          />
          <AlternatingStoryRow
            index={1}
            src="/images/project_kinetic_system_1796114852780.jpg"
            alt="Modular UI layout grid frames and Figma design token architecture"
            kicker="02 · Figma & UI Systems"
            title="Structured Design Systems & Prototypes"
            description="Mapping user flows, auto-layout frames, and reusable token scales in Figma so product teams move smoothly from concept review into clean production code."
          />
          <AlternatingStoryRow
            index={2}
            src="/images/project_botanical_archive_1796114851707.jpg"
            alt="Editorial print typography and brand design spread"
            kicker="03 · Visual Identity"
            title="Graphic Design & Editorial Print"
            description="Designing memorable brand marks, Swiss-grid posters, and cohesive social launch kits that hold strong visual hierarchy across both screen and print."
          />
        </div>
      </div>
    </section>
  );
}
