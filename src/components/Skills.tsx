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
} from 'react-icons/si';
import { motion } from 'framer-motion';
import SectionHeading from './motion/SectionHeading';
import { staggerContainer, staggerItem, viewportOnce } from './motion/variants';

const skillCategories = [
  {
    title: 'Research & machine learning',
    skills: [
      { name: 'PyTorch', icon: SiPytorch },
      { name: 'TensorFlow', icon: SiTensorflow },
      { name: 'Transformers', icon: SiHuggingface },
      { name: 'Scikit-learn', icon: SiScikitlearn },
      { name: 'Pandas', icon: SiPandas },
      { name: 'NumPy', icon: SiNumpy },
      { name: 'Jupyter', icon: SiJupyter },
    ],
  },
  {
    title: 'Engineering & delivery',
    skills: [
      { name: 'Python', icon: SiPython },
      { name: 'JavaScript & TypeScript', icon: SiJavascript },
      { name: 'React', icon: SiReact },
      { name: 'FastAPI', icon: SiFastapi },
      { name: 'C++', icon: SiCplusplus },
    ],
  },
  {
    title: 'Tools & workflows',
    skills: [
      { name: 'Docker', icon: SiDocker },
      { name: 'Kubernetes', icon: SiKubernetes },
      { name: 'MLflow', icon: SiMlflow },
      { name: 'Git', icon: SiGit },
    ],
  },
];

const Skills = () => (
  <section
    id="skills"
    className="py-20 sm:py-24 bg-black border-t border-white/10 font-sans"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
      <SectionHeading
        eyebrow="Skills"
        title="Tools on both tracks"
        description="Split by whether they serve the experiment or the system; no self-rated proficiency scores."
        className="mb-12"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10"
      >
        {skillCategories.map((category) => (
          <motion.section
            key={category.title}
            variants={staggerItem}
            className="group/category bg-black p-7 sm:p-8 transition-colors duration-300 hover:bg-white/[0.03]"
          >
            <h3 className="text-sm font-medium text-zinc-300 mb-6 group-hover/category:text-white transition-colors">
              {category.title}
            </h3>
            <ul className="space-y-4">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="group flex items-center gap-3 text-zinc-300 transition-colors duration-200 hover:text-white"
                >
                  <skill.icon
                    aria-hidden="true"
                    className="w-4 h-4 text-zinc-500 transition-colors duration-300 group-hover:text-white"
                  />
                  <span className="text-sm">{skill.name}</span>
                  <span
                    aria-hidden="true"
                    className="ml-auto h-px w-0 bg-white/40 transition-all duration-300 group-hover:w-6"
                  />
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
