import {
  ArrowUpRight,
  Bot,
  Box,
  Compass,
  Eye,
  FileSearch,
  Globe2,
  Languages,
} from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from './motion/Reveal';
import SectionHeading from './motion/SectionHeading';
import { staggerContainer, staggerItem, viewportOnce } from './motion/variants';

const researchAreas = [
  {
    icon: Languages,
    code: '01',
    title: 'Natural Language Processing (NLP)',
    focus: 'Representation & Sequence Understanding',
    description:
      'Transformer-based language understanding, token-level structured prediction, low-resource adaptation, and retrieval-grounded reasoning.',
  },
  {
    icon: Eye,
    code: '02',
    title: 'Vision-Language Models (VLMs)',
    focus: 'Multimodal Alignment & Grounding',
    description:
      'Connecting visual encoders with language models for fine-grained visual reasoning, multimodal grounding, and cross-modal transfer.',
  },
  {
    icon: Box,
    code: '03',
    title: '3D Vision',
    focus: 'Geometric Perception & Scene Reconstruction',
    description:
      'Learning geometric representations from visual observations, depth cues, and multi-view structures for robust scene understanding.',
  },
  {
    icon: Compass,
    code: '04',
    title: 'Spatial Intelligence',
    focus: 'Relational & Geometric Reasoning',
    description:
      'Enabling models to reason about object relationships, relative scale, camera viewpoint, and structured physical environments.',
  },
  {
    icon: Globe2,
    code: '05',
    title: 'World Models',
    focus: 'Predictive Dynamics & Latent Simulation',
    description:
      'Internal predictive models that capture environment dynamics and support counterfactual imagination and long-horizon planning.',
  },
  {
    icon: Bot,
    code: '06',
    title: 'Embodied AI',
    focus: 'Perception-Action Loops',
    description:
      'Grounding multimodal perception and spatial reasoning in interactive agents capable of sequential decision-making and task execution.',
  },
  {
    icon: FileSearch,
    code: '07',
    title: 'Explainable AI (XAI)',
    focus: 'Interpretability, Attribution & Failure Analysis',
    description:
      'Making model predictions inspectable through feature attribution, error taxonomy, calibration analysis, and transparent failure reporting.',
  },
];

const ResearchInterests = () => (
  <section
    id="research-interests"
    className="py-20 sm:py-24 bg-background border-t border-border font-sans"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <SectionHeading
        eyebrow="Research Areas"
        title="Core directions in modern AI research."
        description="Investigating how language, vision, 3D geometry, and predictive world models combine to form transparent, spatially grounded embodied agents."
        className="mb-12"
      />

      {/* Research Areas Grid */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {researchAreas.map((area) => (
          <motion.article
            key={area.title}
            variants={staggerItem}
            className="group rounded-xl border border-border bg-surface p-6 transition-colors hover:border-primary/45 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  <area.icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="text-[11px] font-mono text-muted-foreground">
                  {area.code}
                </span>
              </div>
              <h3 className="font-display text-base font-semibold text-foreground mb-1">
                {area.title}
              </h3>
              <p className="text-[11px] font-mono text-primary mb-3">
                {area.focus}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {area.description}
              </p>
            </div>
          </motion.article>
        ))}

        {/* Collaboration Card to cleanly balance the 8th slot in the 2/3-col grid */}
        <motion.article
          variants={staggerItem}
          className="rounded-xl border border-primary/25 bg-primary/5 p-6 flex flex-col justify-between md:col-span-1 lg:col-span-2"
        >
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-primary mb-2">
              Research Collaboration
            </p>
            <h3 className="font-display text-lg font-semibold text-foreground mb-2">
              Open to Research Internships, Labs &amp; Co-Authorship
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
              Interested in collaborating on empirical studies, benchmark design, model interpretability, and multimodal or spatial AI systems. Reproducible code and transparent failure analysis are central to my workflow.
            </p>
          </div>
          <div className="mt-6">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-xs font-mono font-medium text-primary hover:underline"
            >
              Discuss a research topic
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.article>
      </motion.div>

      <Reveal delay={0.1}>
        <p className="mt-8 text-xs font-mono text-muted-foreground leading-relaxed max-w-3xl">
          Current applied experiments in NLP, Vision, and Audio are documented in the Projects section below, with ongoing formal research studies targeted toward the core areas above.
        </p>
      </Reveal>
    </div>
  </section>
);

export default ResearchInterests;
