import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowRight, FileText, Github, Linkedin, Mail, User } from 'lucide-react';
import { ANIMATED_ROLES, PERSONAL_INFO } from '../data/portfolioData';
import HeroParticles from './HeroParticles';
import { MagneticButton } from './CustomCursor';
import DownloadCVButton from './DownloadCVButton';
import TiltCard from './TiltCard';
import bundledPortraitFallback from '../assets/images/profile_portrait.jpeg?inline';

const NAME_WORDS = PERSONAL_INFO.name.split(' ');

export default function Hero({
  isDark,
  onOpenResumePreview,
}: {
  isDark: boolean;
  onOpenResumePreview: () => void;
}) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [portraitSrc, setPortraitSrc] = useState(PERSONAL_INFO.portraitImage);
  const [imgError, setImgError] = useState(false);
  const [enableParallax, setEnableParallax] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const heroGlowY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const heroWaveY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const heroRingsY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      setEnableParallax(false);
      return;
    }
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setEnableParallax(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [shouldReduceMotion]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ANIMATED_ROLES.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-20 overflow-hidden"
    >
      {/* Interactive Particles, Stars & Subtle Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-architectural opacity-75"
      />
      <HeroParticles isDark={isDark} />

      {/* Soft Blurred Spotlight Glow Behind Hero Content & Portrait with Scroll Parallax */}
      <motion.div
        aria-hidden="true"
        style={enableParallax ? { y: heroGlowY } : undefined}
        animate={
          shouldReduceMotion
            ? undefined
            : { opacity: [0.68, 0.94, 0.68], scale: [1, 1.05, 1] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[clamp(300px,85vw,980px)] h-[clamp(260px,42vw,440px)] rounded-full bg-gradient-to-r from-violet-500/16 via-blue-500/18 to-cyan-400/18 dark:from-violet-600/24 dark:via-blue-600/22 dark:to-cyan-500/24 blur-3xl"
      />

      <motion.div
        aria-hidden="true"
        style={enableParallax ? { y: heroGlowY } : undefined}
        className="pointer-events-none absolute top-[18%] left-[4%] lg:left-[8%] w-[clamp(180px,36vw,380px)] h-[clamp(180px,36vw,380px)] rounded-full bg-gradient-to-br from-blue-500/12 via-cyan-400/10 to-transparent dark:from-blue-500/16 dark:via-cyan-400/14 blur-3xl"
      />

      <motion.div
        aria-hidden="true"
        style={enableParallax ? { y: heroGlowY } : undefined}
        className="pointer-events-none absolute top-[14%] right-[4%] lg:right-[7%] w-[clamp(190px,38vw,420px)] h-[clamp(190px,38vw,420px)] rounded-full bg-gradient-to-bl from-violet-500/14 via-indigo-500/12 to-transparent dark:from-violet-600/22 dark:via-cyan-500/14 blur-3xl"
      />

      {/* Subtle Abstract Flowing Wave Contour */}
      <motion.svg
        aria-hidden="true"
        style={enableParallax ? { y: heroWaveY } : undefined}
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-36 sm:h-48 lg:h-56 opacity-50 dark:opacity-65"
      >
        <defs>
          <linearGradient id="heroWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(34, 211, 238, 0)" />
            <stop offset="28%" stopColor="rgba(34, 211, 238, 0.28)" />
            <stop offset="62%" stopColor="rgba(59, 130, 246, 0.26)" />
            <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
          </linearGradient>
          <linearGradient id="heroWaveFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0.06)" />
            <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
          </linearGradient>
        </defs>
        <path
          d="M0,160 C280,84 560,236 860,148 C1100,80 1280,176 1440,124 L1440,280 L0,280 Z"
          fill="url(#heroWaveFill)"
        />
        <path
          d="M0,160 C280,84 560,236 860,148 C1100,80 1280,176 1440,124"
          fill="none"
          stroke="url(#heroWaveStroke)"
          strokeWidth="1.5"
        />
      </motion.svg>

      {/* Moving Abstract Tech Orbital Rings */}
      <motion.div
        aria-hidden="true"
        style={enableParallax ? { y: heroRingsY } : undefined}
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none hidden md:block absolute top-20 right-[8%] w-72 h-72 rounded-full border border-dashed border-blue-500/15 dark:border-cyan-400/14"
      />
      <motion.div
        aria-hidden="true"
        style={enableParallax ? { y: heroRingsY } : undefined}
        animate={shouldReduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none hidden lg:block absolute bottom-12 left-[4%] w-56 h-56 rounded-full border border-violet-500/15 dark:border-violet-400/12"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Introduction */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 min-w-0 flex flex-col justify-center"
          >
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: shouldReduceMotion ? 0 : 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-medium tracking-wide text-blue-700 dark:text-cyan-300/90 mb-4 leading-relaxed"
            >
              <span>{PERSONAL_INFO.role}</span>
              <span className="mx-2 text-slate-400 dark:text-slate-500" aria-hidden="true">·</span>
              <span className="text-slate-600 dark:text-slate-300">{PERSONAL_INFO.college}</span>
            </motion.p>

            {/* Masked Word Text Reveal + Subtle Ambient Glow on Name */}
            <h1
              className="font-display font-bold tracking-tight text-slate-950 dark:text-white leading-[1.08] [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.9rem, 4.4vw, 3.85rem)' }}
            >
              <span className="inline-block overflow-hidden align-bottom pb-1">
                <motion.span
                  initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block"
                >
                  Hi, I&apos;m
                </motion.span>
              </span>{' '}
              <span className="hero-text-glow inline-flex flex-wrap gap-x-[0.26em] align-bottom">
                {NAME_WORDS.map((word, index) => (
                  <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom pb-1">
                    <motion.span
                      initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.48,
                        delay: shouldReduceMotion ? 0 : 0.1 + index * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 dark:from-cyan-300 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent"
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            {/* Animated Role Switcher */}
            <div className="mt-4 sm:mt-5 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 min-h-[2.25rem]">
              <span className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-medium">
                Exploring as
              </span>
              <div className="relative inline-flex items-center min-w-[190px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ANIMATED_ROLES[roleIndex]}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="text-lg sm:text-xl font-semibold bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 dark:from-cyan-300 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent"
                  >
                    {ANIMATED_ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 sm:mt-5 text-slate-700 dark:text-slate-300 leading-relaxed max-w-2xl"
              style={{ fontSize: 'clamp(1rem, 1.5vw, 1.1875rem)' }}
            >
              {PERSONAL_INFO.tagline}
            </motion.p>

            {/* Primary, Secondary, and Resume Actions */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 sm:mt-8 flex flex-col min-[420px]:flex-row min-[420px]:flex-wrap items-stretch min-[420px]:items-center gap-3 sm:gap-3.5"
            >
              <MagneticButton className="w-full min-[420px]:w-auto">
                <motion.a
                  href="#projects"
                  whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  className="btn-gradient-flow group w-full min-[420px]:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 shadow-lg shadow-blue-900/25 hover:shadow-[0_14px_30px_-6px_rgba(37,99,235,0.5)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </motion.a>
              </MagneticButton>

              <MagneticButton strength={0.18} className="w-full min-[420px]:w-auto">
                <DownloadCVButton variant="glass" label="Download CV" className="w-full min-[420px]:w-auto [&>button]:w-full min-[420px]:[&>button]:w-auto" />
              </MagneticButton>

              <motion.button
                type="button"
                onClick={onOpenResumePreview}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                className="w-full min-[420px]:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-xl text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200 glass-surface hover:border-violet-500/45 dark:hover:border-violet-400/45 hover:shadow-md transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
              >
                <FileText className="w-4 h-4 text-violet-600 dark:text-violet-300 shrink-0" aria-hidden="true" />
                <span>Preview CV</span>
              </motion.button>

              <motion.a
                href="#contact"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                className="w-full min-[420px]:w-auto inline-flex items-center justify-center min-h-[46px] px-5 py-3 rounded-xl text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-100 hover:text-blue-700 dark:hover:text-cyan-300 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
              >
                Contact Me
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: shouldReduceMotion ? 0 : 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3"
            >
              <motion.a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ananthika V R on LinkedIn"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg glass-surface text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-blue-500/40 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-500"
              >
                <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                <span>LinkedIn</span>
              </motion.a>

              <motion.a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ananthika V R on GitHub"
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg glass-surface text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-violet-500/40 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-500"
              >
                <Github className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" aria-hidden="true" />
                <span>GitHub</span>
              </motion.a>

              <motion.a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label={`Email ${PERSONAL_INFO.email}`}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                className="max-w-full inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg glass-surface text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-cyan-500/40 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-500"
              >
                <Mail className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                <span className="truncate">{PERSONAL_INFO.email}</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Column: Vertical Oval Portrait Frame with Gentle Floating Animation */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.48, delay: shouldReduceMotion ? 0 : 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 min-w-0 flex items-center justify-center"
          >
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, -8, 0] }
              }
              transition={{
                duration: 5.8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ aspectRatio: '4 / 5' }}
              className="group relative w-[clamp(205px,56vw,275px)] sm:w-[clamp(250px,38vw,310px)] lg:w-[clamp(280px,26vw,380px)] max-w-full rounded-[50%] p-[2.5px] bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 shadow-[0_20px_50px_-14px_rgba(15,23,42,0.5),0_0_28px_rgba(34,211,238,0.22),0_0_44px_rgba(139,92,246,0.2)]"
            >
              {/* Subtle Outer Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -z-10 rounded-[50%] bg-gradient-to-tr from-cyan-400/25 via-blue-500/15 to-violet-500/30 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-300"
              />

              <div className="relative w-full h-full rounded-[50%] overflow-hidden bg-slate-200 dark:bg-[#0a1024]">
                {!imgError ? (
                  <img
                    src={portraitSrc}
                    alt="Portrait of Ananthika V R"
                    referrerPolicy="no-referrer"
                    onError={() => {
                      if (portraitSrc !== bundledPortraitFallback) {
                        setPortraitSrc(bundledPortraitFallback);
                      } else {
                        setImgError(true);
                      }
                    }}
                    className="w-full h-full object-cover object-[50%_20%] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] motion-reduce:group-hover:scale-100"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3 p-6 bg-gradient-to-br from-slate-200 via-slate-100 to-blue-100 dark:from-[#0b132b] dark:via-[#090d1f] dark:to-[#130f2b] text-center">
                    <User className="w-12 h-12 text-blue-600 dark:text-cyan-400/80" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {PERSONAL_INFO.name}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{PERSONAL_INFO.role}</p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/20 dark:from-[#050711]/35 via-transparent to-transparent"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Full-Width Key Academic Profile Strip below the split */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <TiltCard maxTilt={3.5} className="glass-surface glass-surface-hover rounded-xl px-5 py-4">
            <p className="relative z-10 text-xs font-medium text-slate-500 dark:text-slate-400">Academic Standing</p>
            <p className="relative z-10 mt-1 font-display text-xl sm:text-2xl font-semibold text-slate-950 dark:text-white tabular-nums">
              {PERSONAL_INFO.cgpa} CGPA
            </p>
          </TiltCard>

          <TiltCard maxTilt={3.5} className="glass-surface glass-surface-hover rounded-xl px-5 py-4">
            <p className="relative z-10 text-xs font-medium text-slate-500 dark:text-slate-400">Program</p>
            <p className="relative z-10 mt-1 font-display text-lg sm:text-xl font-semibold text-slate-950 dark:text-white">
              {PERSONAL_INFO.year} B.Tech IT
            </p>
          </TiltCard>

          <TiltCard maxTilt={3.5} className="glass-surface glass-surface-hover rounded-xl px-5 py-4">
            <p className="relative z-10 text-xs font-medium text-slate-500 dark:text-slate-400">Institution</p>
            <p className="relative z-10 mt-1 font-display text-base sm:text-lg font-semibold text-slate-950 dark:text-white leading-snug">
              {PERSONAL_INFO.college}
            </p>
          </TiltCard>

          <TiltCard maxTilt={3.5} className="glass-surface glass-surface-hover rounded-xl px-5 py-4">
            <p className="relative z-10 text-xs font-medium text-slate-500 dark:text-slate-400">Location</p>
            <p className="relative z-10 mt-1 font-display text-lg sm:text-xl font-semibold text-slate-950 dark:text-white">
              {PERSONAL_INFO.location}
            </p>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
