import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExperienceAndCredentials from './components/ExperienceAndCredentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeView from './components/ResumeView';
import PortfolioAssistant from './components/PortfolioAssistant';
import AmbientBackground from './components/AmbientBackground';
import { CustomCursor } from './components/CustomCursor';
import {
  FloatingUtilities,
  ScrollProgressBar,
} from './components/ScrollProgressAndUtilities';
import { PERSONAL_INFO } from './data/portfolioData';

type AppView = 'portfolio' | 'resume';

function resolveInitialView(): AppView {
  if (typeof window === 'undefined') return 'portfolio';
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (window.location.hash === '#resume' || pathname.endsWith('/resume')) {
    return 'resume';
  }
  return 'portfolio';
}

function readSavedTheme(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved ? saved === 'dark' : true;
  } catch {
    return true;
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => readSavedTheme());
  const [view, setView] = useState<AppView>(() => resolveInitialView());
  const [showLoader, setShowLoader] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access restrictions
    }
  }, [isDark]);

  // Brief non-blocking initial page loading transition
  useEffect(() => {
    if (shouldReduceMotion) {
      setShowLoader(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setShowLoader(false);
    }, 420);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  // Listen to browser navigation (Back / Forward / Hash changes)
  useEffect(() => {
    const syncRoute = () => {
      setView(resolveInitialView());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const openResumePreview = () => {
    const basePath = window.location.pathname || '/';
    window.history.pushState({}, '', `${basePath}#resume`);
    setView('resume');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const returnToPortfolio = () => {
    const basePath = window.location.pathname || '/';
    window.history.pushState({}, '', basePath);
    setView('portfolio');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <ScrollProgressBar />

      {/* Brief Initial Page Loading Overlay */}
      <AnimatePresence>
        {showLoader && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            aria-hidden="true"
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#040610] text-white"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 flex items-center justify-center font-display text-lg font-bold text-slate-950 shadow-lg shadow-cyan-500/20">
                A
              </div>
              <p className="font-display text-sm font-medium tracking-wide text-slate-300">
                {PERSONAL_INFO.name}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {view === 'resume' ? (
        <ResumeView onBack={returnToPortfolio} />
      ) : (
        <div className="relative min-h-screen bg-slate-50 dark:bg-[#040610] text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-200">
          <AmbientBackground />

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-500 focus:text-slate-950 focus:font-semibold"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content" className="relative z-10 flex-1">
            <Hero isDark={isDark} onOpenResumePreview={openResumePreview} />
            <About />
            <Skills />
            <Projects />
            <ExperienceAndCredentials />
            <Contact />
          </main>

          <Footer onOpenResumePreview={openResumePreview} />
        </div>
      )}

      {view === 'portfolio' && (
        <>
          <FloatingUtilities
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
          />
          <PortfolioAssistant />
        </>
      )}
    </MotionConfig>
  );
}
