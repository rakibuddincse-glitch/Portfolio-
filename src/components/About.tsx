import { Code2, GraduationCap, Microscope } from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from './motion/Reveal';
import SectionHeading from './motion/SectionHeading';
import { staggerContainer, staggerItem, viewportOnce } from './motion/variants';

const highlights = [
  {
    icon: Microscope,
    title: 'AI Research',
    meta: 'NLP · VLMs · 3D & Embodied AI · XAI',
    description:
      'Studying multimodal grounding, spatial reasoning, world models, and interpretable model behavior under limited data and distribution shift.',
  },
  {
    icon: Code2,
    title: 'ML Engineering',
    meta: 'PyTorch · FastAPI · Docker · MLflow',
    description:
      'Building reproducible training pipelines, retrieval-augmented generation (RAG/GraphRAG) workflows, and containerized inference systems.',
  },
  {
    icon: GraduationCap,
    title: 'Academic Background',
    meta: "B.Sc. CSE · 2023–2027",
    description:
      "Undergraduate Computer Science & Engineering student at Cox's Bazar International University with 1,200+ solved algorithmic problems.",
  },
];

const About = () => (
  <section
    id="about"
    className="py-20 sm:py-24 bg-background border-t border-border font-sans"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <SectionHeading
        eyebrow="About"
        title="Bridging foundational AI research with reliable systems."
        description="Focused on multimodal understanding, spatial intelligence, and explainable deployment."
        className="mb-12"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <Reveal className="lg:col-span-5">
          <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
            <p className="text-xs font-mono text-primary uppercase tracking-wider mb-3">
              Research Philosophy
            </p>
            <p className="font-display text-lg sm:text-xl font-medium text-foreground leading-relaxed">
              &ldquo;Intelligent systems must not only achieve high benchmark scores — they need spatial grounding, transparent reasoning, and robust real-world execution.&rdquo;
            </p>
          </div>
        </Reveal>

        <div className="lg:col-span-7 space-y-5 text-muted-foreground text-base leading-relaxed">
          <Reveal delay={0.05} y={16}>
            <p>
              I&apos;m <span className="text-foreground font-medium">Rakib Uddin</span>, an AI Researcher and Machine Learning Engineer currently pursuing a B.Sc. in Computer Science and Engineering at Cox&apos;s Bazar International University.
            </p>
          </Reveal>
          <Reveal delay={0.12} y={16}>
            <p>
              My research interests center on{' '}
              <span className="text-foreground font-medium">
                Natural Language Processing (NLP), Vision-Language Models (VLMs), 3D Vision, Spatial Intelligence, World Models, Embodied AI, and Explainable AI (XAI)
              </span>
              . Alongside theoretical exploration, I build and deploy applied ML experiments, computer vision pipelines, and MLOps infrastructure.
            </p>
          </Reveal>
          <Reveal delay={0.19} y={16}>
            <p>
              I am open to research collaborations, supervised MSc/PhD opportunities, and research engineering roles.
            </p>
          </Reveal>
        </div>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14"
      >
        {highlights.map((highlight) => (
          <motion.article
            key={highlight.title}
            variants={staggerItem}
            className="rounded-xl border border-border bg-surface p-6 sm:p-7 transition-colors hover:border-primary/40"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <highlight.icon className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-mono text-muted-foreground">
                {highlight.meta}
              </span>
            </div>
            <h3 className="font-display text-base font-semibold text-foreground mb-2">
              {highlight.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {highlight.description}
            </p>
          </motion.article>
        ))}
      </motion.div>
    </div>
  </section>
);

export default About;
