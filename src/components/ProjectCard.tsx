import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import { staggerItem } from './motion/variants';

const ProjectCard = ({ project }: { project: Project }) => {
  const hasArtifacts = Boolean(project.demo || project.github);
  const isResearch = project.track === 'research';

  return (
    <motion.article
      variants={staggerItem}
      className="group relative rounded-xl border border-border bg-surface flex flex-col overflow-hidden transition-colors duration-200 hover:border-primary/45"
    >
      {/* Thumbnail */}
      <div className="relative h-44 w-full overflow-hidden border-b border-border shrink-0 bg-muted">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/15 to-transparent"
          aria-hidden="true"
        />
        <span
          className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-md backdrop-blur-md border text-[10px] font-mono font-medium uppercase tracking-wider ${
            isResearch
              ? 'bg-primary/15 border-primary/35 text-primary'
              : 'bg-background/85 border-border text-foreground'
          }`}
        >
          {project.track}
        </span>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow">
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded bg-muted text-[11px] font-mono text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="font-display text-base font-semibold text-foreground mb-2 leading-snug group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
          {project.description}
        </p>

        <div className="mt-5 pt-4 border-t border-border flex flex-wrap items-center gap-4 text-xs font-mono">
          {project.writeup && (
            <Link
              to={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 text-primary hover:underline font-medium"
            >
              <FileText className="w-3.5 h-3.5" />
              Research note
            </Link>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-foreground hover:text-primary transition-colors"
            >
              {project.demoLabel ?? 'Open'}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors ml-auto"
            >
              <Github className="w-3.5 h-3.5" />
              Code
            </a>
          )}
          {!hasArtifacts && !project.writeup && (
            <span className="text-muted-foreground">Write-up on request</span>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
