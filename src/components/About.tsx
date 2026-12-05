import { Code2, GraduationCap, Microscope } from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from './motion/Reveal';
import { staggerContainer, staggerItem, viewportOnce } from './motion/variants';

const highlights = [
  {
    icon: Microscope,
    title: 'Researcher',
    description:
      'Parameter-efficient fine-tuning of pretrained encoders, evaluated on splits that try to break the result.',
  },
  {
    icon: Code2,
    title: 'Engineer',
    description:
      'APIs, interfaces, and deployment pipelines that carry those models to real users.',
  },
  {
    icon: GraduationCap,
    title: 'Student',
    description:
      'B.Sc. in Computer Science and Engineering at CoxsBazar International University.',
  },
];

const About = () => (
  <section
    id="about"
    className="py-20 sm:py-24 bg-black border-t border-white/10 font-sans"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-24">
        <Reveal>
          <p className="text-sm font-mono text-zinc-500 tracking-widest uppercase mb-4">
            About
          </p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
            Research questions, answered with working software.
          </h2>
        </Reveal>

        <div className="space-y-5 text-zinc-400 text-base sm:text-lg leading-relaxed">
          <Reveal delay={0.05} y={16}>
            <p>
              I’m Rakib Uddin, a Computer Science and Engineering student at
              CoxsBazar International University. My research direction is narrow:
              adapting pretrained encoders with as little supervision as possible,
              then checking what survives when the evaluation set shifts.
            </p>
          </Reveal>
          <Reveal delay={0.12} y={16}>
            <p>
              That is why this site is split into two tracks. The research track
              holds fine-tuning experiments on vision, language, and audio models,
              each one written up with its setup, limitations, and the result rows
              it still cannot fill. The engineering track holds the products and
              pipelines built around those models.
            </p>
          </Reveal>
          <Reveal delay={0.19} y={16}>
            <p>
              I’m interested in research collaboration, research internships, and
              engineering roles where a careful implementation matters as much as
              the idea.
            </p>
          </Reveal>
        </div>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10 mt-14"
      >
        {highlights.map((highlight, index) => (
          <motion.article
            key={highlight.title}
            variants={staggerItem}
            className="group relative bg-black p-7 sm:p-8 transition-colors duration-300 hover:bg-white/[0.02]"
          >
            <div className="flex items-start justify-between mb-7">
              <highlight.icon className="w-5 h-5 text-zinc-400 transition-all duration-300 group-hover:text-white group-hover:-translate-y-0.5" />
              <span className="text-[10px] font-mono text-zinc-700 transition-colors duration-300 group-hover:text-zinc-500">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="text-base font-medium text-white mb-3">
              {highlight.title}
            </h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
              {highlight.description}
            </p>
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-px w-0 bg-white/40 transition-all duration-500 group-hover:w-full"
            />
          </motion.article>
        ))}
      </motion.div>
    </div>
  </section>
);

export default About;
