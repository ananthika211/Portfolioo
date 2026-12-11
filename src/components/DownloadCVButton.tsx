import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertCircle, Check, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { downloadResumePdf } from '../utils/downloadResumePdf';

interface DownloadCVButtonProps {
  variant?: 'primary' | 'glass' | 'compact';
  className?: string;
  label?: string;
  onClickAfter?: () => void;
}

export default function DownloadCVButton({
  variant = 'glass',
  className = '',
  label = 'Download CV',
  onClickAfter,
}: DownloadCVButtonProps) {
  const [status, setStatus] = useState<'idle' | 'downloading' | 'done' | 'missing'>('idle');
  const [rippleKey, setRippleKey] = useState(0);
  const [rippleCoords, setRippleCoords] = useState({ x: 50, y: 50 });
  const shouldReduceMotion = useReducedMotion();

  const handleDownload = async (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setRippleCoords({
      x: event.clientX ? event.clientX - rect.left : rect.width / 2,
      y: event.clientY ? event.clientY - rect.top : rect.height / 2,
    });
    setRippleKey((k) => k + 1);
    setStatus('downloading');

    const downloaded = await downloadResumePdf(
      PERSONAL_INFO.resumePdfUrl,
      'Ananthika_VR_Resume.pdf'
    );

    if (!downloaded) {
      setStatus('missing');
      return;
    }

    setStatus('done');
    window.setTimeout(() => setStatus('idle'), 2200);
    onClickAfter?.();
  };

  const baseStyles =
    variant === 'primary'
      ? 'btn-gradient-flow text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 hover:-translate-y-0.5 shadow-lg shadow-blue-900/25 hover:shadow-[0_12px_28px_-6px_rgba(37,99,235,0.45)] min-h-[46px] px-5 py-3 text-sm sm:text-base rounded-xl'
      : variant === 'compact'
        ? 'text-slate-900 dark:text-slate-100 glass-surface hover:border-blue-500/45 dark:hover:border-cyan-400/45 hover:-translate-y-0.5 active:scale-[0.97] min-h-[40px] px-3.5 py-2 text-xs sm:text-sm rounded-lg'
        : 'text-slate-900 dark:text-slate-100 glass-surface hover:border-blue-500/45 dark:hover:border-cyan-400/45 hover:-translate-y-0.5 active:scale-[0.97] min-h-[46px] px-5 py-3 text-sm sm:text-base rounded-xl';

  return (
    <div className={`inline-flex flex-col items-start ${className}`}>
      <motion.button
        type="button"
        onClick={(e) => void handleDownload(e)}
        disabled={status === 'downloading'}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
        className={`group relative overflow-hidden inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500 ${baseStyles}`}
      >
        {/* Subtle Download Ripple */}
        <AnimatePresence>
          {rippleKey > 0 && !shouldReduceMotion && (
            <motion.span
              key={rippleKey}
              aria-hidden="true"
              initial={{ scale: 0, opacity: 0.55 }}
              animate={{ scale: 3.4, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              style={{ left: rippleCoords.x, top: rippleCoords.y }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-cyan-400/40"
            />
          )}
        </AnimatePresence>

        {status === 'done' ? (
          <Check
            className={`w-4 h-4 shrink-0 ${
              variant === 'primary' ? 'text-white' : 'text-emerald-600 dark:text-cyan-300'
            }`}
            aria-hidden="true"
          />
        ) : (
          <Download
            className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5 ${
              variant === 'primary' ? 'text-white' : 'text-blue-600 dark:text-cyan-300'
            }`}
            aria-hidden="true"
          />
        )}

        <span>
          {status === 'downloading'
            ? 'Preparing CV...'
            : status === 'done'
              ? 'Downloaded'
              : label}
        </span>
      </motion.button>

      {status === 'missing' && (
        <p
          role="alert"
          className="mt-2 inline-flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-300"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Unable to download resume PDF right now. Please try Print / Save PDF.</span>
        </p>
      )}
    </div>
  );
}
