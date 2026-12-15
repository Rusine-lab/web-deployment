interface BrandLogoProps {
  size?: 'sm' | 'md';
  inverted?: boolean;
}

/** Logo mark for IRIHO Kennedy Kenny. */
export function BrandLogo({ size = 'sm', inverted = false }: BrandLogoProps) {
  const dimensions = size === 'md' ? 'w-10 h-10' : 'w-8 h-8';
  const borderClass = inverted
    ? 'border-[#C5A46D]/60'
    : 'border-[#252821]/25 dark:border-[#C5A46D]/45';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex overflow-hidden ${dimensions} border ${borderClass} bg-black rounded-[2px] shrink-0 transition-colors duration-200`}
    >
      <img src="/logo.png" alt="" className="w-full h-full object-cover" />
    </span>
  );
}
