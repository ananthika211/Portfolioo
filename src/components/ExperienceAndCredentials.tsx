import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENT_CATEGORIES,
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EXPERIENCES,
  JOURNEY_MILESTONES,
  type AchievementCategoryFilter,
  type AchievementItem,
  type CertificationItem,
  type JourneyMilestone,
} from '../data/portfolioData';
import TiltCard from './TiltCard';

type ModalItem =
  | { kind: 'achievement'; data: AchievementItem }
  | { kind: 'certification'; data: CertificationItem };

function MilestoneIcon({ stage }: { stage: JourneyMilestone['stage'] }) {
  const cls = 'w-4 h-4 text-blue-600 dark:text-cyan-300 shrink-0';
  switch (stage) {
    case 'Academic':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'Certifications':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'Internship':
      return <Briefcase className={cls} aria-hidden="true" />;
    case 'Projects':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'Hackathons':
      return <Trophy className={cls} aria-hidden="true" />;
  }
}

export default function ExperienceAndCredentials() {
  const [journeyFilter, setJourneyFilter] = useState<'All' | JourneyMilestone['stage']>('All');
  const [achievementFilter, setAchievementFilter] = useState<AchievementCategoryFilter>('All');
  const [activeModal, setActiveModal] = useState<ModalItem | null>(null);
  const [enableParallax, setEnableParallax] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const expSectionRef = useRef<HTMLElement>(null);
  const certSectionRef = useRef<HTMLElement>(null);
  const achSectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress: expScroll } = useScroll({
    target: expSectionRef,
    offset: ['start end', 'end start'],
  });
  const expOrbY = useTransform(expScroll, [0, 1], [32, -32]);

  const { scrollYProgress: certScroll } = useScroll({
    target: certSectionRef,
    offset: ['start end', 'end start'],
  });
  const certOrbY = useTransform(certScroll, [0, 1], [28, -28]);

  const { scrollYProgress: achScroll } = useScroll({
    target: achSectionRef,
    offset: ['start end', 'end start'],
  });
  const achOrbY = useTransform(achScroll, [0, 1], [-28, 28]);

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

  const visibleMilestones =
    journeyFilter === 'All'
      ? JOURNEY_MILESTONES
      : JOURNEY_MILESTONES.filter((m) => m.stage === journeyFilter);

  const visibleAchievements =
    achievementFilter === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.category === achievementFilter);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveModal(null);
      }
    };
    if (activeModal) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeModal]);

  return (
    <>
      {/* Experience & Animated Journey Timeline */}
      <section
        ref={expSectionRef}
        id="experience"
        className="relative py-14 sm:py-20 lg:py-24 overflow-x-clip bg-[radial-gradient(ellipse_68%_55%_at_76%_45%,rgba(59,130,246,0.06),transparent_72%)] dark:bg-[radial-gradient(ellipse_68%_55%_at_76%_45%,rgba(34,211,238,0.09),transparent_72%)]"
      >
        <div aria-hidden="true" className="section-hairline" />
        <motion.div
          aria-hidden="true"
          style={enableParallax ? { y: expOrbY } : undefined}
          className="pointer-events-none absolute top-24 left-[4%] w-[clamp(180px,30vw,320px)] h-[clamp(180px,30vw,320px)] rounded-full bg-gradient-to-br from-indigo-500/10 via-blue-500/8 to-transparent dark:from-violet-600/14 dark:via-blue-600/10 blur-3xl"
        />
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
                Experience &amp; Journey Timeline
              </p>
              <h2
                className="mt-2 font-display font-bold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.65rem, 3vw, 2.5rem)' }}
              >
                From academic foundations to{' '}
                <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 dark:from-cyan-300 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
                  AI internship &amp; hackathons
                </span>
                .
              </h2>
            </div>

            {/* Journey Stage Filter */}
            <div
              role="tablist"
              aria-label="Filter journey timeline"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl glass-surface self-start lg:self-auto max-w-full"
            >
              {(['All', 'Academic', 'Certifications', 'Internship', 'Projects', 'Hackathons'] as const).map(
                (stage) => {
                  const isActive = journeyFilter === stage;
                  return (
                    <button
                      key={stage}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setJourneyFilter(stage)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                        isActive
                          ? 'bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-violet-500/20 text-blue-900 dark:text-white border border-blue-500/35 dark:border-cyan-400/35'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-white/[0.04] border border-transparent'
                      }`}
                    >
                      {stage}
                    </button>
                  );
                }
              )}
            </div>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Highlighted Internship Card */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 min-w-0"
            >
              {EXPERIENCES.map((exp) => (
                <TiltCard
                  key={exp.id}
                  maxTilt={3.5}
                  className="glass-surface glass-surface-hover rounded-2xl p-5 sm:p-7"
                >
                  <article className="relative z-10">
                    <p className="text-xs font-medium text-blue-700 dark:text-cyan-300">
                      {exp.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
                      {exp.role}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      {exp.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                      {exp.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </TiltCard>
              ))}
            </motion.div>

            {/* Animated Vertical Journey Timeline */}
            <div className="lg:col-span-8 min-w-0">
              <div className="relative pl-6 sm:pl-8 space-y-5">
                <div
                  aria-hidden="true"
                  className="absolute left-2 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-500/70 via-blue-500/40 to-transparent"
                />

                {visibleMilestones.map((milestone, index) => (
                  <motion.article
                    key={milestone.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.14 }}
                    transition={{
                      duration: 0.36,
                      delay: shouldReduceMotion ? 0 : index * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative glass-surface glass-surface-hover rounded-2xl p-5 sm:p-6"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[22px] sm:-left-[30px] top-6 w-3 h-3 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 ring-4 ring-slate-50 dark:ring-[#050711]"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="inline-flex items-center gap-2 text-xs font-medium text-blue-700 dark:text-cyan-300">
                        <MilestoneIcon stage={milestone.stage} />
                        <span>{milestone.stage}</span>
                      </p>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {milestone.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-white">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {milestone.summary}
                    </p>

                    <ul className="mt-3.5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                      {milestone.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section
        ref={certSectionRef}
        id="certifications"
        className="relative py-14 sm:py-20 lg:py-24 overflow-x-clip"
      >
        <div aria-hidden="true" className="section-hairline" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-45" />
        <motion.div
          aria-hidden="true"
          style={enableParallax ? { y: certOrbY } : undefined}
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[clamp(220px,50vw,540px)] h-[clamp(160px,32vw,280px)] rounded-full bg-gradient-to-r from-cyan-400/8 via-blue-500/8 to-violet-500/8 dark:from-cyan-500/10 dark:via-blue-600/10 dark:to-violet-600/12 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-cyan-300/90 tracking-wide">
              Certifications
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.65rem, 3vw, 2.5rem)' }}
            >
              Verified foundations in{' '}
              <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 dark:from-cyan-300 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
                networking &amp; security
              </span>
              .
            </h2>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {CERTIFICATIONS.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{
                  duration: 0.36,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
              >
                <TiltCard maxTilt={3.5} dataCursorGlow className="h-full">
                  <button
                    type="button"
                    onClick={() => setActiveModal({ kind: 'certification', data: cert })}
                    className="w-full h-full text-left glass-surface glass-surface-hover rounded-2xl p-5 sm:p-6 flex items-start gap-4 focus-visible:outline-2 focus-visible:outline-cyan-500"
                  >
                    <div className="relative z-10 w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/15 to-blue-600/15 border border-blue-500/25 dark:border-cyan-400/25 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-cyan-300" aria-hidden="true" />
                    </div>
                    <div className="relative z-10 min-w-0">
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        <span>{cert.provider}</span>
                        <span className="mx-1.5 text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>
                        <span className="text-blue-700 dark:text-cyan-300/90">{cert.domain}</span>
                      </p>
                      <h3 className="mt-1.5 font-display text-base sm:text-lg font-semibold text-slate-950 dark:text-white leading-snug">
                        {cert.title}
                      </h3>
                      <p className="mt-2 text-xs font-medium text-blue-700 dark:text-cyan-300">
                        View details
                      </p>
                    </div>
                  </button>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Gallery */}
      <section
        ref={achSectionRef}
        id="achievements"
        className="relative py-14 sm:py-20 lg:py-24 overflow-x-clip bg-[radial-gradient(ellipse_75%_55%_at_50%_28%,rgba(124,58,237,0.06),transparent_72%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_28%,rgba(124,58,237,0.12),transparent_72%)]"
      >
        <div aria-hidden="true" className="section-hairline" />
        <motion.div
          aria-hidden="true"
          style={enableParallax ? { y: achOrbY } : undefined}
          className="pointer-events-none absolute bottom-10 right-[6%] w-[clamp(180px,32vw,340px)] h-[clamp(180px,32vw,340px)] rounded-full bg-gradient-to-tl from-cyan-400/10 via-blue-500/8 to-transparent dark:from-cyan-500/12 dark:via-violet-600/12 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
          >
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-blue-700 dark:text-cyan-300/90 tracking-wide">
                Achievements Gallery
              </p>
              <h2
                className="mt-2 font-display font-bold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.65rem, 3vw, 2.5rem)' }}
              >
                Hackathons, challenges, and{' '}
                <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 dark:from-cyan-300 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
                  competitive milestones
                </span>
                .
              </h2>
            </div>

            {/* Gallery Category Filters */}
            <div
              role="tablist"
              aria-label="Filter achievements by category"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl glass-surface self-start lg:self-auto max-w-full"
            >
              {ACHIEVEMENT_CATEGORIES.map((category) => {
                const isActive = achievementFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setAchievementFilter(category)}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-cyan-500 ${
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

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {visibleAchievements.map((item, index) => {
              const isFinalist = Boolean(item.distinction);
              return (
                <motion.div
                  key={item.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.16 }}
                  transition={{
                    duration: 0.36,
                    delay: shouldReduceMotion ? 0 : index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="h-full"
                >
                  <TiltCard maxTilt={3.5} dataCursorGlow className="h-full">
                    <button
                      type="button"
                      onClick={() => setActiveModal({ kind: 'achievement', data: item })}
                      className={`w-full h-full text-left rounded-2xl p-5 sm:p-6 flex items-start gap-4 glass-surface-hover focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                        isFinalist
                          ? 'bg-gradient-to-br from-blue-50 via-white to-violet-50 dark:from-blue-950/65 dark:via-slate-900/75 dark:to-violet-950/60 border border-blue-500/35 dark:border-cyan-400/35'
                          : 'glass-surface'
                      }`}
                    >
                      <motion.div
                        whileHover={shouldReduceMotion ? undefined : { rotate: [0, -6, 6, 0], scale: 1.06 }}
                        transition={{ duration: 0.35 }}
                        className={`relative z-10 w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                          isFinalist
                            ? 'bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border-blue-500/30 dark:border-cyan-400/35'
                            : 'bg-slate-100 dark:bg-white/[0.04] border-slate-200 dark:border-white/[0.1]'
                        }`}
                      >
                        {isFinalist ? (
                          <Trophy className="w-5 h-5 text-blue-600 dark:text-cyan-300" aria-hidden="true" />
                        ) : (
                          <Award className="w-5 h-5 text-violet-600 dark:text-violet-300" aria-hidden="true" />
                        )}
                      </motion.div>

                      <div className="relative z-10 min-w-0">
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          <span>{item.context}</span>
                          {item.distinction && (
                            <>
                              <span className="mx-1.5 text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>
                              <span className="font-semibold text-blue-700 dark:text-cyan-300">
                                {item.distinction}
                              </span>
                            </>
                          )}
                        </p>
                        <h3 className="mt-1.5 font-display text-base sm:text-lg font-semibold text-slate-950 dark:text-white leading-snug">
                          {item.title}
                          {item.distinction ? ` – ${item.distinction}` : ''}
                        </h3>
                        <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                          {item.summary}
                        </p>
                        <p className="mt-2.5 text-xs font-medium text-blue-700 dark:text-cyan-300">
                          Inspect details
                        </p>
                      </div>
                    </button>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Credential / Achievement Detail Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="credential-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 dark:bg-black/80 backdrop-blur-md"
            onClick={() => setActiveModal(null)}
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl max-h-[90dvh] overflow-y-auto rounded-2xl glass-surface bg-white dark:bg-[#080d1e]/95 p-5 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close detail modal"
                className="absolute top-4 right-4 inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white border border-slate-200 dark:border-white/[0.12] transition-colors focus-visible:outline-2 focus-visible:outline-cyan-500"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              {/* Editorial Credential Card Preview */}
              <div className="rounded-xl p-5 bg-gradient-to-br from-slate-900 via-[#0a132c] to-[#171133] text-white border border-white/[0.12]">
                <div className="flex items-center justify-between gap-2 text-xs text-cyan-300">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {activeModal.kind === 'achievement'
                        ? activeModal.data.context
                        : activeModal.data.provider}
                    </span>
                  </span>
                  {activeModal.kind === 'achievement' && activeModal.data.distinction && (
                    <span className="font-semibold text-cyan-200">
                      {activeModal.data.distinction}
                    </span>
                  )}
                </div>

                <h3
                  id="credential-modal-title"
                  className="mt-3 font-display text-xl sm:text-2xl font-bold text-white pr-8"
                >
                  {activeModal.data.title}
                  {activeModal.kind === 'achievement' && activeModal.data.distinction
                    ? ` – ${activeModal.data.distinction}`
                    : ''}
                </h3>

                <p className="mt-2 text-xs text-slate-300">
                  Recipient: Ananthika V R · KPR Institute of Engineering and Technology
                </p>
              </div>

              <div className="mt-5">
                {activeModal.kind === 'achievement' ? (
                  <>
                    <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                      Overview
                    </h4>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                      {activeModal.data.summary}
                    </p>
                  </>
                ) : (
                  <>
                    <h4 className="text-sm font-semibold text-slate-950 dark:text-white">
                      Topics Covered
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                      {activeModal.data.focusPoints.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <CheckCircle2
                            className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
