import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Code2,
  Cpu,
  Download,
  FolderGit2,
  GraduationCap,
  Mail,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { useState } from 'react';
import { useTerminal } from './TerminalContext';
import { projects } from '../data/projects';

const researchPillars = [
  'Natural Language Processing (NLP)',
  'Vision-Language Models (VLMs)',
  '3D Vision',
  'Spatial Intelligence',
  'World Models',
  'Embodied AI',
  'Explainable AI (XAI)',
];

type DossierTab = 'overview' | 'stack' | 'links';

const Hero = () => {
  const { toggleTerminal } = useTerminal();
  const [tab, setTab] = useState<DossierTab>('overview');

  const titles = [
    'AI Researcher',
    1600,
    'Machine Learning Engineer',
    1600,
    'NLP & Vision-Language Models',
    1600,
    '3D Vision & Embodied AI',
    1600,
  ];

  const researchCount = projects.filter((p) => p.track === 'research').length;
  const engineeringCount = projects.filter((p) => p.track === 'engineering').length;

  return (
    <section className="relative min-h-screen flex items-center bg-background text-foreground font-sans overflow-hidden pt-24 pb-16">
      {/* Clean hairline grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-research-grid opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />

      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 h-[420px] w-[420px] rounded-full bg-primary/10 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-border text-xs font-mono text-muted-foreground"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              AI Researcher &amp; ML Engineer · B.Sc. CSE
            </motion.div>

            <div className="space-y-3">
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06 }}
                className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-foreground"
              >
                Rakib Uddin
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="h-9 sm:h-11 flex items-center"
              >
                <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-primary">
                  <TypeAnimation sequence={titles} wrapper="span" speed={52} repeat={Infinity} />
                </h2>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed"
            >
              Investigating intelligent systems that perceive, reason, and act reliably across language, vision, and physical space — paired with production-grade machine learning engineering.
            </motion.p>

            {/* Research Area Tags */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="space-y-2.5 max-w-2xl"
            >
              <p className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground">
                Research Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {researchPillars.map((area) => (
                  <a
                    key={area}
                    href="#research-interests"
                    className="px-3 py-1 rounded-md bg-surface border border-border text-xs font-mono text-foreground hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    {area}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-opacity bg-primary text-primary-foreground hover:opacity-90"
              >
                <FolderGit2 className="w-4 h-4" />
                View Projects
              </a>

              <a
                href="#publications"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-colors bg-surface border border-border text-foreground hover:border-primary/50"
              >
                <BookOpen className="w-4 h-4 text-primary" />
                Publications
              </a>

              <a
                href="/Rakib-resume.pdf"
                download
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors bg-surface border border-border text-muted-foreground hover:text-foreground hover:border-primary/40"
              >
                <Download className="w-4 h-4" />
                CV
              </a>
            </motion.div>

            {/* Utility row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.36 }}
              className="flex flex-wrap items-center gap-6 pt-1 text-xs font-mono text-muted-foreground"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                rakibuddinraki2003@gmail.com
              </a>
              <button
                type="button"
                onClick={toggleTerminal}
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
              >
                <TerminalIcon className="w-3.5 h-3.5" />
                CLI Mode
              </button>
            </motion.div>
          </div>

          {/* Right Content - Interactive Researcher Dossier Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-border bg-surface shadow-sm overflow-hidden">
              {/* Top bar */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-muted/40">
                <span className="text-[11px] font-mono text-muted-foreground">
                  researcher_profile.md
                </span>
                <div className="flex items-center gap-1 bg-background border border-border rounded-lg p-0.5">
                  {(['overview', 'stack', 'links'] as DossierTab[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTab(t)}
                      className={`px-2.5 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider transition-colors ${
                        tab === t
                          ? 'bg-primary text-primary-foreground font-medium'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6 space-y-5">
                {tab === 'overview' && (
                  <>
                    <div className="space-y-3">
                      <a
                        href="#experience"
                        className="flex items-start gap-3.5 p-3.5 rounded-xl border border-border bg-background/60 hover:border-primary/40 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                          <Briefcase className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-mono text-primary uppercase tracking-wider">
                            Experience
                          </p>
                          <p className="text-sm font-semibold text-foreground mt-0.5">
                            ML Engineer Intern · FlyRank AI
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            Search Intelligence &amp; Leakage-Aware Scoring · Jun–Sep 2026
                          </p>
                        </div>
                      </a>

                      <a
                        href="#education"
                        className="flex items-start gap-3.5 p-3.5 rounded-xl border border-border bg-background/60 hover:border-primary/40 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                          <GraduationCap className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
                            Education
                          </p>
                          <p className="text-sm font-semibold text-foreground mt-0.5">
                            B.Sc. in Computer Science &amp; Engineering
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            Cox&apos;s Bazar International University · GPA 3.62 / 4.00
                          </p>
                        </div>
                      </a>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border">
                      <a
                        href="#projects"
                        className="rounded-lg bg-background/60 border border-border p-3 hover:border-primary/40 transition-colors"
                      >
                        <div className="font-display text-xl font-bold text-foreground tabular-nums">
                          {researchCount}
                        </div>
                        <div className="text-[11px] font-mono text-muted-foreground">
                          Research Notes
                        </div>
                      </a>
                      <a
                        href="#projects"
                        className="rounded-lg bg-background/60 border border-border p-3 hover:border-primary/40 transition-colors"
                      >
                        <div className="font-display text-xl font-bold text-foreground tabular-nums">
                          {engineeringCount}
                        </div>
                        <div className="text-[11px] font-mono text-muted-foreground">
                          ML Systems
                        </div>
                      </a>
                      <a
                        href="#competitive-programming"
                        className="rounded-lg bg-background/60 border border-border p-3 hover:border-primary/40 transition-colors"
                      >
                        <div className="font-display text-xl font-bold text-primary tabular-nums">
                          1,200+
                        </div>
                        <div className="text-[11px] font-mono text-muted-foreground">
                          CP Solved
                        </div>
                      </a>
                    </div>
                  </>
                )}

                {tab === 'stack' && (
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono text-primary uppercase tracking-wider mb-2.5">
                        <Cpu className="w-3.5 h-3.5" />
                        Modeling &amp; AI Systems
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          'PyTorch',
                          'TensorFlow',
                          'Transformers',
                          'LangChain',
                          'RAG / GraphRAG',
                          'OpenCV',
                          'YOLOv5',
                          'Scikit-learn',
                        ].map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 rounded-md bg-background border border-border text-xs font-mono text-foreground"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-border">
                      <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2.5">
                        <Code2 className="w-3.5 h-3.5" />
                        Engineering &amp; MLOps
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          'Python',
                          'C++',
                          'TypeScript',
                          'FastAPI',
                          'React',
                          'Docker',
                          'Kubernetes',
                          'MLflow',
                          'DVC',
                        ].map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 rounded-md bg-muted text-xs font-mono text-muted-foreground"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {tab === 'links' && (
                  <div className="space-y-2.5">
                    {[
                      {
                        label: 'Hugging Face',
                        handle: '@rakib730',
                        note: 'Models & Spaces',
                        href: 'https://huggingface.co/rakib730',
                      },
                      {
                        label: 'GitHub',
                        handle: '@MDrakib-uddin',
                        note: 'Repositories & Notebooks',
                        href: 'https://github.com/MDrakib-uddin',
                      },
                      {
                        label: 'LinkedIn',
                        handle: 'Rakib Uddin',
                        note: 'Experience & Network',
                        href: 'https://www.linkedin.com/in/rakib-uddin-4050381b4/',
                      },
                      {
                        label: 'Codeforces',
                        handle: '@Rakib731',
                        note: 'Pupil · 900+ Solved',
                        href: 'https://codeforces.com/profile/Rakib731',
                      },
                    ].map((profile) => (
                      <a
                        key={profile.label}
                        href={profile.href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between p-3 rounded-xl border border-border bg-background/60 hover:border-primary/45 transition-colors group"
                      >
                        <div>
                          <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            {profile.label}{' '}
                            <span className="text-xs font-mono text-muted-foreground">
                              {profile.handle}
                            </span>
                          </div>
                          <div className="text-[11px] font-mono text-muted-foreground">
                            {profile.note}
                          </div>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 hidden md:flex justify-start">
          <button
            type="button"
            className="cursor-pointer group flex items-center gap-3 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => {
              const aboutSection = document.getElementById('about');
              if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            <div className="w-7 h-7 rounded-full border border-border flex items-center justify-center group-hover:border-primary transition-colors">
              <ArrowDown className="w-3.5 h-3.5" />
            </div>
            Scroll to explore
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
