interface BrandLogoProps {
  size?: 'sm' | 'md';
  inverted?: boolean;
}

/**
 * Minimal architectural monogram logo mark for IRIHO Kennedy Kenny (IK).
 */
export function BrandLogo({ size = 'sm', inverted = false }: BrandLogoProps) {
  const dimensions = size === 'md' ? 'w-10 h-10' : 'w-8 h-8';
  const borderClass = inverted
    ? 'border-[#C5A46D]/60 bg-[#181A15] text-[#FAF8F3]'
    : 'border-[#252821]/25 dark:border-[#C5A46D]/45 bg-[#FAF8F3] dark:bg-[#23261F] text-[#252821] dark:text-[#FAF8F3]';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center ${dimensions} border ${borderClass} rounded-[2px] shrink-0 transition-colors duration-200`}
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
      >
        {/* Subtle champagne-gold corner accent */}
        <path d="M4 9V4H9" stroke="#C5A46D" strokeWidth="1.75" strokeLinecap="square" />
        <path d="M23 28H28V23" stroke="#C5A46D" strokeWidth="1.75" strokeLinecap="square" />
        {/* Architectural I pillar */}
        <path d="M10.5 9V23" stroke="currentColor" strokeWidth="2.1" strokeLinecap="square" />
        {/* Stylized K spine & diagonal arms in Terracotta */}
        <path d="M15.5 9V23" stroke="currentColor" strokeWidth="2.1" strokeLinecap="square" />
        <path d="M22.5 9.5L16.2 16L22.5 22.5" stroke="#A65B43" strokeWidth="2.1" strokeLinecap="square" />
      </svg>
    </span>
  );
}
