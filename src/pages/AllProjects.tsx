import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TerminalOverlay from '../components/TerminalOverlay';
import { TerminalProvider } from '../components/TerminalContext';
import { projects, type Track } from '../data/projects';
import { staggerContainer } from '../components/motion/variants';

type Filter = Track | 'all';

const filters: { label: string; value: Filter }[] = [
  { label: 'All work', value: 'all' },
  { label: 'Research', value: 'research' },
  { label: 'Engineering', value: 'engineering' },
];

const AllProjects = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Filter>('all');

  const visible =
    filter === 'all' ? projects : projects.filter((project) => project.track === filter);

  return (
    <TerminalProvider>
      <div className="min-h-screen bg-background text-foreground relative font-sans">
        <TerminalOverlay />
        <Header />

        <main className="relative z-10 pt-32 pb-24">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            {/* Header */}
            <div className="mb-12">
              <button
                onClick={() => navigate('/')}
                className="group flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 text-sm font-medium"
              >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                Back to portfolio
              </button>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground"
              >
                Project &amp; Experiment Archive
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-4 text-muted-foreground max-w-2xl text-sm sm:text-base leading-relaxed"
              >
                Reproducible machine-learning research experiments and production engineering systems in one archive.
              </motion.p>
            </div>

            {/* Track filter */}
            <div className="flex flex-wrap items-center gap-3 mb-10" role="group" aria-label="Filter by track">
              {filters.map((option) => {
                const isActive = filter === option.value;
                const count =
                  option.value === 'all'
                    ? projects.length
                    : projects.filter((project) => project.track === option.value).length;

                return (
                  <button
                    key={option.value}
                    onClick={() => setFilter(option.value)}
                    aria-pressed={isActive}
                    className={`px-4 py-2 rounded-xl text-xs font-mono border transition-all duration-200 active:scale-[0.97] ${
                      isActive
                        ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                        : 'bg-surface text-muted-foreground border-border hover:text-foreground hover:border-primary/40'
                    }`}
                  >
                    {option.label}
                    <span className="ml-2 opacity-75">{count}</span>
                  </button>
                );
              })}
            </div>

            {/* Grid */}
            <motion.div
              key={filter}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visible.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </motion.div>
          </div>
        </main>

        <Footer />
      </div>
    </TerminalProvider>
  );
};

export default AllProjects;
