import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, FileText, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { staggerItem } from './motion/variants';

const ProjectCard = ({ project }: { project: Project }) => {
  const hasArtifacts = Boolean(project.demo || project.github);

  return (
    <motion.article
      variants={staggerItem}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="group relative bg-black flex flex-col overflow-hidden transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)]"
    >
      {/* Image Section */}
      <div className="relative h-44 w-full overflow-hidden border-b border-white/10 shrink-0">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06] opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-80"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80"
          aria-hidden="true"
        />
        <span className="absolute top-3 left-3 px-2 py-1 bg-black/70 backdrop-blur-sm border border-white/10 text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-400">
          {project.track}
        </span>
        <ArrowUpRight
          className="absolute top-3 right-3 w-4 h-4 text-white opacity-0 -translate-y-1 translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0"
          aria-hidden="true"
        />
      </div>

      {/* Content Section */}
      <div className="p-6 sm:p-7 flex flex-col flex-grow">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-white/5 border border-white/10 text-[11px] font-mono text-zinc-400 transition-colors duration-300 group-hover:border-white/20 group-hover:text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <h4 className="text-base font-medium text-white mb-2 leading-snug">
          {project.title}
        </h4>
        <p className="text-zinc-500 text-sm leading-relaxed flex-grow">
          {project.description}
        </p>

        <span
          aria-hidden="true"
          className="mt-5 block h-px w-8 bg-white/20 transition-all duration-500 group-hover:w-16 group-hover:bg-white/60"
        />

        <div className="flex flex-wrap items-center gap-5 pt-4 text-xs font-mono">
          {project.writeup && (
            <Link
              to={`/work/${project.slug}`}
              className="inline-flex items-center gap-2 text-white hover:text-zinc-300 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              Read the note
            </Link>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-zinc-300 transition-colors"
            >
              {project.demoLabel ?? 'Open project'}
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              Source
            </a>
          )}
          {!hasArtifacts && !project.writeup && (
            <span className="text-zinc-600">Write-up on request</span>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
