import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Terminal, Cpu, HardDrive, ShieldCheck, User } from 'lucide-react';

// Import Layout Elements
import { CustomCursor } from './components/CustomCursor';
import { BackgroundGrid } from './components/BackgroundGrid';

// Import Sections
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { EngineeringShowcase } from './sections/EngineeringShowcase';
import { Certifications } from './sections/Certifications';
import { GithubDashboard } from './sections/GithubDashboard';
import { Contact } from './sections/Contact';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadPercentage, setLoadPercentage] = useState(0);
  const [loadingStepText, setLoadingStepText] = useState('Initializing runtime environment...');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const steps = [
    { threshold: 15, text: 'Resolving Maven packages & Node modules...' },
    { threshold: 40, text: 'Instantiating Spring Boot security context...' },
    { threshold: 65, text: 'Mapping Hibernate entities to MySQL schema...' },
    { threshold: 85, text: 'Allocating Hikari database connections...' },
    { threshold: 98, text: 'Optimizing SQL query indices...' },
    { threshold: 100, text: 'Ready.' },
  ];

  useEffect(() => {
    if (!isLoading) return;

    const interval = setInterval(() => {
      setLoadPercentage((prev) => {
        const next = prev + Math.floor(Math.random() * 8) + 2;
        const boundedNext = Math.min(next, 100);

        const matchingStep = steps.find((s) => boundedNext <= s.threshold);
        if (matchingStep) {
          setLoadingStepText(matchingStep.text);
        }

        if (boundedNext === 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 600);
        }
        return boundedNext;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [isLoading]);

  const navItems = [
    { name: 'About', target: 'about' },
    { name: 'Skills', target: 'skills' },
    { name: 'Experience', target: 'experience' },
    { name: 'Projects', target: 'projects' },
    { name: 'Architecture', target: 'architecture' },
    { name: 'Certifications', target: 'certifications' },
    { name: 'GitHub', target: 'github' },
    { name: 'Contact', target: 'contact' },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      {!isLoading && (
        <motion.div 
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 origin-left z-50"
          style={{ scaleX }}
        />
      )}

      {/* Custom Global Cursor */}
      <CustomCursor />

      {/* Loading Screen Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 w-full h-full z-50 bg-slate-950 flex flex-col justify-center items-center px-6"
          >
            <div className="max-w-md w-full flex flex-col gap-6 relative">
              {/* Header */}
              <div className="flex items-center gap-2 mb-2 justify-center">
                <Terminal className="w-5 h-5 text-purple-400 animate-pulse" />
                <span className="text-xs font-mono font-bold text-slate-400 tracking-widest uppercase">
                  BOOT_SEQUENCE // PORTFOLIO
                </span>
              </div>

              {/* Progress Panel */}
              <div className="glass-panel p-6 rounded-lg border border-white/5 bg-slate-900/20 flex flex-col gap-4 shadow-xl">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-300 font-semibold truncate">{loadingStepText}</span>
                  <span className="text-purple-400 font-bold shrink-0">{loadPercentage}%</span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                    style={{ width: `${loadPercentage}%` }}
                    transition={{ type: 'tween' }}
                  />
                </div>
              </div>

              {/* System Info Grid */}
              <div className="grid grid-cols-3 gap-2.5 text-[9px] font-mono text-slate-400 uppercase text-center mt-2">
                <div className="p-2 border border-white/5 rounded bg-slate-900/40 flex flex-col items-center gap-1">
                  <Cpu className="w-3.5 h-3.5 text-purple-400" />
                  <span>v21.JVM_LTS</span>
                </div>
                <div className="p-2 border border-white/5 rounded bg-slate-900/40 flex flex-col items-center gap-1">
                  <HardDrive className="w-3.5 h-3.5 text-purple-400" />
                  <span>DB_ACTIVE</span>
                </div>
                <div className="p-2 border border-white/5 rounded bg-slate-900/40 flex flex-col items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
                  <span>SEC_VERIFIED</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main App Content */}
      {!isLoading && (
        <div className="relative min-h-screen flex flex-col">
          {/* Background Spotlight Layer */}
          <BackgroundGrid />

          {/* Sticky Header Navigation */}
          <header className="sticky top-0 left-0 w-full z-40 glass-panel border-b border-white/5 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
              {/* Logo */}
              <div 
                className="flex items-center gap-2 cursor-pointer font-bold text-white tracking-wide text-sm font-mono group"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <div className="p-1 rounded bg-purple-950/45 border border-purple-900/40 text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <User className="w-4 h-4" />
                </div>
                <span className="font-bold">K. KIRAN KUMAR</span>
              </div>

              {/* Desktop menu */}
              <nav className="hidden md:flex items-center gap-6">
                {navItems.map((item) => (
                  <button
                    key={item.target}
                    onClick={() => scrollToSection(item.target)}
                    className="text-xs font-mono text-slate-400 hover:text-white transition-colors cursor-pointer font-bold"
                  >
                    {item.name}
                  </button>
                ))}
              </nav>

              {/* Hamburger Button (Mobile) */}
              <button
                className="md:hidden p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white cursor-pointer bg-slate-900/60 shadow-sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile Dropdown Panel */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="md:hidden w-full bg-[#090d16] border-t border-white/5 overflow-hidden shadow-2xl"
                >
                  <nav className="flex flex-col p-4 gap-4">
                    {navItems.map((item) => (
                      <button
                        key={item.target}
                        onClick={() => scrollToSection(item.target)}
                        className="text-left py-2 px-3 text-xs font-mono text-slate-450 hover:text-purple-400 hover:bg-white/5 rounded transition-all cursor-pointer font-bold"
                      >
                        {item.name}
                      </button>
                    ))}
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>
          </header>

          {/* Section Wrappers */}
          <main className="flex-1">
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <EngineeringShowcase />
            <Certifications />
            <GithubDashboard />
            <Contact />
          </main>

          {/* Footer details */}
          <footer className="py-8 px-6 border-t border-white/5 text-center text-xs font-mono text-slate-550 font-bold">
            <p>&copy; {new Date().getFullYear()} Kamandula Kiran Kumar. Created using React, TypeScript &amp; TailwindCSS v4.</p>
          </footer>
        </div>
      )}
    </>
  );
}

export default App;
