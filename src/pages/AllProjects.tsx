import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard';
import Header from '../components/Header';
import Footer from '../components/Footer';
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
      <div className="min-h-screen bg-black relative font-sans selection:bg-white/30">
        <Header />

        <main className="relative z-10 pt-32 pb-24">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            {/* Header */}
            <div className="mb-12">
              <button
                onClick={() => navigate('/')}
                className="group flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-6 text-sm font-medium"
              >
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                Back to the front page
              </button>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-semibold tracking-tight text-white"
              >
                Archive
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mt-4 text-zinc-500 max-w-2xl text-sm sm:text-base leading-relaxed"
              >
                Research experiments and engineering work in one place. Entries
                without a published artifact are documented on request.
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
                    className={`px-4 py-2 text-xs font-mono border transition-all duration-200 active:scale-[0.97] ${
                      isActive
                        ? 'bg-white text-black border-white'
                        : 'bg-transparent text-zinc-400 border-white/20 hover:text-white hover:border-white/50'
                    }`}
                  >
                    {option.label}
                    <span className={`ml-2 ${isActive ? 'text-zinc-600' : 'text-zinc-600'}`}>
                      {count}
                    </span>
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
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10"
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
