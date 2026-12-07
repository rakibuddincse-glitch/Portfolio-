import {
  SiPytorch,
  SiTensorflow,
  SiHuggingface,
  SiScikitlearn,
  SiPython,
  SiJavascript,
  SiReact,
  SiCplusplus,
  SiDocker,
  SiGit,
  SiPandas,
  SiNumpy,
  SiFastapi,
  SiJupyter,
  SiKubernetes,
  SiMlflow,
  SiOpencv,
  SiGo,
  SiGrafana,
  SiLangchain,
} from 'react-icons/si';
import { Cpu, Layers, Terminal, Workflow } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from './motion/SectionHeading';
import { staggerContainer, staggerItem, viewportOnce } from './motion/variants';

const skillCategories = [
  {
    title: 'Deep Learning & AI Research',
    subtitle: 'Modeling, fine-tuning & vision/NLP/audio',
    icon: Cpu,
    accent: 'text-primary bg-primary/10 border-primary/20',
    skills: [
      { name: 'PyTorch', icon: SiPytorch },
      { name: 'TensorFlow & Keras', icon: SiTensorflow },
      { name: 'Hugging Face Transformers', icon: SiHuggingface },
      { name: 'Scikit-learn', icon: SiScikitlearn },
      { name: 'OpenCV & YOLOv5', icon: SiOpencv },
      { name: 'Pandas & NumPy', icon: SiPandas },
      { name: 'Jupyter Notebooks', icon: SiJupyter },
    ],
  },
  {
    title: 'AI Automation & LLM Systems',
    subtitle: 'Retrieval, agents & structured pipelines',
    icon: Layers,
    accent: 'text-accent-cyan bg-accent-cyan/10 border-accent-cyan/20',
    skills: [
      { name: 'LangChain', icon: SiLangchain },
      { name: 'Retrieval-Augmented Generation (RAG)', icon: SiHuggingface },
      { name: 'GraphRAG Pipelines', icon: SiNumpy },
      { name: 'FastAPI Inference Services', icon: SiFastapi },
      { name: 'Gradio Model Demos', icon: SiPython },
    ],
  },
  {
    title: 'Software Engineering',
    subtitle: 'Languages & application interfaces',
    icon: Terminal,
    accent: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
    skills: [
      { name: 'Python', icon: SiPython },
      { name: 'C / C++', icon: SiCplusplus },
      { name: 'JavaScript & TypeScript', icon: SiJavascript },
      { name: 'React', icon: SiReact },
      { name: 'Golang', icon: SiGo },
    ],
  },
  {
    title: 'MLOps & Infrastructure',
    subtitle: 'Containerization, tracking & observability',
    icon: Workflow,
    accent: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    skills: [
      { name: 'Docker', icon: SiDocker },
      { name: 'Kubernetes', icon: SiKubernetes },
      { name: 'MLflow & DVC', icon: SiMlflow },
      { name: 'Grafana Monitoring', icon: SiGrafana },
      { name: 'Git & CI/CD', icon: SiGit },
    ],
  },
];

const Skills = () => (
  <section
    id="skills"
    className="py-20 sm:py-24 bg-background border-t border-border font-sans"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <SectionHeading
        eyebrow="Technical Stack"
        title="Tools across research & production"
        description="Organized by role in the AI lifecycle — from exploratory training and RAG pipelines to containerized MLOps deployment."
        className="mb-12"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
      >
        {skillCategories.map((category) => (
          <motion.section
            key={category.title}
            variants={staggerItem}
            className="group/category rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:border-primary/40 shadow-sm"
          >
            <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${category.accent}`}>
              <category.icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-base font-semibold text-foreground mb-1">
              {category.title}
            </h3>
            <p className="text-xs text-muted-foreground mb-5 pb-4 border-b border-border/70">
              {category.subtitle}
            </p>
            <ul className="space-y-3">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="group flex items-center gap-3 text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                  <skill.icon
                    aria-hidden="true"
                    className="w-4 h-4 text-primary/75 transition-colors duration-200 group-hover:text-primary shrink-0"
                  />
                  <span className="text-xs sm:text-sm">{skill.name}</span>
                </li>
              ))}
            </ul>
          </motion.section>
        ))}
      </motion.div>
    </div>
  </section>
);

export default Skills;
