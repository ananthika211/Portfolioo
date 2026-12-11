import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [desktopEnabled, setDesktopEnabled] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const rippleLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      setDesktopEnabled(false);
      return;
    }
    const mediaQuery = window.matchMedia('(pointer: fine) and (hover: hover)');
    const updateEnabled = () => setDesktopEnabled(mediaQuery.matches);
    updateEnabled();
    mediaQuery.addEventListener('change', updateEnabled);
    return () => mediaQuery.removeEventListener('change', updateEnabled);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (desktopEnabled) {
      document.documentElement.classList.add('custom-cursor-active');
    } else {
      document.documentElement.classList.remove('custom-cursor-active');
    }
    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, [desktopEnabled]);

  const spawnRipple = (x: number, y: number, isTouch = false) => {
    if (shouldReduceMotion || !rippleLayerRef.current) return;
    const wave = document.createElement('span');
    wave.className = isTouch
      ? 'cursor-ripple-wave pointer-events-none fixed w-11 h-11 rounded-full border-2 border-cyan-400/75 bg-cyan-400/10 shadow-[0_0_14px_rgba(56,189,248,0.32)]'
      : 'cursor-ripple-wave pointer-events-none fixed w-14 h-14 rounded-full border-2 border-cyan-400/80 bg-gradient-to-r from-cyan-400/12 to-violet-500/12 shadow-[0_0_18px_rgba(56,189,248,0.42)]';
    wave.style.left = `${x}px`;
    wave.style.top = `${y}px`;
    rippleLayerRef.current.appendChild(wave);
    window.setTimeout(() => {
      wave.remove();
    }, 580);
  };

  // Zero-lag circle cursor dot (pointerrawupdate + pointermove) + smooth outer circle
  useEffect(() => {
    if (!desktopEnabled) return;

    let rafId = 0;
    let lastTime = performance.now();
    let isRunning = false;
    let hasMoved = false;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let ringScale = 0.88;
    let targetScale = 0.88;
    let dotScale = 1;

    const applyDot = (x: number, y: number, scale: number, show: boolean) => {
      const dot = dotRef.current;
      if (!dot) return;
      dot.style.opacity = show ? '1' : '0';
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
    };

    const applyRing = (x: number, y: number, scale: number, show: boolean, hover: boolean) => {
      const ring = ringRef.current;
      if (!ring) return;
      ring.style.opacity = show ? '1' : '0';
      ring.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;
      ring.style.borderColor = hover
        ? 'rgba(34, 211, 238, 0.9)'
        : 'rgba(99, 102, 241, 0.55)';
      ring.style.backgroundColor = hover
        ? 'rgba(56, 189, 248, 0.14)'
        : 'transparent';
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Fast, natural exponential smoothing (~28ms settle, zero sluggish drag)
      const factor = 1 - Math.exp(-34 * dt);
      currentX += (targetX - currentX) * factor;
      currentY += (targetY - currentY) * factor;
      ringScale += (targetScale - ringScale) * factor;

      applyRing(currentX, currentY, ringScale, hasMoved, targetScale > 1);

      const settled =
        Math.abs(targetX - currentX) < 0.15 &&
        Math.abs(targetY - currentY) < 0.15 &&
        Math.abs(targetScale - ringScale) < 0.005;

      if (settled) {
        currentX = targetX;
        currentY = targetY;
        ringScale = targetScale;
        applyRing(currentX, currentY, ringScale, hasMoved, targetScale > 1);
        isRunning = false;
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (isRunning) return;
      isRunning = true;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const updatePointer = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      targetX = event.clientX;
      targetY = event.clientY;

      if (!hasMoved) {
        hasMoved = true;
        currentX = targetX;
        currentY = targetY;
      }

      // Immediate synchronous update for the main circle cursor
      applyDot(targetX, targetY, dotScale, true);

      const target = event.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest(
          'a, button, input, textarea, select, label, [role="tab"], [role="button"], [data-cursor="glow"]'
        )
      );
      targetScale = interactive ? 1.45 : 0.88;
      dotScale = interactive ? 1.25 : 1;

      startLoop();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      dotScale = 0.82;
      applyDot(event.clientX, event.clientY, dotScale, true);
      spawnRipple(event.clientX, event.clientY, false);
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      dotScale = targetScale > 1 ? 1.25 : 1;
      applyDot(event.clientX, event.clientY, dotScale, true);
    };

    const onPointerLeave = () => {
      hasMoved = false;
      applyDot(-100, -100, 1, false);
      applyRing(-100, -100, 0.88, false, false);
    };

    window.addEventListener('pointermove', updatePointer, { passive: true });
    window.addEventListener('pointerrawupdate', updatePointer as EventListener, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      window.removeEventListener('pointermove', updatePointer);
      window.removeEventListener('pointerrawupdate', updatePointer as EventListener);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [desktopEnabled, shouldReduceMotion]);

  // Mobile / Touch tap ripple (no fake cursor, never blocks scroll/gestures)
  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') return;

    const onTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      spawnRipple(touch.clientX, touch.clientY, true);
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, [shouldReduceMotion]);

  return (
    <>
      {desktopEnabled && (
        <>
          <div
            ref={ringRef}
            aria-hidden="true"
            style={{ opacity: 0, willChange: 'transform, opacity' }}
            className="pointer-events-none fixed top-0 left-0 z-[75] w-10 h-10 rounded-full border border-indigo-400/55 shadow-[0_0_18px_rgba(56,189,248,0.28)]"
          />
          <div
            ref={dotRef}
            aria-hidden="true"
            style={{ opacity: 0, willChange: 'transform, opacity' }}
            className="pointer-events-none fixed top-0 left-0 z-[76] w-3 h-3 rounded-full bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 shadow-[0_0_12px_rgba(34,211,238,0.9),0_0_20px_rgba(139,92,246,0.45)]"
          />
        </>
      )}
      <div
        ref={rippleLayerRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[74] overflow-hidden"
      />
    </>
  );
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.2,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canHoverRef = useRef(false);

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      canHoverRef.current = false;
      return;
    }
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    canHoverRef.current = mq.matches;
  }, [shouldReduceMotion]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canHoverRef.current || shouldReduceMotion || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const relX = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const relY = (event.clientY - (rect.top + rect.height / 2)) * strength;
    wrapperRef.current.style.transform = `translate3d(${relX}px, ${relY}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!wrapperRef.current) return;
    wrapperRef.current.style.transform = 'translate3d(0px, 0px, 0)';
  };

  return (
    <div
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform',
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}
