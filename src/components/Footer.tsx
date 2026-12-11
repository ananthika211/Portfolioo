import { Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer({
  onOpenResumePreview,
}: {
  onOpenResumePreview: () => void;
}) {
  return (
    <footer className="no-print relative z-10 py-10 sm:py-12 bg-slate-100/85 dark:bg-[#02040b]/90 backdrop-blur-md overflow-x-clip">
      <div aria-hidden="true" className="section-hairline" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
        <div>
          <p className="font-display text-base font-semibold text-slate-950 dark:text-white">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-1">
            <span>{PERSONAL_INFO.college}</span>
            <span className="mx-2 text-slate-400 dark:text-slate-600" aria-hidden="true">·</span>
            <span>{PERSONAL_INFO.location}</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 w-full md:w-auto">
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <a
              href="#about"
              className="inline-flex items-center min-h-[36px] hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              About
            </a>
            <a
              href="#skills"
              className="inline-flex items-center min-h-[36px] hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Skills
            </a>
            <a
              href="#projects"
              className="inline-flex items-center min-h-[36px] hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Projects
            </a>
            <a
              href="#experience"
              className="inline-flex items-center min-h-[36px] hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Journey
            </a>
            <button
              type="button"
              onClick={onOpenResumePreview}
              className="inline-flex items-center min-h-[36px] hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              Resume
            </button>
          </nav>

          {/* Clean Social Media Icon Actions */}
          <div className="flex items-center gap-2.5" aria-label="Social Media Links">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl glass-surface text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-300 hover:border-blue-500/40 dark:hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-cyan-500"
            >
              <Linkedin className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl glass-surface text-slate-700 dark:text-slate-200 hover:text-violet-600 dark:hover:text-violet-300 hover:border-violet-500/40 dark:hover:border-violet-400/40 hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-cyan-500"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label={`Email ${PERSONAL_INFO.email}`}
              title={PERSONAL_INFO.email}
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl glass-surface text-slate-700 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-300 hover:border-cyan-500/40 dark:hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-cyan-500"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
