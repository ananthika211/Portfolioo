import { useState, type ChangeEvent } from 'react';
import { ArrowLeft, Download, FileUp, Printer } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EXPERIENCES,
  PERSONAL_INFO,
  PROJECTS,
  SKILLS,
} from '../data/portfolioData';
import { downloadResumePdf } from '../utils/downloadResumePdf';

export default function ResumeView({
  onBack,
}: {
  onBack: () => void;
}) {
  const [customPdfUrl, setCustomPdfUrl] = useState<string | null>(null);
  const [customFileName, setCustomFileName] = useState<string | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (customPdfUrl) {
      URL.revokeObjectURL(customPdfUrl);
    }
    const url = URL.createObjectURL(file);
    setCustomPdfUrl(url);
    setCustomFileName(file.name);
  };

  const programmingSkills = SKILLS.filter((s) => s.category === 'Programming')
    .map((s) => (s.levelNote === 'Learning' ? `${s.name} (Learning)` : s.name))
    .join(', ');
  const technicalSkills = SKILLS.filter((s) => s.category === 'Technical')
    .map((s) => s.name)
    .join(', ');
  const aiTools = SKILLS.filter((s) => s.category === 'AI Tools')
    .map((s) => s.name)
    .join(', ');
  const creativeTools = SKILLS.filter((s) => s.category === 'Creative Tools')
    .map((s) => s.name)
    .join(', ');
  const otherSkills = SKILLS.filter((s) => s.category === 'Other')
    .map((s) => s.name)
    .join(', ');

  return (
    <div className="min-h-screen overflow-x-clip bg-slate-100 dark:bg-[#050711] text-slate-900 dark:text-slate-100 pb-16">
      {/* Sticky Top Action Bar */}
      <div className="no-print sticky top-0 z-40 bg-white/90 dark:bg-[#050711]/90 backdrop-blur-xl border-b border-slate-200 dark:border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-200 glass-surface hover:border-blue-500/40 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-500"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <label className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 glass-surface hover:border-blue-500/40 cursor-pointer transition-colors">
              <FileUp className="w-4 h-4 text-blue-600 dark:text-cyan-300 shrink-0" aria-hidden="true" />
              <span>Preview Custom PDF</span>
              <input
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 glass-surface hover:border-violet-500/40 transition-colors focus-visible:outline-2 focus-visible:outline-cyan-500"
            >
              <Printer className="w-4 h-4 text-violet-600 dark:text-violet-300 shrink-0" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={() =>
                void downloadResumePdf(
                  customPdfUrl ?? PERSONAL_INFO.resumePdfUrl,
                  customFileName ?? 'Ananthika_VR_Resume.pdf'
                )
              }
              className="btn-gradient-flow inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-cyan-500"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Resume Preview Canvas */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        {customPdfUrl ? (
          <div className="rounded-2xl overflow-hidden border border-slate-300 dark:border-white/[0.12] bg-white shadow-xl">
            <div className="px-4 py-3 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-white/[0.08] flex items-center justify-between gap-2 text-xs">
              <span className="font-medium text-slate-700 dark:text-slate-200 truncate">
                Previewing: {customFileName}
              </span>
              <button
                type="button"
                onClick={() => {
                  URL.revokeObjectURL(customPdfUrl);
                  setCustomPdfUrl(null);
                  setCustomFileName(null);
                }}
                className="text-blue-600 dark:text-cyan-300 font-medium hover:underline shrink-0"
              >
                Restore Portfolio Resume
              </button>
            </div>
            <iframe
              title="Uploaded Resume PDF Preview"
              src={customPdfUrl}
              className="w-full h-[80vh]"
            />
          </div>
        ) : (
          <article className="bg-white text-slate-900 rounded-2xl shadow-xl border border-slate-200 p-6 sm:p-10 lg:p-12">
            {/* Header */}
            <header className="border-b border-slate-200 pb-6">
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                {PERSONAL_INFO.name}
              </h1>
              <p className="mt-1 text-sm sm:text-base font-medium text-blue-700">
                {PERSONAL_INFO.role} · {PERSONAL_INFO.college}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-600">
                <span>{PERSONAL_INFO.location}</span>
                <span aria-hidden="true">·</span>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-blue-700">
                  {PERSONAL_INFO.email}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-700"
                >
                  github.com/ananthika211
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-700"
                >
                  LinkedIn Profile
                </a>
              </div>
            </header>

            {/* Education */}
            <section className="mt-6">
              <h2 className="font-display text-sm font-bold tracking-wider uppercase text-slate-500">
                Education
              </h2>
              <div className="mt-2 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <div>
                  <h3 className="font-semibold text-base text-slate-950">
                    B.Tech in Information Technology ({PERSONAL_INFO.year})
                  </h3>
                  <p className="text-sm text-slate-600">
                    {PERSONAL_INFO.college}, {PERSONAL_INFO.location}
                  </p>
                </div>
                <p className="text-sm font-semibold text-blue-700 tabular-nums">
                  CGPA: {PERSONAL_INFO.cgpa}
                </p>
              </div>
            </section>

            {/* Experience */}
            <section className="mt-6">
              <h2 className="font-display text-sm font-bold tracking-wider uppercase text-slate-500">
                Experience
              </h2>
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="mt-2">
                  <h3 className="font-semibold text-base text-slate-950">{exp.role}</h3>
                  <ul className="mt-1.5 list-disc list-inside space-y-1 text-sm text-slate-700">
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            {/* Projects */}
            <section className="mt-6">
              <h2 className="font-display text-sm font-bold tracking-wider uppercase text-slate-500">
                Projects
              </h2>
              <div className="mt-2 space-y-3.5">
                {PROJECTS.map((project) => (
                  <div key={project.id}>
                    <h3 className="font-semibold text-base text-slate-950">
                      {project.title} – {project.subtitle}
                    </h3>
                    <p className="mt-1 text-sm text-slate-700">{project.summary}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Key features: {project.features.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Skills */}
            <section className="mt-6">
              <h2 className="font-display text-sm font-bold tracking-wider uppercase text-slate-500">
                Skills
              </h2>
              <dl className="mt-2 space-y-1.5 text-sm text-slate-700">
                <div>
                  <dt className="inline font-semibold text-slate-900">Programming: </dt>
                  <dd className="inline">{programmingSkills}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-slate-900">Technical: </dt>
                  <dd className="inline">{technicalSkills}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-slate-900">AI Tools: </dt>
                  <dd className="inline">{aiTools}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-slate-900">Creative Tools: </dt>
                  <dd className="inline">{creativeTools}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-slate-900">Other: </dt>
                  <dd className="inline">{otherSkills}</dd>
                </div>
              </dl>
            </section>

            {/* Certifications & Achievements */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <section>
                <h2 className="font-display text-sm font-bold tracking-wider uppercase text-slate-500">
                  Certifications
                </h2>
                <ul className="mt-2 list-disc list-inside space-y-1 text-sm text-slate-700">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.id}>{c.title}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h2 className="font-display text-sm font-bold tracking-wider uppercase text-slate-500">
                  Achievements
                </h2>
                <ul className="mt-2 list-disc list-inside space-y-1 text-sm text-slate-700">
                  {ACHIEVEMENTS.map((a) => (
                    <li key={a.id}>
                      {a.title}
                      {a.distinction ? ` – ${a.distinction}` : ''}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
