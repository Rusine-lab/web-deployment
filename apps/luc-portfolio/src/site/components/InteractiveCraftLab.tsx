import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Figma, Layers } from 'lucide-react';
import { KENNY_PROFILE } from '../data/portfolioData';

type StudioTab = 'figma' | 'design';

const STUDIO_TABS: Array<{
  id: StudioTab;
  label: string;
}> = [
  { id: 'figma', label: 'Figma Grid' },
  { id: 'design', label: 'Poster Colors' },
];

export function InteractiveCraftLab() {
  const [activeTab, setActiveTab] = useState<StudioTab>('figma');
  const [cardGap, setCardGap] = useState<number>(12);
  const [cardRadius, setCardRadius] = useState<number>(4);
  const [columns, setColumns] = useState<2 | 3>(3);
  const [posterTheme, setPosterTheme] = useState<'terracotta' | 'ivory' | 'forest'>('terracotta');

  const posterColors = {
    terracotta: {
      bg: 'bg-[#A65B43]',
      text: 'text-[#FAF8F3]',
      badge: 'border-[#FAF8F3]/30 text-[#F3EBDD]',
    },
    ivory: {
      bg: 'bg-[#F3EBDD]',
      text: 'text-[#252821]',
      badge: 'border-[#252821]/25 text-[#A65B43]',
    },
    forest: {
      bg: 'bg-[#1D201A]',
      text: 'text-[#FAF8F3]',
      badge: 'border-[#C5A46D]/40 text-[#C5A46D]',
    },
  }[posterTheme];

  return (
    <div className="editorial-card-dark p-6 sm:p-8 space-y-8">
      {/* Header & Tab Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
            <p className="text-xs font-mono text-[#C5A46D]">Hands-On Studio</p>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#FAF8F3] leading-[1.02]">
            Try the design tools yourself.
          </h3>
          <p className="text-xs sm:text-sm text-[#DED6C8]">
            Adjust a live Figma spacing grid or test editorial print poster palettes directly in the
            browser.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Interactive design demonstrations"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#252821] dark:bg-[#121410] border border-[#DED6C8]/20 rounded-sm self-start lg:self-auto"
        >
          {STUDIO_TABS.map((tab) => {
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

      {/* Interactive Stage */}
      <AnimatePresence mode="wait">
        {activeTab === 'figma' && (
          <motion.div
            key="figma-lab"
            initial={{ opacity: 0, y: 10, rotateX: -10, transformPerspective: 1000, filter: 'blur(3px)' }}
            animate={{ opacity: 1, y: 0, rotateX: 0, transformPerspective: 1000, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, rotateX: 10, transformPerspective: 1000, filter: 'blur(2px)' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center origin-top"
          >
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#C5A46D]">
                <Figma className="w-4 h-4" />
                <span>Auto-Layout &amp; Spacing Controls</span>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono text-[#FAF8F3]">
                  <span>Grid Gap</span>
                  <span className="text-[#C5A46D]">{cardGap}px</span>
                </div>
                <input
                  type="range"
                  min={6}
                  max={28}
                  value={cardGap}
                  onChange={(e) => setCardGap(Number(e.target.value))}
                  aria-label="Grid gap in pixels"
                  className="w-full accent-[#A65B43] cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono text-[#FAF8F3]">
                  <span>Corner Radius</span>
                  <span className="text-[#C5A46D]">{cardRadius}px</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={20}
                  value={cardRadius}
                  onChange={(e) => setCardRadius(Number(e.target.value))}
                  aria-label="Corner radius in pixels"
                  className="w-full accent-[#C5A46D] cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="text-xs font-mono text-[#DED6C8]">Columns</span>
                <div className="inline-flex gap-2">
                  {([2, 3] as const).map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => setColumns(col)}
                      className={`px-3.5 py-1.5 min-h-[36px] text-xs font-mono rounded-[2px] border cursor-pointer transition-colors ${
                        columns === col
                          ? 'bg-[#A65B43] text-[#FAF8F3] border-[#A65B43] font-semibold'
                          : 'bg-[#252821] dark:bg-[#121410] text-[#DED6C8] border-[#DED6C8]/25 hover:text-[#FAF8F3]'
                      }`}
                    >
                      {col} Cols
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 border border-[#DED6C8]/20 bg-[#252821] dark:bg-[#121410] p-5 sm:p-6">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#DED6C8] pb-4">
                <span>Frame / Swiss_Grid</span>
                <span className="text-[#C5A46D]">
                  gap: {cardGap}px · radius: {cardRadius}px
                </span>
              </div>
              <div
                className={`grid ${columns === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}
                style={{ gap: `${cardGap}px` }}
              >
                {['Tokens', 'Header', 'Cards', 'Type', 'Grid', 'Forms'].map((item, i) => (
                  <motion.div
                    key={item}
                    layout
                    style={{ borderRadius: `${cardRadius}px` }}
                    className="p-3 sm:p-4 border border-[#DED6C8]/20 bg-[#2C3028] dark:bg-[#1A1C17] space-y-1.5"
                  >
                    <div className="font-mono text-[10px] text-[#C5A46D]">0{i + 1}</div>
                    <div className="text-xs font-semibold text-[#FAF8F3] truncate">{item}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'design' && (
          <motion.div
            key="design-lab"
            initial={{ opacity: 0, y: 10, rotateX: -10, transformPerspective: 1000, filter: 'blur(3px)' }}
            animate={{ opacity: 1, y: 0, rotateX: 0, transformPerspective: 1000, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, rotateX: 10, transformPerspective: 1000, filter: 'blur(2px)' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center origin-top"
          >
            <div className="lg:col-span-6" style={{ perspective: '1000px' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={posterTheme}
                  initial={{ opacity: 0.2, rotateY: -22, scale: 0.97 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0.2, rotateY: 22, scale: 0.97 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className={`p-6 sm:p-8 ${posterColors.bg} ${posterColors.text} border border-[#DED6C8]/25 transition-colors duration-200`}
                >
                  <div className="flex items-center justify-between text-xs font-mono pb-8">
                    <span>KIGALI EDITORIAL SERIES</span>
                    <span>EDITION 04</span>
                  </div>
                  <div className="font-display text-5xl sm:text-6xl font-bold tracking-tight leading-[0.94]">
                    Grid &amp; <span className="italic font-semibold">Form</span>
                  </div>
                  <div
                    className={`mt-6 pt-4 border-t ${posterColors.badge} flex items-center justify-between text-xs font-mono`}
                  >
                    <span>{KENNY_PROFILE.fullName}</span>
                    <span>2026</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#C5A46D]">
                <Layers className="w-4 h-4" />
                <span>Print Monograph Palette Switcher</span>
              </div>
              <p className="text-sm text-[#DED6C8] leading-relaxed">
                Checking editorial ink contrast across warm paper stock, terracotta press runs, and
                deep forest charcoal covers.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {(
                  [
                    { id: 'terracotta', label: 'Burnt Terracotta' },
                    { id: 'ivory', label: 'Warm Ivory Stock' },
                    { id: 'forest', label: 'Forest Charcoal' },
                  ] as const
                ).map((theme) => (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setPosterTheme(theme.id)}
                    className={`px-4 py-2 min-h-[40px] text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                      posterTheme === theme.id
                        ? 'bg-[#A65B43] text-[#FAF8F3] border-[#A65B43]'
                        : 'bg-[#252821] dark:bg-[#121410] text-[#DED6C8] border-[#DED6C8]/25 hover:text-[#FAF8F3]'
                    }`}
                  >
                    {theme.label}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
