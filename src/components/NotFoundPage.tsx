import { ArrowLeft, Compass } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function NotFoundPage({ onReturnHome }: { onReturnHome: () => void }) {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#050711] text-slate-900 dark:text-slate-100 flex items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full glass-surface rounded-2xl p-8 sm:p-10 text-center">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-blue-500/30 dark:border-cyan-400/30 flex items-center justify-center">
          <Compass className="w-7 h-7 text-blue-600 dark:text-cyan-300" aria-hidden="true" />
        </div>

        <p className="mt-5 font-mono text-sm font-semibold text-blue-700 dark:text-cyan-300 tabular-nums">
          404 · Page Not Found
        </p>

        <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white [text-wrap:balance]">
          This route does not exist on {PERSONAL_INFO.name}&apos;s portfolio.
        </h1>

        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          The page or path you navigated to could not be found. Return to the main portfolio to
          explore projects, skills, and achievements.
        </p>

        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={onReturnHome}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Return to Portfolio</span>
          </button>
        </div>
      </div>
    </main>
  );
}
