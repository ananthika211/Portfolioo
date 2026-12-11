import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  enableSpotlight?: boolean;
  dataCursorGlow?: boolean;
}

export default function TiltCard({
  children,
  className = '',
  maxTilt = 4.5,
  enableSpotlight = true,
  dataCursorGlow = false,
}: TiltCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const hoverAlpha = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothAlpha = useSpring(hoverAlpha, { stiffness: 240, damping: 26 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  const spotX = useTransform(smoothX, (v) => `${(v * 100).toFixed(1)}%`);
  const spotY = useTransform(smoothY, (v) => `${(v * 100).toFixed(1)}%`);
  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${spotX} ${spotY}, rgba(56, 189, 248, 0.14), rgba(139, 92, 246, 0.08) 45%, transparent 72%)`;

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      setCanTilt(false);
      return;
    }
    const mq = window.matchMedia('(pointer: fine) and (hover: hover) and (min-width: 768px)');
    const sync = () => setCanTilt(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [shouldReduceMotion]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canTilt || event.pointerType === 'touch' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const ny = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerEnter = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!canTilt || event.pointerType === 'touch') return;
    hoverAlpha.set(1);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    hoverAlpha.set(0);
  };

  return (
    <div style={{ perspective: canTilt ? 950 : undefined }} className="h-full">
      <motion.div
        ref={cardRef}
        data-cursor={dataCursorGlow ? 'glow' : undefined}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        style={
          canTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        whileHover={canTilt ? { y: -4 } : undefined}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`relative h-full ${className}`}
      >
        {enableSpotlight && canTilt && (
          <motion.div
            aria-hidden="true"
            style={{
              background: spotlightBg,
              opacity: smoothAlpha,
            }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] z-0"
          />
        )}
        {children}
      </motion.div>
    </div>
  );
}
