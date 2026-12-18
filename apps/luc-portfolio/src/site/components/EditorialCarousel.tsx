import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface EditorialCarouselProps {
  items: ReactNode[];
  label: string;
  tone?: 'light' | 'dark';
  resetKey?: string;
}

export function EditorialCarousel({
  items,
  label,
  tone = 'light',
  resetKey,
}: EditorialCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const count = items.length;

  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [resetKey, count]);

  const scrollToIndex = useCallback(
    (index: number) => {
      if (count <= 0) return;
      const wrapped = ((index % count) + count) % count;
      setActiveIndex(wrapped);
      const track = trackRef.current;
      if (track) {
        track.scrollTo({
          left: wrapped * track.clientWidth,
          behavior: 'smooth',
        });
      }
    },
    [count]
  );

  const handleTrackScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;
    const nextIndex = Math.round(track.scrollLeft / track.clientWidth);
    if (nextIndex >= 0 && nextIndex < count && nextIndex !== activeIndex) {
      setActiveIndex(nextIndex);
    }
  }, [activeIndex, count]);

  const isDarkSurface = tone === 'dark';

  const buttonClasses = isDarkSurface
    ? 'bg-[#121311] text-[#F4F4F0] border-[#2C2F2A] hover:border-[#EE4B2F] hover:text-[#EE4B2F]'
    : 'bg-[#FFFFFF] dark:bg-[#151715] text-[#121311] dark:text-[#F4F4F0] border-[#E4E4DF] dark:border-[#262824] hover:border-[#D9381E] dark:hover:border-[#EE4B2F] hover:text-[#D9381E] dark:hover:text-[#EE4B2F]';

  const containerClasses = isDarkSurface
    ? 'border border-[#2C2F2A] bg-[#181A17]'
    : 'border border-[#E4E4DF] dark:border-[#262824] bg-[#F6F6F3] dark:bg-[#151715]';

  return (
    <div className="space-y-4" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="relative">
        <div className={`${containerClasses} overflow-hidden`}>
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
          >
            {items.map((slide, idx) => (
              <div key={idx} className="w-full min-w-full shrink-0 snap-center">
                {slide}
              </div>
            ))}
          </div>
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              aria-label={`Previous ${label}`}
              className={`absolute left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border transition-colors cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE4B2F] ${buttonClasses}`}
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              aria-label={`Next ${label}`}
              className={`absolute right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full border transition-colors cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE4B2F] ${buttonClasses}`}
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="flex items-center justify-between gap-4 px-1">
          <div className="flex items-center gap-2">
            {items.map((_, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`Go to ${label} ${idx + 1} of ${count}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-1.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE4B2F] ${
                    isActive
                      ? `w-8 ${isDarkSurface ? 'bg-[#EE4B2F]' : 'bg-[#D9381E] dark:bg-[#EE4B2F]'}`
                      : `w-3 ${
                          isDarkSurface
                            ? 'bg-[#2C2F2A] hover:bg-[#5A5B56]'
                            : 'bg-[#E4E4DF] dark:bg-[#262824] hover:bg-[#5A5B56]'
                        }`
                  }`}
                />
              );
            })}
          </div>

          <span
            className={`font-mono text-xs tabular-nums ${
              isDarkSurface ? 'text-[#A6A69E]' : 'text-[#5A5B56] dark:text-[#A6A69E]'
            }`}
          >
            {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
        </div>
      )}
    </div>
  );
}
