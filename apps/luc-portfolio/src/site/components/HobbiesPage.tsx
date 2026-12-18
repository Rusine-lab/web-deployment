import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Camera,
  Coffee,
  Disc3,
  Pause,
  Play,
  Volume2,
} from 'lucide-react';
import {
  CustomPhotos,
  HOBBY_NOTES,
  HOBBY_STORIES,
  HobbyStoryItem,
  KENNY_PROFILE,
  SectionId,
} from '../data/portfolioData';
import { ScrollFlipCard, ScrollTiltFrame } from './ScrollPrimitives';

interface HobbiesPageProps {
  photos: CustomPhotos;
  onNavigateSection: (section: SectionId) => void;
  onOpenPhotoUpload: () => void;
}

type HobbyLabTab = 'barista' | 'drums';

const DRINK_RECIPES = [
  {
    id: 'espresso',
    name: 'Kigali Double Espresso',
    spec: '18g in -> 36g out · 28s · 93°C',
    notes: 'Rwandan Bourbon roast, caramel sweetness, silky crema finish',
    layers: [
      { label: 'Golden Crema', ratio: 22, color: '#C5A46D', text: '#252821' },
      { label: 'Espresso Body', ratio: 54, color: '#A65B43', text: '#FAF8F3' },
      { label: 'Heart & Sweet Base', ratio: 24, color: '#3F2D22', text: '#FAF8F3' },
    ],
  },
  {
    id: 'cortado',
    name: 'Velvet Cortado',
    spec: '36g double shot · 60ml steamed micro-foam',
    notes: 'Balanced 1:1 warm milk integration, clean roasted cacao edge',
    layers: [
      { label: 'Silky Micro-Foam', ratio: 46, color: '#FAF8F3', text: '#252821' },
      { label: 'Single-Origin Shot', ratio: 54, color: '#A65B43', text: '#FAF8F3' },
    ],
  },
  {
    id: 'botanical',
    name: 'Botanical Citrus Fizz',
    spec: '60ml hibiscus tea · 25ml lime · tonic · ginger',
    notes: 'Zero-proof botanical cooler mixed for evening gallery pop-ups',
    layers: [
      { label: 'Sparkling Tonic & Mint', ratio: 38, color: '#EAE2D2', text: '#252821' },
      { label: 'Fresh Lime & Ginger', ratio: 26, color: '#C5A46D', text: '#252821' },
      { label: 'Spiced Hibiscus', ratio: 36, color: '#A65B43', text: '#FAF8F3' },
    ],
  },
] as const;

const DRUM_PATTERNS: Record<'kick' | 'snare' | 'hat', number[]> = {
  kick: [1, 0, 0, 0, 1, 0, 1, 0],
  snare: [0, 0, 1, 0, 0, 0, 1, 0],
  hat: [1, 1, 1, 1, 1, 1, 1, 1],
};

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
    <article
      className={`pt-12 border-t border-[#DED6C8] dark:border-[#363B30] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center`}
    >
      {/* Editorial Copy */}
      <ScrollFlipCard
        direction={photoOnLeft ? 'right' : 'left'}
        flipDegrees={18}
        distance={30}
        className={`lg:col-span-7 ${photoOnLeft ? 'lg:order-2' : 'lg:order-1'}`}
      >
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#C5A46D]">{story.index}</span>
            <span className="w-6 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
            <span className="font-mono text-xs text-[#A65B43] dark:text-[#D47E63]">
              {story.kicker}
            </span>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#252821] dark:text-[#FAF8F3] leading-[1.0]">
              {story.title}
            </h2>
            <p className="text-sm sm:text-base font-medium text-[#A65B43] dark:text-[#D47E63]">
              {story.subtitle}
            </p>
          </div>

          {story.teamLogoUrl && (
            <div className="inline-flex items-center gap-3 border border-[#DED6C8] dark:border-[#363B30] bg-[#FAF8F3] dark:bg-[#2C3028] pr-4 rounded-[2px]">
              <img
                src={story.teamLogoUrl}
                alt={`${story.teamName ?? 'Team'} logo`}
                className="h-14 w-24 object-cover bg-black"
              />
              <div className="leading-tight">
                <span className="block font-mono text-[10px] uppercase tracking-widest text-[#C5A46D]">Played for</span>
                <span className="block text-sm font-semibold text-[#252821] dark:text-[#FAF8F3]">{story.teamName}</span>
              </div>
            </div>
          )}

          <p className="text-sm sm:text-base text-[#4A4E43] dark:text-[#CFC7B8] leading-relaxed max-w-[60ch]">
            {story.description}
          </p>

          <ul className="space-y-2 text-xs sm:text-sm text-[#252821]/90 dark:text-[#F3EBDD]/90 list-disc pl-4 marker:text-[#C5A46D]">
            {story.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          {/* Clean 3-column Hairline Metrics */}
          <div className="pt-4 border-t border-[#DED6C8] dark:border-[#363B30] grid grid-cols-3 gap-4 max-w-lg">
            {story.metrics.map((metric) => (
              <div key={metric.label} className="space-y-0.5">
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#252821] dark:text-[#FAF8F3] tabular-nums">
                  {metric.value}
                </div>
                <div className="text-[11px] font-mono text-[#5B5F52] dark:text-[#A8A295]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollFlipCard>

      {/* Scroll-Coupled 3D Rotating Portrait Frame */}
      <ScrollTiltFrame
        side={photoOnLeft ? 'left' : 'right'}
        className={`lg:col-span-5 ${photoOnLeft ? 'lg:order-1' : 'lg:order-2'}`}
      >
        <figure className="bg-[#FAF8F3] dark:bg-[#2C3028] border border-[#DED6C8] dark:border-[#DED6C8]/20 p-3 shadow-[0_22px_44px_-24px_rgba(37,40,33,0.3)] dark:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.55)] transition-colors duration-200">
          <div className="aspect-[4/3] sm:aspect-[4/4] overflow-hidden bg-[#DED6C8]/40 dark:bg-[#1E211B]">
            {!imgError && src ? (
              <img
                src={src}
                alt={story.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.04]"
              />
            ) : (
              <div className="w-full h-full flex items-end p-5 bg-[#252821] dark:bg-[#1E211B]">
                <span className="font-display text-xl text-[#FAF8F3]">{story.title}</span>
              </div>
            )}
          </div>
          <figcaption className="pt-3 px-1 flex items-center justify-between text-xs font-mono text-[#5B5F52] dark:text-[#CFC7B8]">
            <span>{story.index} · Off the Clock</span>
            <span className="text-[#A65B43] dark:text-[#D47E63]">{KENNY_PROFILE.location}</span>
          </figcaption>
        </figure>
      </ScrollTiltFrame>
    </article>
  );
}

export function HobbiesPage({
  photos,
  onNavigateSection,
  onOpenPhotoUpload,
}: HobbiesPageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<HobbyLabTab>('barista');
  const [drinkIndex, setDrinkIndex] = useState<number>(0);

  // Web Audio drum synthesizer state
  const [isPlaying, setIsPlaying] = useState(false);
  const [bpm, setBpm] = useState(96);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [lastHit, setLastHit] = useState<string>('Ready');
  const audioCtxRef = useRef<AudioContext | null>(null);

  const getAudioCtx = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current) {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        audioCtxRef.current = new AudioContextClass();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  }, []);

  const triggerDrumHit = useCallback(
    (piece: 'kick' | 'snare' | 'hat') => {
      const ctx = getAudioCtx();
      if (!ctx) return;

      const now = ctx.currentTime;
      setLastHit(
        piece === 'kick' ? 'Kick Drum' : piece === 'snare' ? 'Maple Snare' : 'Brass Hi-Hat'
      );

      if (piece === 'kick') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(145, now);
        osc.frequency.exponentialRampToValueAtTime(42, now + 0.16);
        gain.gain.setValueAtTime(0.8, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.24);
      } else if (piece === 'snare') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.08);
        gain.gain.setValueAtTime(0.45, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
      } else {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(760, now);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.07);
      }
    },
    [getAudioCtx]
  );

  useEffect(() => {
    if (!isPlaying) return;
    const stepMs = (60 / bpm / 2) * 1000;
    const interval = window.setInterval(() => {
      setCurrentStep((prev) => {
        const next = (prev + 1) % 8;
        if (DRUM_PATTERNS.kick[next]) triggerDrumHit('kick');
        if (DRUM_PATTERNS.snare[next]) triggerDrumHit('snare');
        if (DRUM_PATTERNS.hat[next]) triggerDrumHit('hat');
        return next;
      });
    }, stepMs);
    return () => window.clearInterval(interval);
  }, [isPlaying, bpm, triggerDrumHit]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        void audioCtxRef.current.close();
      }
    };
  }, []);

  const currentDrink = DRINK_RECIPES[drinkIndex];

  return (
    <section
      id="hobbies"
      aria-labelledby="hobbies-heading"
      className="bg-[#F3EBDD] dark:bg-[#252821] border-b border-[#DED6C8] dark:border-[#DED6C8]/15 transition-colors duration-200"
    >
      {/* Editorial Hobbies Header & Stories */}
      <div className="py-20 sm:py-28 border-b border-[#DED6C8] dark:border-[#DED6C8]/15">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-14">
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-mono text-[#A65B43] dark:text-[#D47E63]">
                  Off the Clock · Side Hobbies
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenPhotoUpload}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-semibold text-[#252821] dark:text-[#FAF8F3] bg-[#FAF8F3] dark:bg-[#2C3028] border border-[#DED6C8] dark:border-[#DED6C8]/20 hover:border-[#A65B43] dark:hover:border-[#D47E63] hover:text-[#A65B43] dark:hover:text-[#D47E63] rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A65B43]"
              >
                <Camera className="w-3.5 h-3.5 text-[#A65B43] dark:text-[#D47E63]" aria-hidden="true" />
                <span>Update Basketball &amp; Drums Photos</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-8 space-y-4">
                <h2
                  id="hobbies-heading"
                  className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#252821] dark:text-[#FAF8F3] leading-[0.96]"
                  style={{ textWrap: 'balance' }}
                >
                  Espresso, court vision <span className="italic font-semibold">&amp; acoustic rhythm.</span>
                </h2>
              </div>

              <div className="lg:col-span-4">
                <p className="text-sm sm:text-base text-[#4A4E43] dark:text-[#CFC7B8] leading-relaxed">
                  Everything outside client engineering and Figma work—pulling espresso shots and
                  craft mocktails, running point guard in Kigali, and keeping pocket time on acoustic
                  drums.
                </p>
              </div>
            </div>
          </div>

          {/* 3 Editorial Hobby Stories with Scroll 3D Transitions */}
          <div className="space-y-14">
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

      {/* Dark Interactive Hobbies Studio (Barista Ratios + Live Web Audio Drum Groove) */}
      <div className="py-20 sm:py-24 bg-[#252821] text-[#FAF8F3] border-b border-[#DED6C8]/15">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10">
          <ScrollFlipCard direction="up" flipDegrees={14} distance={36}>
            <div className="editorial-card-dark p-6 sm:p-8 space-y-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
                    <p className="text-xs font-mono text-[#C5A46D]">Interactive Hobby Studio</p>
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF8F3] leading-[1.02]">
                    Explore the bar pours &amp; drum groove.
                  </h2>
                  <p className="text-xs sm:text-sm text-[#DED6C8]">
                    Inspect layered coffee and zero-proof drink builds, or tap live acoustic drum
                    pads and step through an 8-beat pocket groove.
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Interactive hobby labs"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#252821] dark:bg-[#181A15] border border-[#DED6C8]/20 rounded-sm self-start lg:self-auto"
                >
                  {(
                    [
                      { id: 'barista', label: 'Espresso & Drinks' },
                      { id: 'drums', label: 'Drum Groove Studio' },
                    ] as const
                  ).map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 min-h-[38px] text-xs font-semibold rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-[#A65B43] text-[#FAF8F3]'
                            : 'text-[#DED6C8] hover:text-[#FAF8F3]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {activeTab === 'barista' && (
                  <motion.div
                    key="barista-lab"
                    initial={{
                      opacity: 0,
                      y: 10,
                      rotateX: -10,
                      transformPerspective: 1000,
                      filter: 'blur(3px)',
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      rotateX: 0,
                      transformPerspective: 1000,
                      filter: 'blur(0px)',
                    }}
                    exit={{
                      opacity: 0,
                      y: -10,
                      rotateX: 10,
                      transformPerspective: 1000,
                      filter: 'blur(2px)',
                    }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center origin-top"
                  >
                    <div className="lg:col-span-5 space-y-5">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#C5A46D]">
                        <Coffee className="w-4 h-4" />
                        <span>Select a Craft Pour</span>
                      </div>

                      <div className="space-y-2.5">
                        {DRINK_RECIPES.map((recipe, idx) => (
                          <button
                            key={recipe.id}
                            type="button"
                            onClick={() => setDrinkIndex(idx)}
                            className={`w-full text-left p-4 rounded-sm border transition-colors cursor-pointer ${
                              drinkIndex === idx
                                ? 'bg-[#A65B43]/15 border-[#A65B43] text-[#FAF8F3]'
                                : 'bg-[#252821] dark:bg-[#181A15] border-[#DED6C8]/20 text-[#DED6C8] hover:border-[#DED6C8]/40'
                            }`}
                          >
                            <div className="text-sm font-bold text-[#FAF8F3]">{recipe.name}</div>
                            <div className="text-[11px] font-mono text-[#C5A46D] mt-0.5">
                              {recipe.spec}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-7 border border-[#DED6C8]/20 bg-[#252821] dark:bg-[#181A15] p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                      <div className="sm:col-span-5 flex justify-center">
                        <div className="w-40 h-56 border-x-2 border-b-2 border-[#DED6C8]/40 rounded-b-lg p-2 flex flex-col justify-end gap-1 bg-[#181B16]">
                          {currentDrink.layers.map((layer) => (
                            <motion.div
                              key={`${currentDrink.id}-${layer.label}`}
                              initial={{ scaleY: 0 }}
                              animate={{ scaleY: 1 }}
                              transition={{ duration: 0.35 }}
                              style={{
                                height: `${layer.ratio}%`,
                                backgroundColor: layer.color,
                                color: layer.text,
                                transformOrigin: 'bottom',
                              }}
                              className="w-full rounded-[2px] px-2 flex items-center justify-center text-center text-[11px] font-bold"
                            >
                              {layer.label}
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      <div className="sm:col-span-7 space-y-3">
                        <div className="font-mono text-xs text-[#C5A46D]">Drink Specification</div>
                        <h3 className="font-display text-3xl font-bold text-[#FAF8F3]">
                          {currentDrink.name}
                        </h3>
                        <p className="text-xs font-mono text-[#D47E63]">{currentDrink.spec}</p>
                        <p className="text-sm text-[#DED6C8] leading-relaxed">{currentDrink.notes}</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'drums' && (
                  <motion.div
                    key="drums-lab"
                    initial={{
                      opacity: 0,
                      y: 10,
                      rotateX: -10,
                      transformPerspective: 1000,
                      filter: 'blur(3px)',
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      rotateX: 0,
                      transformPerspective: 1000,
                      filter: 'blur(0px)',
                    }}
                    exit={{
                      opacity: 0,
                      y: -10,
                      rotateX: 10,
                      transformPerspective: 1000,
                      filter: 'blur(2px)',
                    }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center origin-top"
                  >
                    <div className="lg:col-span-5 space-y-5">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#C5A46D]">
                        <Disc3 className="w-4 h-4" />
                        <span>8-Step Pocket Drum Loop</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#DED6C8] leading-relaxed">
                        Click the drum pads directly or hit play to hear a crisp synthesized acoustic
                        pocket groove.
                      </p>

                      <div className="flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setIsPlaying((prev) => !prev)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] bg-[#A65B43] hover:bg-[#8E4B35] text-[#FAF8F3] text-xs font-semibold rounded-sm transition-colors cursor-pointer"
                        >
                          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                          <span>{isPlaying ? 'Pause Groove' : 'Play Pocket Loop'}</span>
                        </button>

                        <div className="text-xs font-mono text-[#DED6C8]">
                          Last hit: <span className="text-[#C5A46D]">{lastHit}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-mono text-[#FAF8F3]">
                          <span>Tempo</span>
                          <span className="text-[#C5A46D]">{bpm} BPM</span>
                        </div>
                        <input
                          type="range"
                          min={72}
                          max={128}
                          value={bpm}
                          onChange={(e) => setBpm(Number(e.target.value))}
                          aria-label="Tempo in BPM"
                          className="w-full accent-[#A65B43] cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-7 border border-[#DED6C8]/20 bg-[#252821] dark:bg-[#181A15] p-5 sm:p-6 space-y-5">
                      <div className="grid grid-cols-3 gap-3">
                        {(
                          [
                            { id: 'kick', label: 'Kick', sub: 'Low Pulse' },
                            { id: 'snare', label: 'Snare', sub: 'Pocket Crack' },
                            { id: 'hat', label: 'Hi-Hat', sub: 'Brass Shimmer' },
                          ] as const
                        ).map((pad) => (
                          <motion.button
                            key={pad.id}
                            type="button"
                            whileTap={{ scale: 0.96, rotateX: 8 }}
                            onClick={() => triggerDrumHit(pad.id)}
                            className="p-4 text-left bg-[#2C3028] dark:bg-[#20231C] border border-[#DED6C8]/20 hover:border-[#A65B43] rounded-sm transition-colors cursor-pointer"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-[#FAF8F3]">{pad.label}</span>
                              <Volume2 className="w-3.5 h-3.5 text-[#C5A46D]" />
                            </div>
                            <div className="text-[11px] font-mono text-[#DED6C8] mt-1">{pad.sub}</div>
                          </motion.button>
                        ))}
                      </div>

                      <div className="space-y-2">
                        <div className="text-[11px] font-mono text-[#DED6C8]">
                          8-Step Bar Sequencer
                        </div>
                        <div className="grid grid-cols-8 gap-1.5">
                          {Array.from({ length: 8 }).map((_, stepIdx) => {
                            const active = isPlaying && currentStep === stepIdx;
                            return (
                              <div
                                key={stepIdx}
                                className={`h-8 rounded-[2px] border flex items-center justify-center text-[11px] font-mono transition-colors ${
                                  active
                                    ? 'bg-[#A65B43] border-[#FAF8F3]/60 text-[#FAF8F3] font-bold'
                                    : 'bg-[#2C3028] dark:bg-[#20231C] border-[#DED6C8]/20 text-[#DED6C8]/75'
                                }`}
                              >
                                {stepIdx + 1}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollFlipCard>
        </div>
      </div>

      {/* Hobby Voices / Bar, Court & Stage Notes */}
      <div className="py-20 sm:py-24 bg-[#FAF8F3] dark:bg-[#252821] transition-colors duration-200">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="w-6 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
                <p className="text-xs sm:text-sm font-mono text-[#A65B43] dark:text-[#D47E63]">
                  Bar, Court &amp; Stage Notes
                </p>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#252821] dark:text-[#FAF8F3] leading-[1.0]">
                From teammates, coaches &amp; hospitality leads.
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateSection('projects')}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#252821] dark:text-[#FAF8F3] bg-[#F3EBDD] dark:bg-[#2C3028] border border-[#DED6C8] dark:border-[#DED6C8]/20 hover:border-[#A65B43] rounded-sm transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>View Engineering Projects</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigateSection('contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#FAF8F3] bg-[#A65B43] hover:bg-[#8E4B35] rounded-sm transition-colors cursor-pointer"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOBBY_NOTES.map((item, idx) => (
              <ScrollFlipCard
                key={item.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                flipDegrees={18}
                distance={30}
              >
                <motion.figure
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-[#F3EBDD] dark:bg-[#2C3028] border border-[#DED6C8] dark:border-[#DED6C8]/20 hover:border-[#A65B43]/50 dark:hover:border-[#D47E63]/50 rounded-sm p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-200"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#5B5F52] dark:text-[#CFC7B8]">
                      <span>{item.discipline}</span>
                      <span className="text-[#A65B43] dark:text-[#D47E63]">{item.outcome}</span>
                    </div>
                    <blockquote className="text-sm text-[#252821] dark:text-[#F3EBDD] leading-relaxed">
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
