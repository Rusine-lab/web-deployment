import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import {
  CustomPhotos,
  HOBBY_NOTES,
  HOBBY_STORIES,
  HobbyStoryItem,
  KENNY_PROFILE,
  SectionId,
} from '../data/portfolioData';

interface HobbiesPageProps {
  photos: CustomPhotos;
  onNavigateSection: (section: SectionId) => void;
}

function HobbyStoryBand({
  story,
  index,
  src,
}: {
  story: HobbyStoryItem;
  index: number;
  src: string;
}) {
  const [imgError, setImgError] = useState(false);
  const photoOnLeft = index % 2 === 1;

  useEffect(() => {
    setImgError(false);
  }, [src]);

  return (
    <article className="pt-10 border-t border-[#E4E4DF] dark:border-[#242622] grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
      {/* Editorial Copy */}
      <div className={`lg:col-span-7 space-y-5 ${photoOnLeft ? 'lg:order-2' : 'lg:order-1'}`}>
        <div className="flex items-center gap-3 font-mono text-xs text-[#5A5B56] dark:text-[#A6A69E]">
          <span className="text-[#D9381E] dark:text-[#EE4B2F] tabular-nums">{story.index}</span>
          <span aria-hidden="true">/</span>
          <span>{story.kicker}</span>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#121311] dark:text-[#F4F4F0] leading-[1.04]">
            {story.title}
          </h3>
          <p className="text-sm sm:text-base font-medium text-[#D9381E] dark:text-[#EE4B2F]">
            {story.subtitle}
          </p>
        </div>

        {story.teamLogoUrl && (
          <div className="inline-flex items-center gap-3 border border-[#E4E4DF] dark:border-[#262824] bg-[#FFFFFF] dark:bg-[#151715] pr-4 rounded-[2px]">
            <img
              src={story.teamLogoUrl}
              alt={`${story.teamName ?? 'Team'} crest`}
              referrerPolicy="no-referrer"
              className="h-12 w-20 object-cover bg-black"
            />
            <div className="leading-tight">
              <span className="block font-mono text-[10px] text-[#5A5B56] dark:text-[#A6A69E]">
                Played for
              </span>
              <span className="block text-sm font-semibold text-[#121311] dark:text-[#F4F4F0]">
                {story.teamName}
              </span>
            </div>
          </div>
        )}

        <p className="text-sm sm:text-base text-[#5A5B56] dark:text-[#A6A69E] leading-relaxed max-w-[60ch]">
          {story.description}
        </p>

        <ul className="space-y-1.5 text-xs sm:text-sm text-[#121311]/90 dark:text-[#F4F4F0]/90 list-disc pl-4 marker:text-[#D9381E] dark:marker:text-[#EE4B2F]">
          {story.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {/* Clean 3-column Hairline Metrics */}
        <div className="pt-4 border-t border-[#E4E4DF] dark:border-[#242622] grid grid-cols-3 gap-4 max-w-lg">
          {story.metrics.map((metric) => (
            <div key={metric.label} className="space-y-0.5">
              <div className="font-display text-xl sm:text-2xl font-bold text-[#121311] dark:text-[#F4F4F0] tabular-nums">
                {metric.value}
              </div>
              <div className="text-[11px] font-mono text-[#5A5B56] dark:text-[#A6A69E]">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gallery Portrait Frame */}
      <figure
        className={`lg:col-span-5 studio-surface p-3 transition-colors duration-200 ${
          photoOnLeft ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div className="aspect-[4/3] sm:aspect-[4/4] overflow-hidden bg-[#EAEAE5] dark:bg-[#1A1C19]">
          {!imgError && src ? (
            <img
              src={src}
              alt={story.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex items-end p-5 bg-[#151715]">
              <span className="font-display text-xl text-[#F4F4F0]">{story.title}</span>
            </div>
          )}
        </div>
        <figcaption className="pt-3 px-1 flex items-center justify-between text-[11px] font-mono text-[#5A5B56] dark:text-[#A6A69E] tabular-nums">
          <span>{story.index} / Off the Clock</span>
          <span>{KENNY_PROFILE.location}</span>
        </figcaption>
      </figure>
    </article>
  );
}

export function HobbiesPage({
  photos,
  onNavigateSection,
}: HobbiesPageProps) {
  return (
    <section
      id="hobbies"
      aria-labelledby="hobbies-heading"
      className="bg-[#F6F6F3] dark:bg-[#0D0E0D] border-b border-[#E4E4DF] dark:border-[#242622] transition-colors duration-200"
    >
      {/* Editorial Hobbies Header & Stories */}
      <div className="py-14 sm:py-20 border-b border-[#E4E4DF] dark:border-[#242622]">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs font-mono text-[#D9381E] dark:text-[#EE4B2F]">
                05 / Off the Clock
              </p>
              <h2
                id="hobbies-heading"
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#121311] dark:text-[#F4F4F0] leading-[1.0]"
                style={{ textWrap: 'balance' }}
              >
                Espresso, court vision &amp; acoustic rhythm.
              </h2>
            </div>

            <div className="lg:col-span-4">
              <p className="text-sm text-[#5A5B56] dark:text-[#A6A69E] leading-relaxed">
                Outside the code editor: dialing Rwandan espresso, running point for Dream Hoopers, and keeping acoustic time on drums.
              </p>
            </div>
          </div>

          {/* 3 Editorial Hobby Stories */}
          <div className="space-y-10">
            {HOBBY_STORIES.map((story, idx) => {
              const resolvedSrc = story.imageKey
                ? photos[story.imageKey]
                : story.staticImageUrl ?? '';
              return (
                <HobbyStoryBand
                  key={story.id}
                  story={story}
                  index={idx}
                  src={resolvedSrc}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Hobby Voices / Bar, Court & Stage Notes */}
      <div className="py-14 sm:py-18 bg-[#FFFFFF] dark:bg-[#111210] transition-colors duration-200">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-mono text-[#D9381E] dark:text-[#EE4B2F]">
                Bar, Court &amp; Stage Notes
              </p>
              <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#121311] dark:text-[#F4F4F0] leading-[1.04]">
                From teammates, coaches &amp; hospitality leads.
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateSection('projects')}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-[#121311] dark:text-[#F4F4F0] bg-[#F6F6F3] dark:bg-[#151715] border border-[#E4E4DF] dark:border-[#262824] hover:border-[#121311] dark:hover:border-[#F4F4F0] rounded-[2px] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Engineering Work</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection('contact')}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-semibold text-white bg-[#D9381E] hover:bg-[#B82D17] dark:bg-[#EE4B2F] rounded-[2px] transition-colors cursor-pointer"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#E4E4DF] dark:border-[#262824] divide-y md:divide-y-0 md:divide-x divide-[#E4E4DF] dark:divide-[#262824] bg-[#F6F6F3] dark:bg-[#151715]">
            {HOBBY_NOTES.map((item) => (
              <figure
                key={item.id}
                className="p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#5A5B56] dark:text-[#A6A69E]">
                    <span>{item.discipline}</span>
                    <span className="text-[#D9381E] dark:text-[#EE4B2F]">{item.outcome}</span>
                  </div>
                  <blockquote className="text-sm text-[#121311] dark:text-[#F4F4F0] leading-relaxed">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="pt-4 border-t border-[#E4E4DF] dark:border-[#262824]">
                  <div className="font-display text-base font-bold text-[#121311] dark:text-[#F4F4F0]">
                    {item.author}
                  </div>
                  <div className="text-xs text-[#5A5B56] dark:text-[#A6A69E] mt-0.5">
                    {item.role} · {item.organization}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
