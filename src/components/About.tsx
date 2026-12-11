import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { INTEREST_AREAS, PERSONAL_INFO } from '../data/portfolioData';
import DownloadCVButton from './DownloadCVButton';
import { MagneticButton } from './CustomCursor';
import TiltCard from './TiltCard';

export default function About() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [enableParallax, setEnableParallax] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const orbParallaxY = useTransform(scrollYProgress, [0, 1], [35, -35]);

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

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-14 sm:py-20 lg:py-24 overflow-x-clip bg-[radial-gradient(ellipse_75%_60%_at_16%_42%,rgba(59,130,246,0.06),transparent_70%)] dark:bg-[radial-gradient(ellipse_75%_60%_at_16%_42%,rgba(37,99,235,0.12),transparent_72%)]"
    >
      <div aria-hidden="true" className="section-hairline" />
      <motion.div
        aria-hidden="true"
        style={enableParallax ? { y: orbParallaxY } : undefined}
        className="pointer-events-none absolute top-16 -right-12 w-[clamp(180px,32vw,340px)] h-[clamp(180px,32vw,340px)] rounded-full bg-gradient-to-bl from-cyan-400/10 via-blue-500/8 to-transparent dark:from-cyan-500/12 dark:via-violet-600/10 blur-3xl"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Narrative */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 min-w-0"
          >
            <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-cyan-300/90 tracking-wide">
              About Me
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.65rem, 3vw, 2.5rem)' }}
            >
              Bridging{' '}
              <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 dark:from-cyan-300 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
                intelligent systems
              </span>{' '}
              with thoughtful digital craft.
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                I am a {PERSONAL_INFO.year.toLowerCase()} B.Tech Information Technology student at{' '}
                <span className="text-slate-950 dark:text-white font-medium">{PERSONAL_INFO.college}</span> in{' '}
                {PERSONAL_INFO.location}, maintaining a{' '}
                <span className="text-blue-700 dark:text-cyan-300 font-semibold tabular-nums">
                  {PERSONAL_INFO.cgpa} CGPA
                </span>
                .
              </p>
              <p>
                My academic and hands-on focus spans Artificial Intelligence, Cybersecurity,
                Emerging Technologies, Web Development, and Video Editing — combining analytical
                engineering fundamentals with creative visual execution.
              </p>
            </div>

            <div className="mt-7">
              <MagneticButton strength={0.18} className="w-full min-[420px]:w-auto">
                <DownloadCVButton
                  variant="primary"
                  label="Download CV"
                  className="w-full min-[420px]:w-auto [&>button]:w-full min-[420px]:[&>button]:w-auto"
                />
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Focus Areas Grid */}
          <div className="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {INTEREST_AREAS.map((area, index) => (
              <motion.div
                key={area.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.38,
                  delay: shouldReduceMotion ? 0 : index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={index === INTEREST_AREAS.length - 1 ? 'sm:col-span-2' : ''}
              >
                <TiltCard
                  maxTilt={3.5}
                  className="glass-surface glass-surface-hover rounded-2xl p-5 sm:p-6"
                >
                  <article className="relative z-10">
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                      0{index + 1}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-slate-950 dark:text-white">
                      {area.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {area.detail}
                    </p>
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
