import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import Reveal from './motion/Reveal';
import SectionHeading from './motion/SectionHeading';
import { staggerContainer, viewportOnce } from './motion/variants';
import { projects, type Track } from '../data/projects';

type Filter = Track | 'all';

const filters: { label: string; value: Filter }[] = [
  { label: 'All Projects', value: 'all' },
  { label: 'Research', value: 'research' },
  { label: 'Engineering', value: 'engineering' },
];

const Projects = () => {
  const [filter, setFilter] = useState<Filter>('all');

  const visible =
    filter === 'all' ? projects : projects.filter((project) => project.track === filter);

  return (
    <section id="projects" className="py-20 sm:py-24 bg-background border-t border-border font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Projects"
          title="Research experiments & ML engineering systems"
          description="All research experiments and production ML applications unified in one place, complete with reproducible notebooks, model cards, and technical notes."
          className="mb-10"
        />

        {/* Track filter */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 mb-8"
          role="group"
          aria-label="Filter projects by track"
        >
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((option) => {
              const isActive = filter === option.value;
              const count =
                option.value === 'all'
                  ? projects.length
                  : projects.filter((project) => project.track === option.value).length;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setFilter(option.value)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-surface text-muted-foreground border-border hover:text-foreground hover:border-primary/40'
                  }`}
                >
                  {option.label}
                  <span className="ml-2 opacity-75">{count}</span>
                </button>
              );
            })}
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
          >
            Full archive view
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Unified Grid */}
        <motion.div
          key={filter}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </motion.div>

        <Reveal delay={0.1}>
          <p className="text-xs font-mono text-muted-foreground leading-relaxed mt-8 max-w-3xl">
            Research entries link to structured experiment notes detailing the setup, method, unrecorded baseline rows, and expected failure modes.
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default Projects;
