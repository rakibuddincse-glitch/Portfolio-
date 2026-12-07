import { Suspense, lazy } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
const Hero = lazy(() => import('../components/Hero'));
const About = lazy(() => import('../components/About'));
const TrackTicker = lazy(() => import('../components/TrackTicker'));
const Experience = lazy(() => import('../components/Experience'));
const ResearchInterests = lazy(() => import('../components/ResearchInterests'));
const Publications = lazy(() => import('../components/Publications'));
const Projects = lazy(() => import('../components/Projects'));
const Education = lazy(() => import('../components/Education'));
const Skills = lazy(() => import('../components/Skills'));
const CompetitiveProgramming = lazy(() => import('../components/CompetitiveProgramming'));
const Contact = lazy(() => import('../components/Contact'));
import { TerminalProvider } from '../components/TerminalContext';
import TerminalOverlay from '../components/TerminalOverlay';

const Index = () => {
  return (
    <TerminalProvider>
      <div className="min-h-screen bg-background text-foreground">
        <TerminalOverlay />
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-background">
              <div className="animate-spin rounded-full h-9 w-9 border-2 border-primary/20 border-t-primary" />
            </div>
          }
        >
          <Header />
          <main>
            <Hero />
            <About />
            <TrackTicker />
            <Experience />
            <ResearchInterests />
            <Publications />
            <Projects />
            <Education />
            <Skills />
            <CompetitiveProgramming />
            <Contact />
          </main>
          <Footer />
        </Suspense>
      </div>
    </TerminalProvider>
  );
};

export default Index;
