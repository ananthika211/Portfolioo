import { useEffect, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';

export default function AmbientBackground() {
  const shouldReduceMotion = useReducedMotion();
  const [enableParallax, setEnableParallax] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothMouseX = useSpring(mouseX, { stiffness: 45, damping: 22, mass: 0.8 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 45, damping: 22, mass: 0.8 });

  const orbLayerX = useTransform(smoothMouseX, [-1, 1], [-22, 22]);
  const orbLayerY = useTransform(smoothMouseY, [-1, 1], [-18, 18]);

  const deepOrbX = useTransform(smoothMouseX, [-1, 1], [16, -16]);
  const deepOrbY = useTransform(smoothMouseY, [-1, 1], [14, -14]);

  const starLayerX = useTransform(smoothMouseX, [-1, 1], [-9, 9]);
  const starLayerY = useTransform(smoothMouseY, [-1, 1], [-8, 8]);

  const { scrollYProgress } = useScroll();
  const scrollOrbShiftY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const scrollWaveShiftY = useTransform(scrollYProgress, [0, 1], [0, -45]);

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      setEnableParallax(false);
      return;
    }
    const mq = window.matchMedia('(pointer: fine) and (hover: hover) and (min-width: 768px)');
    const sync = () => setEnableParallax(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!enableParallax) {
      mouseX.set(0);
      mouseY.set(0);
      return;
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = (event.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(nx);
      mouseY.set(ny);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [enableParallax, mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Deep Navy & Black Canvas Base Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-10%,rgba(59,130,246,0.1),transparent_60%)] dark:bg-[linear-gradient(180deg,#030714_0%,#060d24_38%,#040818_72%,#02040b_100%)]" />

      {/* Subtle Ambient Stars Layer with Gentle Mouse Parallax (Dark Mode) */}
      <motion.div
        style={enableParallax ? { x: starLayerX, y: starLayerY } : undefined}
        className="hidden dark:block absolute -inset-4"
      >
        <div className="absolute inset-0 bg-starfield opacity-70" />
        <div className="absolute inset-0 bg-starfield-twinkle bg-starfield-sm opacity-55" />
      </motion.div>

      {/* Subtle Animated Flowing Light Sweep */}
      {!shouldReduceMotion && (
        <div className="bg-grid-sweep hidden md:block absolute -inset-x-1/3 top-[8%] h-[42vh] bg-gradient-to-r from-transparent via-cyan-400/[0.045] dark:via-cyan-400/[0.055] to-transparent blur-3xl" />
      )}

      {/* Foreground Glowing Gradient Orbs with Mouse & Scroll Parallax */}
      <motion.div
        style={
          enableParallax
            ? { x: orbLayerX, y: orbLayerY }
            : undefined
        }
        className="absolute inset-0"
      >
        <motion.div
          style={enableParallax ? { y: scrollOrbShiftY } : undefined}
          className="absolute inset-0"
        >
          <div className="bg-orb-float-slow absolute -top-20 -left-16 sm:left-[4%] w-[clamp(210px,42vw,460px)] h-[clamp(210px,42vw,460px)] rounded-full bg-gradient-to-br from-cyan-400/14 via-blue-500/12 to-transparent dark:from-cyan-400/18 dark:via-blue-600/16 blur-3xl" />

          <div className="bg-orb-float-reverse absolute top-[28%] -right-20 sm:right-[2%] w-[clamp(220px,46vw,520px)] h-[clamp(220px,46vw,520px)] rounded-full bg-gradient-to-bl from-violet-500/14 via-indigo-500/12 to-transparent dark:from-violet-600/20 dark:via-blue-700/15 blur-3xl" />
        </motion.div>
      </motion.div>

      {/* Secondary Counter-Parallax Orb Layer */}
      <motion.div
        style={enableParallax ? { x: deepOrbX, y: deepOrbY } : undefined}
        className="absolute inset-0"
      >
        <div className="bg-orb-float-slow absolute bottom-[-10%] left-[12%] sm:left-[24%] w-[clamp(200px,44vw,480px)] h-[clamp(200px,44vw,480px)] rounded-full bg-gradient-to-tr from-blue-500/12 via-cyan-400/10 to-violet-500/10 dark:from-blue-600/16 dark:via-cyan-500/14 dark:to-violet-600/15 blur-3xl" />
      </motion.div>

      {/* Flowing Abstract Gradient Wave Ribbon with Scroll Parallax */}
      <motion.div
        style={enableParallax ? { y: scrollWaveShiftY } : undefined}
        className="absolute inset-x-0 top-[18%]"
      >
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="bg-wave-drift w-full h-[220px] sm:h-[320px] lg:h-[380px] opacity-40 dark:opacity-55"
        >
          <defs>
            <linearGradient id="ambientWaveGradA" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(34, 211, 238, 0)" />
              <stop offset="30%" stopColor="rgba(34, 211, 238, 0.24)" />
              <stop offset="60%" stopColor="rgba(59, 130, 246, 0.22)" />
              <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
            </linearGradient>
            <linearGradient id="ambientWaveGradB" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(139, 92, 246, 0)" />
              <stop offset="35%" stopColor="rgba(139, 92, 246, 0.2)" />
              <stop offset="70%" stopColor="rgba(37, 99, 235, 0.18)" />
              <stop offset="100%" stopColor="rgba(34, 211, 238, 0)" />
            </linearGradient>
          </defs>
          <path
            d="M0,192 C240,120 480,260 720,192 C960,124 1200,252 1440,176"
            fill="none"
            stroke="url(#ambientWaveGradA)"
            strokeWidth="1.4"
          />
          <path
            d="M0,248 C300,176 540,310 820,224 C1060,152 1260,264 1440,210"
            fill="none"
            stroke="url(#ambientWaveGradB)"
            strokeWidth="1.1"
          />
        </svg>
      </motion.div>
    </div>
  );
}
