import {
  Activity,
  ArrowUpRight,
  Cpu,
  Eye,
  FileText,
  FlaskConical,
  Repeat,
  Waves,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from './motion/Reveal';
import SectionHeading from './motion/SectionHeading';
import { staggerContainer, staggerItem, viewportOnce } from './motion/variants';

const primaryThreads = [
  {
    icon: Eye,
    title: 'Efficient adaptation of pretrained encoders',
    description:
      'What a pretrained encoder already knows, and how little extra training it takes to move that knowledge onto a small, specific dataset.',
    work: [
      'Vision Transformers on fine-grained image sets',
      'Encoders for token-level tasks such as NER',
      'Audio encoders on small sound-event datasets',
    ],
  },
  {
    icon: FlaskConical,
    title: 'Evaluation that survives domain shift',
    description:
      'Accuracy on a benchmark split is the easy number. The harder question is which of it survives a new speaker, a noisier corpus, or an unlabelled stream.',
    work: [
      'Noisy and code-mixed text evaluation',
      'Speaker-independent audio splits',
      'Threshold sensitivity in unlabelled anomaly detection',
    ],
  },
];

const adjacentAreas = [
  {
    icon: Activity,
    title: 'Anomaly detection in IoT streams',
    note: 'LSTM reconstruction against statistical baselines',
  },
  {
    icon: Waves,
    title: 'Speech emotion recognition',
    note: 'Speaker leakage and cross-corpus transfer',
  },
  {
    icon: Cpu,
    title: 'Applied ML systems',
    note: 'Serving and monitoring the models above',
  },
];

const practice = [
  {
    icon: Repeat,
    title: 'Read, then reproduce',
    description:
      'Start from a paper or a baseline and rebuild it. A result only counts once I can rerun it from the repository.',
  },
  {
    icon: FileText,
    title: 'Artifact first',
    description:
      'Every experiment ends as a notebook, model card, or demo space — something another person can open and use.',
  },
  {
    icon: FlaskConical,
    title: 'Report honestly',
    description:
      'No published claims without a reproducible run. Failed runs and weak baselines are recorded, not hidden.',
  },
];

const ResearchInterests = () => (
  <section
    id="research-interests"
    className="py-20 sm:py-24 bg-black border-t border-white/10 font-sans"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <SectionHeading
        eyebrow="Research direction"
        title="Pretrained encoders under limited data and domain shift."
        description="One direction, not five. Everything on this page sits under a single question, with two threads doing the work and a few adjacent interests feeding into it."
        className="mb-12"
      />

      {/* Statement */}
      <Reveal>
        <div className="border-l border-white/25 pl-6 sm:pl-8 max-w-3xl">
          <p className="text-lg sm:text-xl text-zinc-300 leading-relaxed">
            Pretrained models are cheap to obtain and expensive to trust. My
            interest is the middle of that gap: adapting them with as little
            supervision as possible, then measuring what still holds when the
            evaluation set stops resembling the training set.
          </p>
          <p className="mt-4 text-sm sm:text-base text-zinc-500 leading-relaxed">
            The experiments below are small on purpose. Each one isolates a
            single decision — frozen versus fine-tuned, one split versus
            speaker-independent, thresholded versus ranked — so the result says
            something specific rather than reporting a number that only holds
            for one dataset.
          </p>
        </div>
      </Reveal>

      {/* Primary threads */}
      <div className="mt-14">
        <Reveal className="mb-8 pb-4 border-b border-white/10">
          <h3 className="text-sm font-mono text-zinc-400">Primary threads</h3>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10"
        >
          {primaryThreads.map((thread) => (
            <motion.article
              key={thread.title}
              variants={staggerItem}
              className="group relative bg-black p-7 sm:p-8 transition-colors duration-300 hover:bg-white/[0.02]"
            >
              <thread.icon
                className="w-5 h-5 text-zinc-500 mb-6 transition-all duration-300 group-hover:text-white group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <h4 className="text-base font-medium text-white mb-3">{thread.title}</h4>
              <p className="text-sm text-zinc-500 leading-relaxed">{thread.description}</p>
              <ul className="mt-5 pt-4 border-t border-white/10 space-y-2">
                {thread.work.map((item) => (
                  <li key={item} className="flex gap-3 text-xs font-mono text-zinc-600">
                    <span className="text-zinc-700" aria-hidden="true">/</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>

      {/* Adjacent areas */}
      <div className="mt-14">
        <Reveal className="mb-8 pb-4 border-b border-white/10">
          <h3 className="text-sm font-mono text-zinc-400">Adjacent, not central</h3>
        </Reveal>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10"
        >
          {adjacentAreas.map((area) => (
            <motion.div
              key={area.title}
              variants={staggerItem}
              className="group bg-black p-6 transition-colors duration-300 hover:bg-white/[0.02]"
            >
              <area.icon
                className="w-4 h-4 text-zinc-600 mb-4 transition-colors duration-300 group-hover:text-zinc-300"
                aria-hidden="true"
              />
              <h4 className="text-sm font-medium text-zinc-200 mb-2">{area.title}</h4>
              <p className="text-xs text-zinc-500 leading-relaxed">{area.note}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Working method */}
      <div className="mt-14">
        <Reveal className="mb-8 pb-4 border-b border-white/10">
          <h3 className="text-sm font-mono text-zinc-400">How the work is done</h3>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {practice.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08} className="flex gap-4">
              <item.icon className="w-4 h-4 text-zinc-500 mt-1 shrink-0" aria-hidden="true" />
              <div>
                <h4 className="text-sm font-medium text-white mb-2">{item.title}</h4>
                <p className="text-sm text-zinc-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Open to */}
      <Reveal className="mt-14">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border border-white/10 px-6 py-6 sm:px-8">
          <div>
            <p className="text-sm font-mono text-zinc-500 tracking-widest uppercase mb-2">
              Open to
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
              Research collaboration, a supervised MSc/PhD track, and internships
              where the question is already specific and the evaluation is taken
              seriously.
            </p>
          </div>
          <a
            href="#contact"
            className="group/link inline-flex items-center gap-2 shrink-0 text-xs font-mono text-white transition-colors hover:text-zinc-300"
          >
            Start a conversation
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <p className="mt-10 text-xs font-mono text-zinc-600 leading-relaxed max-w-3xl">
          No publications or preprints are listed yet, and the publications
          section stays empty until a paper exists. The research track below is
          the current record of the work, and each entry states what it does not
          yet know.
        </p>
      </Reveal>
    </div>
  </section>
);

export default ResearchInterests;
