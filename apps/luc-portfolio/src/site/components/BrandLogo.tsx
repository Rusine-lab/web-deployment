interface BrandLogoProps {
  size?: 'sm' | 'md';
  inverted?: boolean;
}

/** Monogram mark for IRIHO Kennedy Kenny. */
export function BrandLogo({ size = 'sm', inverted = false }: BrandLogoProps) {
  const dimensions = size === 'md' ? 'w-9 h-9' : 'w-7 h-7';
  const borderClass = inverted
    ? 'border-[#F4F4F0]/25'
    : 'border-[#121311]/15 dark:border-[#F4F4F0]/20';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex overflow-hidden ${dimensions} border ${borderClass} bg-[#121311] rounded-full shrink-0 transition-colors duration-200`}
    >
      <img src="/logo.png" alt="" className="w-full h-full object-cover" />
    </span>
  );
}
