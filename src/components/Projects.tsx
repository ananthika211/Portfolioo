import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Bus,
  CheckCircle2,
  Languages,
  X,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategoryFilter,
  type ProjectItem,
} from '../data/portfolioData';
import TiltCard from './TiltCard';

function ProjectIcon({ projectId }: { projectId: string }) {
  const cls = 'w-5 h-5 sm:w-6 sm:h-6 text-blue-600 dark:text-cyan-300 shrink-0';
  if (projectId === 'routeiq') return <Bus className={cls} aria-hidden="true" />;
  if (projectId === 'faq-chatbot') return <Bot className={cls} aria-hidden="true" />;
  return <Languages className={cls} aria-hidden="true" />;
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryFilter>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [enableParallax, setEnableParallax] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const orbTopY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const waveShiftY = useTransform(scrollYProgress, [0, 1], [20, -20]);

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

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const selectedIndex = selectedProjectId
    ? PROJECTS.findIndex((p) => p.id === selectedProjectId)
    : -1;
  const selectedProject: ProjectItem | null =
    selectedIndex >= 0 ? PROJECTS[selectedIndex] : null;

  const handleCycleProject = (direction: -1 | 1) => {
    if (selectedIndex < 0) return;
    const nextIndex = (selectedIndex + direction + PROJECTS.length) % PROJECTS.length;
    setSelectedProjectId(PROJECTS[nextIndex].id);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!selectedProjectId) return;
      if (event.key === 'Escape') {
        setSelectedProjectId(null);
      } else if (event.key === 'ArrowRight') {
        handleCycleProject(1);
      } else if (event.key === 'ArrowLeft') {
        handleCycleProject(-1);
      }
    };
    if (selectedProjectId) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  });

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-14 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div aria-hidden="true" className="section-hairline" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-architectural opacity-45" />
      <motion.div
        aria-hidden="true"
        style={enableParallax ? { y: orbTopY } : undefined}
        className="pointer-events-none absolute -top-12 right-[6%] w-[clamp(200px,38vw,380px)] h-[clamp(200px,38vw,380px)] rounded-full bg-gradient-to-br from-blue-500/10 via-violet-500/10 to-transparent dark:from-cyan-500/14 dark:via-violet-500/14 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        style={enableParallax ? { y: orbBottomY } : undefined}
        className="pointer-events-none absolute bottom-10 left-[4%] w-[clamp(180px,34vw,340px)] h-[clamp(180px,34vw,340px)] rounded-full bg-gradient-to-tr from-cyan-400/8 via-indigo-500/8 to-transparent dark:from-blue-600/12 dark:via-violet-600/12 blur-3xl"
      />
      <motion.svg
        aria-hidden="true"
        style={enableParallax ? { y: waveShiftY } : undefined}
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-24 sm:h-32 opacity-40 dark:opacity-55"
      >
        <defs>
          <linearGradient id="projectsWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(139, 92, 246, 0)" />
            <stop offset="45%" stopColor="rgba(59, 130, 246, 0.22)" />
            <stop offset="75%" stopColor="rgba(34, 211, 238, 0.2)" />
            <stop offset="100%" stopColor="rgba(34, 211, 238, 0)" />
          </linearGradient>
        </defs>
        <path
          d="M0,120 C360,40 720,180 1080,96 C1260,54 1360,104 1440,88"
          fill="none"
          stroke="url(#projectsWaveGrad)"
          strokeWidth="1.25"
        />
      </motion.svg>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-cyan-300/90 tracking-wide">
              Interactive Project Explorer
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.65rem, 3vw, 2.5rem)' }}
            >
              Applied AI systems built for{' '}
              <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 dark:from-cyan-300 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
                real-world utility
              </span>
              .
            </h2>
          </div>

          {/* Project Category Filters */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl glass-surface self-start lg:self-auto max-w-full"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] px-3 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-violet-500/20 text-blue-900 dark:text-white border border-blue-500/35 dark:border-cyan-400/35'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/[0.04] border border-transparent'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Clean Responsive Showcase Grid with Staggered Reveal, Tilt & Hover Glow */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {filteredProjects.map((project, index) => {
            const isFeatured = Boolean(project.featured && activeCategory === 'All');
            return (
              <motion.div
                key={project.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.44,
                  delay: shouldReduceMotion ? 0 : index * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={
                  isFeatured
                    ? 'md:col-span-2 lg:col-span-12'
                    : 'md:col-span-1 lg:col-span-6'
                }
              >
                <TiltCard
                  maxTilt={3.5}
                  dataCursorGlow
                  className="project-card-glow relative overflow-hidden min-w-0 glass-surface rounded-2xl p-5 sm:p-7 lg:p-8 flex flex-col justify-between"
                >
                  <article className="relative z-10 flex flex-col justify-between h-full">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none -mt-5 sm:-mt-7 lg:-mt-8 -mx-5 sm:-mx-7 lg:-mx-8 mb-5 sm:mb-7 h-[2px] bg-gradient-to-r from-cyan-400/75 via-blue-500/75 to-violet-500/75"
                    />
                    <div
                      className={
                        isFeatured
                          ? 'grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start'
                          : 'flex flex-col'
                      }
                    >
                      {/* Project Overview */}
                      <div className={isFeatured ? 'lg:col-span-6' : ''}>
                        <div className="flex items-center gap-3.5">
                          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/15 via-blue-500/15 to-violet-500/15 border border-blue-500/25 dark:border-cyan-400/25 flex items-center justify-center shrink-0">
                            <ProjectIcon projectId={project.id} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-blue-700 dark:text-cyan-300 truncate">
                              {project.category}
                            </p>
                            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white leading-tight">
                              {project.title}
                            </h3>
                          </div>
                        </div>

                        {project.subtitle && (
                          <p className="mt-3 text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200">
                            {project.subtitle}
                          </p>
                        )}

                        <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      {/* Capabilities List */}
                      <div className={isFeatured ? 'lg:col-span-6' : 'mt-5'}>
                        <p className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400 mb-3">
                          Key Capabilities
                        </p>
                        <ul
                          className={`grid gap-2.5 text-sm text-slate-700 dark:text-slate-300 ${
                            isFeatured ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                          }`}
                        >
                          {project.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2.5">
                              <CheckCircle2
                                className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div
                      className={`mt-6 pt-5 border-t border-slate-200 dark:border-white/[0.08] flex flex-col gap-4 ${
                        isFeatured
                          ? 'sm:flex-row sm:items-center sm:justify-between'
                          : 'xl:flex-row xl:items-center xl:justify-between'
                      }`}
                    >
                      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                        {project.technologies.join(' · ')}
                      </p>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <motion.button
                          type="button"
                          onClick={() => setSelectedProjectId(project.id)}
                          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                          className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-900 dark:text-white bg-slate-200/70 dark:bg-white/[0.07] hover:bg-slate-300/70 dark:hover:bg-white/[0.12] border border-slate-300/80 dark:border-white/[0.12] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-500"
                        >
                          Project Details
                        </motion.button>

                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                          whileHover={shouldReduceMotion ? undefined : { y: -1 }}
                          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                          className="btn-gradient-flow inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 shadow-md shadow-blue-900/20 hover:shadow-[0_10px_24px_-6px_rgba(37,99,235,0.45)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-500"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </motion.a>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Detailed Project Explorer Modal (No Pictures) */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 dark:bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedProjectId(null)}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-2xl glass-surface bg-white dark:bg-[#080d1e]/95 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProjectId(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 dark:bg-white/[0.06] text-slate-800 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white border border-slate-300 dark:border-white/[0.14] transition-colors focus-visible:outline-2 focus-visible:outline-cyan-500"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedProject.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -14 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="p-5 sm:p-8"
                >
                  <div className="flex items-center gap-3.5 pr-14">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 via-blue-500/20 to-violet-500/20 border border-blue-500/30 dark:border-cyan-400/30 flex items-center justify-center shrink-0">
                      <ProjectIcon projectId={selectedProject.id} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-blue-700 dark:text-cyan-300">
                        <span>{selectedProject.category}</span>
                        <span className="mx-2 text-slate-400 dark:text-slate-500" aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                          {selectedIndex + 1} / {PROJECTS.length}
                        </span>
                      </p>
                      <h3
                        id="project-modal-title"
                        className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white"
                      >
                        {selectedProject.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-3 text-sm sm:text-base text-slate-700 dark:text-slate-200 font-medium">
                    {selectedProject.subtitle}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedProject.summary}
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl p-4 bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08]">
                      <h4 className="text-xs font-semibold text-blue-700 dark:text-cyan-300">
                        Problem Statement
                      </h4>
                      <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {selectedProject.problemStatement}
                      </p>
                    </div>

                    <div className="rounded-xl p-4 bg-slate-100/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08]">
                      <h4 className="text-xs font-semibold text-violet-700 dark:text-violet-300">
                        Solution
                      </h4>
                      <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {selectedProject.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                      Key Capabilities
                    </h4>
                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                      {selectedProject.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Technologies: {selectedProject.technologies.join(' · ')}
                  </p>

                  <div className="mt-6 pt-5 border-t border-slate-200 dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCycleProject(-1)}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 glass-surface hover:border-blue-500/40 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-500"
                      >
                        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                        <span>Previous</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCycleProject(1)}
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 glass-surface hover:border-blue-500/40 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-500"
                      >
                        <span>Next</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gradient-flow inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-cyan-500"
                      >
                        <span>Visit GitHub</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
