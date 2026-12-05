import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import Reveal from './motion/Reveal';
import SectionHeading from './motion/SectionHeading';
import { staggerContainer, viewportOnce } from './motion/variants';
import type { Project } from '../data/projects';

interface ProjectSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  projects: Project[];
  footnote?: ReactNode;
  cta?: { label: string; href: string };
}

const ProjectSection = ({
  id,
  eyebrow,
  title,
  description,
  projects,
  footnote,
  cta,
}: ProjectSectionProps) => {
  const navigate = useNavigate();
  const ctaIsExternal = cta?.href.startsWith('http') ?? false;

  return (
    <section id={id} className="py-20 sm:py-24 bg-black border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
          className="mb-12"
        />

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10"
        >
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </motion.div>

        {footnote && (
          <Reveal delay={0.1}>
            <p className="text-xs font-mono text-zinc-600 leading-relaxed mt-6 max-w-3xl">
              {footnote}
            </p>
          </Reveal>
        )}

        {cta && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() =>
                ctaIsExternal ? window.open(cta.href, '_blank', 'noreferrer') : navigate(cta.href)
              }
              className="group inline-flex items-center gap-3 px-6 py-3 border border-white/20 hover:border-white/50 text-white text-sm font-medium transition-colors"
            >
              {cta.label}
              {ctaIsExternal ? (
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
              ) : (
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectSection;
