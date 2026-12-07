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

/** Clean editorial section header: subtle monospace eyebrow, crisp display title, and right-aligned context. */
const SectionHeading = ({ eyebrow, title, description, className }: SectionHeadingProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <div className={className}>
      <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-mono font-medium text-primary tracking-widest uppercase mb-3">
            {eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
            {title}
          </h2>
        </div>
        {description && (
          <p className="text-muted-foreground max-w-md text-sm sm:text-base leading-relaxed">
            {description}
          </p>
        )}
      </Reveal>

      <motion.div
        aria-hidden="true"
        className="mt-7 h-px bg-border origin-left"
        initial={reduceMotion ? undefined : { scaleX: 0 }}
        whileInView={reduceMotion ? undefined : { scaleX: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 0.65, ease: 'easeOut' }}
      />
    </div>
  );
};

export default SectionHeading;
