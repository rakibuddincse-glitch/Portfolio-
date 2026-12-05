import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Brain, Github, Linkedin, Terminal as TerminalIcon } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useTerminal } from './TerminalContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const { toggleTerminal } = useTerminal();
  const navigate = useNavigate();
  const location = useLocation();

  // Section anchors only exist on the home page. When the header is rendered on
  // /projects or /work/:slug, route back to the home page with the hash so the
  // section is there to scroll to. Lazy sections may mount after the route
  // change, so retry briefly before giving up.
  useEffect(() => {
    if (!location.hash) return;
    let attempts = 0;
    let cancelled = false;
    let timer = 0;

    const tryScroll = () => {
      if (cancelled) return;
      const target = document.querySelector(location.hash) as HTMLElement | null;
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (attempts < 12) {
        attempts += 1;
        timer = window.setTimeout(tryScroll, 100);
      }
    };

    tryScroll();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [location.hash, location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 50);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollY / docHeight) * 100;
      setScrollProgress(progress);

      const sections = document.querySelectorAll('section[id]');
      let current = '';

      sections.forEach((section) => {
        const sectionElement = section as HTMLElement;
        const sectionTop = sectionElement.offsetTop - 100;
        const sectionHeight = sectionElement.offsetHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          current = section.getAttribute('id') || '';
        }
      });

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href) as HTMLElement | null;
    if (!element) {
      navigate(`/${href}`);
      return;
    }
    const headerHeight = headerRef.current?.offsetHeight || 0;
    const elementPosition = element.offsetTop - headerHeight;

    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  };

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Research', href: '#research-interests' },
    { name: 'Experiments', href: '#research-projects' },
    { name: 'Publications', href: '#publications' },
    { name: 'Engineering', href: '#engineering-work' },
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <div className="fixed top-0 left-0 w-full h-[2px] bg-white/10 z-[60]">
        <div
          className="h-full bg-white transition-all duration-300 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        ref={headerRef}
        className={`fixed top-0 w-full z-50 transition-all duration-500 font-sans ${scrolled
          ? 'bg-black/90 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex justify-between items-center py-4 sm:py-6">
            
            {/* Logo */}
            <a
              href="#"
              className="flex items-center space-x-3 group"
              onClick={(e) => {
                e.preventDefault();
                if (location.pathname !== '/') {
                  navigate('/');
                  return;
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="w-8 h-8 bg-white flex items-center justify-center text-black">
                <Brain className="h-5 w-5" />
              </div>
              <div>
                <span className="text-sm font-semibold text-white tracking-widest uppercase">
                  Rakib Uddin
                </span>
                <div className="text-[10px] text-zinc-500 font-mono hidden sm:block">
                  Researcher · Engineer
                </div>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-3 xl:space-x-4" role="navigation">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className={`text-[11px] font-mono tracking-wide transition-colors duration-300 relative group ${activeSection === item.href.slice(1)
                    ? 'text-white'
                    : 'text-zinc-500 hover:text-white'
                    }`}
                >
                  {item.name}
                  {activeSection === item.href.slice(1) && (
                    <span className="absolute -bottom-2 left-0 w-full h-[1px] bg-white" />
                  )}
                </a>
              ))}
            </nav>

            {/* Social Links & CTA */}
            <div className="hidden lg:flex items-center space-x-6">
              
              <div className="flex items-center space-x-4 border-r border-white/20 pr-6">
                <ThemeToggle />
                <button
                  onClick={toggleTerminal}
                  className="text-zinc-500 hover:text-white transition-colors"
                  aria-label="Toggle terminal mode"
                >
                  <TerminalIcon className="h-4 w-4" />
                </button>
                <a href="https://github.com/MDrakib-uddin" className="text-zinc-500 hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                </a>
              </div>

              <button
                className="text-xs font-mono text-black bg-white px-4 py-2 hover:bg-zinc-200 transition-colors"
                onClick={() => scrollToSection('#contact')}
              >
                Let's Talk
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden fixed inset-0 top-[73px] bg-black z-50 border-t border-white/10">
              <nav className="flex flex-col p-6 h-full">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="py-4 border-b border-white/10 text-sm font-mono text-zinc-400 hover:text-white transition-colors"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                      setIsMenuOpen(false);
                    }}
                  >
                    {item.name}
                  </a>
                ))}

                <div className="flex items-center gap-6 pt-8 mt-auto mb-8">
                  <ThemeToggle />
                  <button onClick={() => { toggleTerminal(); setIsMenuOpen(false); }} className="text-zinc-400 hover:text-white" aria-label="Toggle terminal mode"><TerminalIcon className="h-5 w-5" /></button>
                  <a href="https://github.com/MDrakib-uddin" className="text-zinc-400 hover:text-white"><Github className="h-5 w-5" /></a>
                  <a href="https://www.linkedin.com/in/rakib-uddin-4050381b4/" className="text-zinc-400 hover:text-white"><Linkedin className="h-5 w-5" /></a>
                </div>

                <button
                  className="w-full text-sm font-mono text-black bg-white py-4 hover:bg-zinc-200 transition-colors"
                  onClick={() => {
                    scrollToSection('#contact');
                    setIsMenuOpen(false);
                  }}
                >
                  Let's Talk
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;