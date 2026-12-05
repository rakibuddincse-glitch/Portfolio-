import { GraduationCap, BookOpen, Target, Brain, Bot, Building2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Reveal from './motion/Reveal';
import SectionHeading from './motion/SectionHeading';

const degrees = [
  {
    title: 'B.Sc in Computer Science & Engineering',
    institution: 'CoxsBazar International University',
    period: '2023 - 2027',
    description: 'Focused on algorithms, data structures, and artificial intelligence fundamentals.',
    status: 'Current',
    gpa: '3.62/4.00',
    icon: GraduationCap,
  },
  {
    title: 'Higher Secondary Certificate',
    institution: 'Ramu Government College',
    period: '2020 - 2022',
    description: 'Foundational topics in Mathematics, Physics, Chemistry, Biology and Programming.',
    status: 'Completed',
    gpa: '3.42/5.00',
    icon: BookOpen,
  },
  {
    title: 'Secondary School Certificate',
    institution: 'Al-Haj Fazal Ambia High School',
    period: '2018 - 2020',
    description: 'Foundational topics in Mathematics, Physics, Chemistry, and English.',
    status: 'Completed',
    gpa: '4.28/5.00',
    icon: Building2,
  }
];

const courses = [
  {
    title: 'Machine Learning with Python',
    institution: 'IBM Coursera',
    period: '2025',
    description: 'Supervised/unsupervised learning, best practices, and real-world ML applications.',
    status: 'Completed',
    icon: Bot,
  },
  {
    title: 'Deep Learning Specialization',
    institution: 'Coursera (Andrew Ng)',
    period: '2025',
    description: 'Covered neural networks, CNNs, sequence models, and practical deep learning techniques.',
    status: 'In Progress',
    icon: Brain,
  },
  {
    title: 'Deep Learning & Reinforcement Learning',
    institution: 'IBM',
    period: '2025',
    description: 'ANN, CNN, RNN, Python, Reinforcement Learning, and specific research projects.',
    status: 'Completed',
    icon: Target,
  }
];

const Education = () => {
  return (
    <section id="education" className="py-24 bg-black border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        <SectionHeading
          eyebrow="Academics"
          title="Education & certifications"
          description="The formal degrees, and the specialised courses that sit on top of them."
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Degrees Timeline */}
          <div>
            <Reveal className="mb-8 pb-4 border-b border-white/10">
              <h3 className="text-lg font-mono text-zinc-400">Formal Education</h3>
            </Reveal>
            
            <div className="space-y-12">
              {degrees.map((deg, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 group"
                >
                  <div className="relative flex flex-col items-center">
                    <div className="w-10 h-10 border border-white/20 bg-black flex items-center justify-center text-zinc-500 group-hover:border-white group-hover:text-white transition-colors">
                      <deg.icon size={18} />
                    </div>
                    {i !== degrees.length - 1 && (
                      <div className="w-px h-full bg-white/10 mt-4 mb-2" />
                    )}
                  </div>
                  
                  <div className="flex-1 pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="text-white font-medium text-lg">{deg.title}</h5>
                      <span className="text-xs font-mono text-zinc-500 whitespace-nowrap ml-4 border border-white/10 px-2 py-1">
                        {deg.period}
                      </span>
                    </div>
                    <div className="text-zinc-400 text-sm mb-3">
                      {deg.institution} • GPA: {deg.gpa}
                    </div>
                    <p className="text-zinc-500 text-sm leading-relaxed">
                      {deg.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Specialized Courses */}
          <div>
            <Reveal className="mb-8 pb-4 border-b border-white/10">
              <h3 className="text-lg font-mono text-zinc-400">Specialized Courses</h3>
            </Reveal>
            
            <div className="space-y-12">
              {courses.map((course, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 group"
                >
                  <div className="relative flex flex-col items-center">
                    <div className="w-10 h-10 border border-white/20 bg-black flex items-center justify-center text-zinc-500 group-hover:border-white group-hover:text-white transition-colors">
                      <course.icon size={18} />
                    </div>
                    {i !== courses.length - 1 && (
                      <div className="w-px h-full bg-white/10 mt-4 mb-2" />
                    )}
                  </div>
                  
                  <div className="flex-1 pb-4">
                    <div className="flex justify-between items-start mb-2">
                      <h5 className="text-white font-medium text-lg">{course.title}</h5>
                      <span className="text-xs font-mono text-zinc-500 whitespace-nowrap ml-4 border border-white/10 px-2 py-1">
                        {course.period}
                      </span>
                    </div>
                    <div className="text-zinc-400 text-sm mb-3">
                      {course.institution} • <span className={course.status === 'Completed' ? 'text-zinc-300' : 'text-zinc-500'}>{course.status}</span>
                    </div>
                    <p className="text-zinc-500 text-sm leading-relaxed">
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