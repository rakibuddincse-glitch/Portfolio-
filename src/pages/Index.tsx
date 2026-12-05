import { Suspense, lazy } from 'react';
const Header = lazy(() => import('../components/Header'));
const Hero = lazy(() => import('../components/Hero'));
const About = lazy(() => import('../components/About'));
const TrackTicker = lazy(() => import('../components/TrackTicker'));
const ResearchInterests = lazy(() => import('../components/ResearchInterests'));
const ResearchProjects = lazy(() => import('../components/ResearchProjects'));
const Publications = lazy(() => import('../components/Publications'));
const EngineeringWork = lazy(() => import('../components/EngineeringWork'));
const CompetitiveProgramming = lazy(() => import('../components/CompetitiveProgramming'));
const Education = lazy(() => import('../components/Education'));
const Skills = lazy(() => import('../components/Skills'));
const Contact = lazy(() => import('../components/Contact'));
const Footer = lazy(() => import('../components/Footer'));
import { TerminalProvider } from '../components/TerminalContext';
import TerminalOverlay from '../components/TerminalOverlay';

const Index = () => {
  return (
    <TerminalProvider>
      <div className="min-h-screen bg-background">
        <TerminalOverlay />
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div></div>}>
          <Header />
          <main>
            <Hero />
            <About />
            <TrackTicker />
            <ResearchInterests />
            <ResearchProjects />
            <Publications />
            <EngineeringWork />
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
