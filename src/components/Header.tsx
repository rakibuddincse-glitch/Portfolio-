import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, BrainCircuit, Github, Linkedin, Terminal as TerminalIcon } from 'lucide-react';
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
      setScrolled(scrollY > 36);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      setScrollProgress(progress);

      const sections = document.querySelectorAll('section[id]');
      let current = '';

      sections.forEach((section) => {
        const sectionElement = section as HTMLElement;
        const sectionTop = sectionElement.offsetTop - 120;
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
      behavior: 'smooth',
    });
  };

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Research', href: '#research-interests' },
    { name: 'Publications', href: '#publications' },
    { name: 'Projects', href: '#projects' },
    { name: 'Academics', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <div className="fixed top-0 left-0 w-full h-[2px] bg-border/30 z-[60]">
        <div
          className="h-full bg-primary transition-all duration-200 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        ref={headerRef}
        className={`fixed top-0 w-full z-50 transition-all duration-300 font-sans ${
          scrolled
            ? 'bg-background/90 backdrop-blur-md border-b border-border'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex justify-between items-center py-4">
            {/* Brand */}
            <a
              href="#"
              className="flex items-center gap-3 group"
              onClick={(e) => {
                e.preventDefault();
                if (location.pathname !== '/') {
                  navigate('/');
                  return;
                }
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/25 flex items-center justify-center text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <BrainCircuit className="h-4 w-4" />
              </div>
              <div>
                <span className="font-display text-sm font-semibold text-foreground tracking-wide block leading-none">
                  Rakib Uddin
                </span>
                <span className="text-[11px] text-muted-foreground font-mono hidden sm:block mt-1">
                  AI Researcher &amp; Engineer
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6" role="navigation">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                    }}
                    className={`text-xs font-mono tracking-wide transition-colors relative py-1 ${
                      isActive
                        ? 'text-primary font-medium'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-primary rounded-full" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Controls & CTA */}
            <div className="hidden lg:flex items-center gap-2.5">
              <ThemeToggle />
              <button
                onClick={toggleTerminal}
                className="w-9 h-9 rounded-lg border border-border/60 bg-surface/70 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                aria-label="Toggle terminal mode"
                title="Open Terminal Mode"
              >
                <TerminalIcon className="h-4 w-4" />
              </button>
              <a
                href="https://github.com/MDrakib-uddin"
                className="w-9 h-9 rounded-lg border border-border/60 bg-surface/70 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <Github className="h-4 w-4" />
              </a>

              <button
                className="ml-2 text-xs font-mono font-medium text-primary-foreground bg-primary px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                onClick={() => scrollToSection('#contact')}
              >
                Contact
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <ThemeToggle />
              <button
                className="w-9 h-9 rounded-lg border border-border bg-surface flex items-center justify-center text-foreground"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden fixed inset-0 top-[65px] bg-background/95 backdrop-blur-xl z-50 border-t border-border">
              <nav className="flex flex-col p-6 h-full overflow-y-auto">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="py-3.5 border-b border-border text-sm font-mono text-muted-foreground hover:text-primary transition-colors flex items-center justify-between"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.href);
                      setIsMenuOpen(false);
                    }}
                  >
                    <span>{item.name}</span>
                    <span className="text-xs opacity-60">→</span>
                  </a>
                ))}

                <div className="flex items-center gap-3 pt-6 mt-auto mb-6">
                  <button
                    onClick={() => {
                      toggleTerminal();
                      setIsMenuOpen(false);
                    }}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-border text-xs font-mono text-muted-foreground hover:text-foreground"
                    aria-label="Toggle terminal mode"
                  >
                    <TerminalIcon className="h-4 w-4" />
                    Terminal
                  </button>
                  <a
                    href="https://github.com/MDrakib-uddin"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground"
                    aria-label="GitHub"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/rakib-uddin-4050381b4/"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>

                <button
                  className="w-full text-sm font-mono font-medium text-primary-foreground bg-primary rounded-lg py-3.5 hover:opacity-90 transition-opacity"
                  onClick={() => {
                    scrollToSection('#contact');
                    setIsMenuOpen(false);
                  }}
                >
                  Get in Touch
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
