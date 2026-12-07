import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from './motion/SectionHeading';
import { staggerContainer, staggerItem, viewportOnce } from './motion/variants';

interface ExperienceItem {
  role: string;
  company: string;
  type: string;
  period: string;
  duration: string;
  location: string;
  mode: string;
  highlights: string[];
  tags: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: 'Machine Learning Engineer',
    company: 'FlyRank AI',
    type: 'Internship',
    period: 'Jun 2026 – Sep 2026',
    duration: '4 mos',
    location: "Cox's Bazar, Chattogram, Bangladesh",
    mode: 'Remote',
    highlights: [
      'Built an end-to-end Search Intelligence & Content Opportunity Scoring pipeline using pseudonymized search-performance data.',
      'Developed leakage-aware features from search visibility, clicks, traffic, engagement, content freshness, and performance trends.',
      'Conducted data validation, leakage audits, error analysis, feature interpretation, and ranked recommendation generation.',
      'Translated model outputs into actionable content-review priorities while maintaining careful, non-causal research claims.',
      'Published the resulting analysis as a deployed research paper with reproducible notebooks and documentation.',
    ],
    tags: [
      'Search Intelligence',
      'Leakage Auditing',
      'Feature Engineering',
      'Explainable Scoring',
      'Reproducible Research',
    ],
  },
];

const Experience = () => (
  <section
    id="experience"
    className="py-20 sm:py-24 bg-background border-t border-border font-sans"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <SectionHeading
        eyebrow="Experience"
        title="Applied research & ML engineering experience."
        description="Industry experience building leakage-aware ML pipelines, interpretable scoring systems, and reproducible analytical reports."
        className="mb-12"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="space-y-6"
      >
        {experiences.map((exp) => (
          <motion.article
            key={`${exp.company}-${exp.role}`}
            variants={staggerItem}
            className="rounded-xl border border-border bg-surface p-6 sm:p-8 transition-colors hover:border-primary/40"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-6 border-b border-border">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <Briefcase className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {exp.role}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-md bg-primary/10 border border-primary/25 text-[11px] font-mono text-primary">
                      {exp.type}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-foreground/90 mt-1">
                    {exp.company}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-end gap-2 text-xs font-mono text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  {exp.period} · {exp.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  {exp.location} · {exp.mode}
                </span>
              </div>
            </div>

            <ul className="mt-6 space-y-3">
              {exp.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-muted-foreground leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-primary shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-border/80 flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-muted text-[11px] font-mono text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Experience;
