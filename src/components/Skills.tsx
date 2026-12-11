import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  Bot,
  Camera,
  Code2,
  Cpu,
  Flame,
  Layers,
  MessageSquareCode,
  Palette,
  Sigma,
  Sparkles,
  Terminal,
  Video,
} from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategoryFilter,
  type SkillItem,
} from '../data/portfolioData';
import TiltCard from './TiltCard';

function getCategoryIconBadgeClass(category: SkillItem['category']): string {
  switch (category) {
    case 'Programming':
      return 'bg-cyan-500/12 dark:bg-cyan-500/15 border-cyan-500/25 dark:border-cyan-400/30';
    case 'AI Tools':
      return 'bg-violet-500/12 dark:bg-violet-500/15 border-violet-500/25 dark:border-violet-400/30';
    case 'Creative Tools':
      return 'bg-fuchsia-500/12 dark:bg-fuchsia-500/15 border-fuchsia-500/25 dark:border-fuchsia-400/30';
    case 'Technical':
      return 'bg-blue-500/12 dark:bg-blue-500/15 border-blue-500/25 dark:border-blue-400/30';
    case 'Other':
      return 'bg-indigo-500/12 dark:bg-indigo-500/15 border-indigo-500/25 dark:border-indigo-400/30';
  }
}

function SkillIcon({ iconKey }: { iconKey: SkillItem['iconKey'] }) {
  const common = 'w-5 h-5 text-blue-600 dark:text-cyan-300 shrink-0';
  switch (iconKey) {
    case 'c':
      return <Terminal className={common} aria-hidden="true" />;
    case 'python':
      return <Code2 className={common} aria-hidden="true" />;
    case 'java':
      return <Cpu className={common} aria-hidden="true" />;
    case 'matlab':
      return <Sigma className={common} aria-hidden="true" />;
    case 'aistudio':
      return <Sparkles className={common} aria-hidden="true" />;
    case 'claude':
      return <Bot className={common} aria-hidden="true" />;
    case 'firefly':
      return <Flame className={common} aria-hidden="true" />;
    case 'canva':
      return <Palette className={common} aria-hidden="true" />;
    case 'lightroom':
      return <Camera className={common} aria-hidden="true" />;
    case 'prompt':
      return <MessageSquareCode className={common} aria-hidden="true" />;
    case 'vibe':
      return <Layers className={common} aria-hidden="true" />;
    case 'video':
      return <Video className={common} aria-hidden="true" />;
  }
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategoryFilter>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(SKILLS[1].id);
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);
  const [enableParallax, setEnableParallax] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const glowParallaxY = useTransform(scrollYProgress, [0, 1], [32, -32]);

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

  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  const spotlightSkill: SkillItem =
    filteredSkills.find((s) => s.id === (hoveredSkillId ?? selectedSkillId)) ??
    filteredSkills[0];

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-14 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div aria-hidden="true" className="section-hairline" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-55" />
      <motion.div
        aria-hidden="true"
        style={enableParallax ? { y: glowParallaxY } : undefined}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[clamp(240px,55vw,620px)] h-[clamp(180px,36vw,360px)] rounded-full bg-gradient-to-r from-violet-500/8 via-blue-500/8 to-cyan-400/8 dark:from-violet-600/12 dark:via-blue-600/10 dark:to-cyan-500/12 blur-3xl"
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
              Skills &amp; Toolkit
            </p>
            <h2
              className="mt-2 font-display font-bold tracking-tight text-slate-950 dark:text-white [text-wrap:balance]"
              style={{ fontSize: 'clamp(1.65rem, 3vw, 2.5rem)' }}
            >
              Languages,{' '}
              <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 dark:from-cyan-300 dark:via-blue-400 dark:to-violet-400 bg-clip-text text-transparent">
                AI platforms
              </span>
              , creative tools, and technical workflows.
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl glass-surface self-start lg:self-auto max-w-full"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    const firstInCat =
                      category === 'All'
                        ? SKILLS[0]
                        : SKILLS.find((s) => s.category === category);
                    if (firstInCat) {
                      setSelectedSkillId(firstInCat.id);
                    }
                  }}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-cyan-500 ${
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

        {/* Active Selection / Hover Spotlight Bar */}
        {spotlightSkill && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 rounded-2xl glass-surface p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div className="flex items-start gap-4 min-w-0">
              <motion.div
                key={spotlightSkill.id}
                initial={shouldReduceMotion ? false : { scale: 0.88, rotate: -6 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${getCategoryIconBadgeClass(
                  spotlightSkill.category
                )}`}
              >
                <SkillIcon iconKey={spotlightSkill.iconKey} />
              </motion.div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-blue-700 dark:text-cyan-300">
                  <span>{spotlightSkill.category}</span>
                  <span className="mx-2 text-slate-400 dark:text-slate-500" aria-hidden="true">·</span>
                  <span className="text-slate-600 dark:text-slate-300">{spotlightSkill.levelNote}</span>
                </p>
                <h3 className="mt-1 font-display text-lg sm:text-xl font-semibold text-slate-950 dark:text-white">
                  {spotlightSkill.name}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
                  {spotlightSkill.description}
                </p>
              </div>
            </div>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
              {filteredSkills.length} {filteredSkills.length === 1 ? 'skill' : 'skills'} shown
            </p>
          </motion.div>
        )}

        {/* Responsive Interactive Skill Cards with Gentle Tilt, Floating Icons & Glow */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill, index) => {
            const isSelected = spotlightSkill?.id === skill.id;
            return (
              <motion.div
                key={skill.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.34,
                  delay: shouldReduceMotion ? 0 : Math.min(index * 0.04, 0.32),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
              >
                <TiltCard maxTilt={3.8} enableSpotlight={false} className="h-full">
                  <motion.button
                    type="button"
                    onClick={() => setSelectedSkillId(skill.id)}
                    onMouseEnter={() => setHoveredSkillId(skill.id)}
                    onMouseLeave={() => setHoveredSkillId(null)}
                    aria-pressed={selectedSkillId === skill.id}
                    whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                    className={`group skill-card-glow w-full h-full flex flex-col text-left rounded-2xl p-5 sm:p-6 focus-visible:outline-2 focus-visible:outline-cyan-500 ${
                      isSelected
                        ? 'bg-gradient-to-br from-blue-50 via-white to-violet-50 dark:from-blue-950/75 dark:via-slate-900/80 dark:to-violet-950/65 border border-blue-500/45 dark:border-cyan-400/50 shadow-lg shadow-blue-950/10 dark:shadow-cyan-950/20'
                        : 'glass-surface'
                    }`}
                  >
                    <div className="skill-card-inner relative z-10 w-full">
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className={`skill-icon-badge w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 group-hover:shadow-[0_0_16px_rgba(34,211,238,0.28)] transition-all duration-200 ${getCategoryIconBadgeClass(
                            skill.category
                          )}`}
                        >
                          <SkillIcon iconKey={skill.iconKey} />
                        </div>
                        <div className="text-right text-xs text-slate-500 dark:text-slate-400 min-w-0 leading-snug">
                          <span>{skill.category}</span>
                          <span className="mx-1.5 text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>
                          <span
                            className={
                              skill.levelNote === 'Learning'
                                ? 'text-blue-700 dark:text-cyan-300 font-medium'
                                : 'text-slate-700 dark:text-slate-300'
                            }
                          >
                            {skill.levelNote}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-3.5 font-display text-lg font-semibold text-slate-950 dark:text-white group-hover:text-blue-700 dark:group-hover:text-cyan-200 transition-colors duration-200">
                        {skill.name}
                      </h3>

                      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  </motion.button>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
