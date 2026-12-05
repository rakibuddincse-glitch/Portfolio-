import type { Variants } from 'framer-motion';

/** Parent container: staggers its children as they enter the viewport. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
};

/** Child item used with `staggerContainer`. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

/** Horizontal rule that draws itself in. */
export const drawLine: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

/** Shared viewport trigger so every section reveals at the same point. */
export const viewportOnce = { once: true, margin: '-70px' } as const;
