import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { viewportOnce } from './variants';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical offset in px before the element settles. */
  y?: number;
}

/** Fade-and-rise wrapper used for headings and one-off blocks. */
const Reveal = ({ children, className, delay = 0, y = 22 }: RevealProps) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.55, delay }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
