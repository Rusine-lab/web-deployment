import { ReactNode, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

interface ScrollFlipCardProps {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right';
  flipDegrees?: number;
  distance?: number;
}

/**
 * Continuous scroll-driven 3D perspective card reveal.
 * Reacts directly to scroll position (down & up) so 3D tilts and flips
 * remain visible while actively scrolling through each section.
 */
export function ScrollFlipCard({
  children,
  className = '',
  direction = 'up',
  flipDegrees = 22,
  distance = 36,
}: ScrollFlipCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 96%', 'start 52%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.45,
  });

  const rotateX = useTransform(
    smoothProgress,
    [0, 1],
    direction === 'up' ? [flipDegrees, 0] : [8, 0]
  );
  const rotateY = useTransform(
    smoothProgress,
    [0, 1],
    direction === 'left' ? [-flipDegrees, 0] : direction === 'right' ? [flipDegrees, 0] : [0, 0]
  );
  const y = useTransform(smoothProgress, [0, 1], [distance, 0]);
  const x = useTransform(
    smoothProgress,
    [0, 1],
    direction === 'left' ? [-26, 0] : direction === 'right' ? [26, 0] : [0, 0]
  );
  const scale = useTransform(smoothProgress, [0, 1], [0.94, 1]);
  const opacity = useTransform(smoothProgress, [0, 0.35, 1], [0.18, 0.72, 1]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} style={{ perspective: '1100px' }} className={className}>
      <motion.div
        style={{
          rotateX,
          rotateY,
          y,
          x,
          scale,
          opacity,
          transformStyle: 'preserve-3d',
        }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollTiltFrameProps {
  children: ReactNode;
  className?: string;
  side?: 'left' | 'right';
}

/**
 * Scroll-coupled 3D perspective rotation for editorial photo frames.
 * As the user scrolls past the frame, it gently rotates in 3D space and glides vertically.
 */
export function ScrollTiltFrame({
  children,
  className = '',
  side = 'right',
}: ScrollTiltFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.4,
  });

  const rotateY = useTransform(
    smoothProgress,
    [0, 0.45, 1],
    side === 'left' ? [-22, 0, 12] : [22, 0, -12]
  );
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [14, 0, -10]);
  const y = useTransform(smoothProgress, [0, 0.5, 1], [28, 0, -24]);
  const scale = useTransform(smoothProgress, [0, 0.42, 1], [0.92, 1, 0.96]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} style={{ perspective: '1000px' }} className={className}>
      <motion.div
        style={{
          rotateY,
          rotateX,
          y,
          scale,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
