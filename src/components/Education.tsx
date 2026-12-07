import { GraduationCap, BookOpen, Target, Brain, Bot, Building2, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from './motion/Reveal';
import SectionHeading from './motion/SectionHeading';

const degrees = [
  {
    title: 'B.Sc in Computer Science & Engineering',
    institution: "Cox's Bazar International University",
    period: '2023 – 2027',
    description:
      'Coursework in Machine Learning, Natural Language Processing, Data Structures, Algorithms, and Database Systems.',
    status: 'Current',
    gpa: '3.62 / 4.00',
    icon: GraduationCap,
  },
  {
    title: 'Higher Secondary Certificate (HSC)',
    institution: 'Ramu Government College',
    period: '2020 – 2022',
    description: 'Science track: Mathematics, Physics, Chemistry, Biology, and Programming fundamentals.',
    status: 'Completed',
    gpa: '3.42 / 5.00',
    icon: BookOpen,
  },
  {
    title: 'Secondary School Certificate (SSC)',
    institution: 'Al-Haj Fazal Ambia High School',
    period: '2018 – 2020',
    description: 'Foundational coursework in Mathematics, Physics, Chemistry, and English.',
    status: 'Completed',
    gpa: '4.28 / 5.00',
    icon: Building2,
  },
];

const courses = [
  {
    title: 'Deep Learning Specialization',
    institution: 'DeepLearning.AI / Coursera (Andrew Ng)',
    period: '2025',
    description: 'Neural networks, hyperparameter tuning, CNNs, sequence models, and Transformer architectures.',
    status: 'In Progress',
    icon: Brain,
  },
  {
    title: 'Quantum Program – 2025',
    institution: 'Quantum Computing Track',
    period: '2025',
    description: 'Quantum solvers and algorithmic approaches for computationally hard optimization problems.',
    status: 'Completed',
    icon: Cpu,
  },
  {
    title: 'Deep Learning & Reinforcement Learning',
    institution: 'IBM Coursera',
    period: '2025',
    description: 'ANN, CNN, RNN, Reinforcement Learning, and applied deep learning projects.',
    status: 'Completed',
    icon: Target,
  },
  {
    title: 'Machine Learning with Python',
    institution: 'IBM Coursera',
    period: '2025',
    description: 'Supervised & unsupervised learning, evaluation protocols, and real-world ML applications.',
    status: 'Completed',
    icon: Bot,
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 sm:py-24 bg-background border-t border-border font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Academics & Training"
          title="Education & specialized coursework"
          description="Formal computer science degree paired with focused specializations in deep learning, reinforcement learning, and quantum algorithms."
          className="mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Formal Education */}
          <div>
            <Reveal className="mb-8 pb-3 border-b border-border flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-foreground">Formal Education</h3>
              <span className="text-xs font-mono text-muted-foreground">03 Degrees</span>
            </Reveal>

            <div className="space-y-8">
              {degrees.map((deg, i) => (
                <motion.div
                  key={deg.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-5 group"
                >
                  <div className="relative flex flex-col items-center">
                    <div className="w-10 h-10 rounded-xl border border-border bg-surface flex items-center justify-center text-primary group-hover:border-primary/50 transition-colors shrink-0">
                      <deg.icon size={18} />
                    </div>
                    {i !== degrees.length - 1 && (
                      <div className="w-px h-full bg-border mt-3" />
                    )}
                  </div>

                  <div className="flex-1 rounded-2xl border border-border bg-surface p-5 sm:p-6 group-hover:border-primary/35 transition-colors shadow-sm">
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                      <h4 className="font-display text-foreground font-semibold text-base sm:text-lg">
                        {deg.title}
                      </h4>
                      <span className="text-[11px] font-mono text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                        {deg.period}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground mb-2.5">
                      {deg.institution} · GPA: <span className="text-foreground">{deg.gpa}</span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {deg.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Specialized Courses */}
          <div>
            <Reveal className="mb-8 pb-3 border-b border-border flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-foreground">Specialized Certifications</h3>
              <span className="text-xs font-mono text-muted-foreground">04 Programs</span>
            </Reveal>

            <div className="space-y-6">
              {courses.map((course, i) => (
                <motion.div
                  key={course.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex gap-5 group"
                >
                  <div className="relative flex flex-col items-center">
                    <div className="w-10 h-10 rounded-xl border border-border bg-surface flex items-center justify-center text-accent-cyan group-hover:border-accent-cyan/50 transition-colors shrink-0">
                      <course.icon size={18} />
                    </div>
                    {i !== courses.length - 1 && (
                      <div className="w-px h-full bg-border mt-3" />
                    )}
                  </div>

                  <div className="flex-1 rounded-2xl border border-border bg-surface p-5 sm:p-6 group-hover:border-accent-cyan/35 transition-colors shadow-sm">
                    <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                      <h4 className="font-display text-foreground font-semibold text-base sm:text-lg">
                        {course.title}
                      </h4>
                      <span className="text-[11px] font-mono text-muted-foreground border border-border bg-muted/60 px-2.5 py-0.5 rounded-full whitespace-nowrap">
                        {course.period}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground mb-2.5 flex items-center gap-2">
                      <span>{course.institution}</span>
                      <span>·</span>
                      <span
                        className={
                          course.status === 'Completed'
                            ? 'text-emerald-500 font-medium'
                            : 'text-amber-500 font-medium'
                        }
                      >
                        {course.status}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {course.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
