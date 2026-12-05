import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import Reveal from './Reveal';
import { viewportOnce } from './variants';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  className?: string;
}

/** Shared section header: eyebrow, title, side note, and a rule that draws in. */
const SectionHeading = ({ eyebrow, title, description, className }: SectionHeadingProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <div className={className}>
      <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <p className="text-sm font-mono text-zinc-500 tracking-widest uppercase mb-4">
            {eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            {title}
          </h2>
        </div>
        {description && (
          <p className="text-zinc-500 max-w-md text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        )}
      </Reveal>

      <motion.div
        aria-hidden="true"
        className="mt-8 h-px bg-gradient-to-r from-white/25 via-white/10 to-transparent origin-left"
        initial={reduceMotion ? undefined : { scaleX: 0 }}
        whileInView={reduceMotion ? undefined : { scaleX: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </div>
  );
};

export default SectionHeading;
