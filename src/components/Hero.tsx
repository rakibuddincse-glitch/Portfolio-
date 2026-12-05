import { ArrowDown, Code2, Download, MessageCircle, Microscope } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { lazy, Suspense, type MouseEvent } from 'react';

const Network3D = lazy(() => import('./Network3D'));

const trackResumeDownload = () => {
  console.log('📊 Resume download tracked');
};

const trackButtonClick = (buttonName: string) => {
  console.log('📊 Button click tracked:', buttonName);
};

const identities = [
  {
    icon: Microscope,
    label: 'Researcher',
    description: 'Starts from a question and a baseline, then documents every run.',
  },
  {
    icon: Code2,
    label: 'Engineer',
    description: 'Turns the result into an interface, an API, and a service.',
  },
];

const Hero = () => {

  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const driftX = useSpring(pointerX, { stiffness: 55, damping: 18, mass: 0.6 });
  const driftY = useSpring(pointerY, { stiffness: 55, damping: 18, mass: 0.6 });

  const handlePointerMove = (event: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    pointerX.set((event.clientX / window.innerWidth - 0.5) * 28);
    pointerY.set((event.clientY / window.innerHeight - 0.5) * 28);
  };

  const titles = [
    "AI Researcher",
    1500,
    "Machine Learning Engineer",
    1500,
    "Software Engineer",
    1500,
    "Open Source Contributor",
    1500,
  ];

  const handleResumeDownload = () => {
    trackResumeDownload();
    trackButtonClick('download_resume');
  };

  return (
    <section
      onMouseMove={handlePointerMove}
      className="relative min-h-screen flex items-center justify-center bg-black text-white font-sans overflow-hidden"
    >
      
      {/* Delicate grid background - Minimalist staple */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] animate-drift motion-reduce:animate-none"
      ></div>

      {/* Soft light that breathes behind the headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[420px] w-[420px] rounded-full bg-white/[0.04] blur-3xl animate-[pulse_7s_ease-in-out_infinite] motion-reduce:animate-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[80vh]">

          {/* Left Content */}
          <div className="text-left space-y-7">
            
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-zinc-400">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                Open to research & engineering roles
              </div>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter"
              >
                Rakib Uddin
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="h-10 sm:h-12 md:h-14 lg:h-16"
              >
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-zinc-400">
                  <TypeAnimation
                    sequence={titles}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                  />
                </h2>
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base sm:text-lg text-zinc-500 max-w-lg leading-relaxed"
            >
              I work on both halves of a machine-learning result: the{' '}
              <span className="text-zinc-200">experiment</span> that answers the
              question, and the <span className="text-zinc-200">system</span> that
              keeps the answer available.
            </motion.p>

            {/* Two modes of the same work */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 border border-white/10 max-w-xl"
            >
              {identities.map((identity) => (
                <div key={identity.label} className="bg-black p-4 transition-colors duration-300 hover:bg-white/[0.03]">
                  <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-zinc-500 uppercase mb-2">
                    <identity.icon className="w-3.5 h-3.5" aria-hidden="true" />
                    {identity.label}
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {identity.description}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Minimalist Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#research-projects"
                onClick={() => trackButtonClick('research_work')}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md font-medium text-sm transition-all duration-200 bg-white text-black hover:bg-zinc-200"
              >
                See the research
                <Microscope className="w-4 h-4" />
              </a>

              <a
                href="#engineering-work"
                onClick={() => trackButtonClick('engineering_work')}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md font-medium text-sm transition-all duration-200 bg-transparent text-white border border-white/20 hover:bg-white/10"
              >
                See the engineering
                <Code2 className="w-4 h-4" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap items-center gap-6 text-xs font-mono text-zinc-500"
            >
              <a
                href="#contact"
                onClick={() => trackButtonClick('get_in_touch')}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Start a conversation
              </a>
              <a
                href="/Rakib-resume.pdf"
                download
                onClick={handleResumeDownload}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Download CV
              </a>
            </motion.div>
          </div>

          {/* Right Content - Monochrome 3D or Simple Graphic */}
          <div className="relative hidden lg:block animate-fade-in delay-700">
            <motion.div
              style={reduceMotion ? undefined : { x: driftX, y: driftY }}
              className="relative w-full h-[600px] flex items-center justify-center opacity-70 grayscale"
            >
              <Suspense fallback={
                <div className="w-full h-full flex items-center justify-center text-xs font-mono text-zinc-600">
                   [ LOADING MODULE ]
                </div>
              }>
                <Network3D />
              </Suspense>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-12 animate-fade-in delay-1000 hidden md:block">
          <div
            className="cursor-pointer group flex items-center gap-3 text-xs font-mono text-zinc-500 hover:text-white transition-colors duration-300"
            onClick={() => {
              const aboutSection = document.getElementById('about');
              if (aboutSection) {
                aboutSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/50 transition-colors">
              <ArrowDown className="w-4 h-4" />
            </div>
            SCROLL TO EXPLORE
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
