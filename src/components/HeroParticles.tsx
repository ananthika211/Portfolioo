import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: 'cyan' | 'blue' | 'violet';
}

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  speed: number;
}

export default function HeroParticles({ isDark }: { isDark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let tickCount = 0;
    const pointer = { x: -9999, y: -9999 };
    const isSmallScreen = window.innerWidth < 768;
    const count = isSmallScreen ? 12 : 24;
    const starCount = isSmallScreen ? 16 : 32;
    const particles: Particle[] = [];
    const stars: Star[] = [];
    const hues: Particle['hue'][] = ['cyan', 'blue', 'violet'];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.26,
        vy: (Math.random() - 0.5) * 0.26,
        radius: Math.random() * 1.4 + 0.9,
        alpha: Math.random() * 0.36 + 0.22,
        hue: hues[i % hues.length],
      });
    }

    for (let i = 0; i < starCount; i += 1) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 0.9 + 0.45,
        baseAlpha: Math.random() * 0.4 + 0.18,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.01,
      });
    }

    const onPointerMove = (event: PointerEvent) => {
      if (isSmallScreen || event.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const onMouseLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const draw = () => {
      if (!isVisible) return;
      tickCount += 1;
      ctx.clearRect(0, 0, width, height);

      // Subtle twinkling background stars
      const starRgb = isDark ? '224, 242, 254' : '59, 130, 246';
      for (let s = 0; s < stars.length; s += 1) {
        const star = stars[s];
        const twinkle = 0.55 + 0.45 * Math.sin(star.phase + tickCount * star.speed);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${starRgb}, ${star.baseAlpha * twinkle * (isDark ? 1 : 0.45)})`;
        ctx.fill();
      }

      const lineRgb = isDark ? '99, 102, 241' : '59, 130, 246';

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 12100 && distSq > 1) {
          const dist = Math.sqrt(distSq);
          const force = (110 - dist) / 110;
          p.x += (dx / dist) * force * 0.55;
          p.y += (dy / dist) * force * 0.55;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        const dotRgb =
          p.hue === 'cyan'
            ? isDark
              ? '34, 211, 238'
              : '8, 145, 178'
            : p.hue === 'violet'
              ? isDark
                ? '167, 139, 250'
                : '124, 58, 237'
              : isDark
                ? '96, 165, 250'
                : '37, 99, 235';

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotRgb}, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const p2 = particles[j];
          const lx = p.x - p2.x;
          const ly = p.y - p2.y;
          const lDistSq = lx * lx + ly * ly;
          if (lDistSq < 14400) {
            const lDist = Math.sqrt(lDistSq);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - lDist / 120) * (isDark ? 0.14 : 0.1)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationId = window.requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        if (visible && !isVisible) {
          isVisible = true;
          animationId = window.requestAnimationFrame(draw);
        } else if (!visible) {
          isVisible = false;
          window.cancelAnimationFrame(animationId);
        }
      },
      { threshold: 0.02 }
    );

    observer.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    animationId = window.requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.cancelAnimationFrame(animationId);
    };
  }, [isDark, shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-85"
    />
  );
}
