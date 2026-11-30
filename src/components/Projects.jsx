import { ArrowUpRight, Layers, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';

const FILTERS = [
  { key: 'all', label: 'All Projects' },
  { key: 'featured', label: 'Google Play Apps' },
  { key: 'mobile', label: 'Mobile (React Native)' },
  { key: 'web', label: 'Web Apps' },
];

const ACCENT_MAP = {
  emerald: 'from-emerald-500/20 to-teal-500/5 border-emerald-500/30',
  cyan: 'from-cyan-500/20 to-sky-500/5 border-cyan-500/30',
  violet: 'from-violet-500/15 to-purple-500/5 border-violet-500/25',
  amber: 'from-amber-500/15 to-orange-500/5 border-amber-500/25',
  rose: 'from-rose-500/15 to-pink-500/5 border-rose-500/25',
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      className="border-y border-slate-200/80 bg-slate-100/60 dark:border-slate-800/80 dark:bg-slate-900/30"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Selected Work
            </p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Featured Projects
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-emerald-500/40 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => {
            const accentClass = ACCENT_MAP[project.accent] ?? ACCENT_MAP.emerald;

            return (
              <article
                key={project.id}
                className={`group flex flex-col justify-between rounded-3xl border bg-gradient-to-br p-6 transition hover:-translate-y-0.5 hover:shadow-lg sm:p-7 dark:bg-slate-900/80 ${
                  project.featured
                    ? `${accentClass} bg-white`
                    : 'border-slate-200/90 bg-white dark:border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-200">
                      {project.featured ? (
                        <Smartphone className="h-3.5 w-3.5 text-emerald-500" />
                      ) : (
                        <Layers className="h-3.5 w-3.5 text-cyan-500" />
                      )}
                      {project.categoryLabel}
                    </span>

                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {project.company}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-slate-200 bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950/90 dark:text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {project.liveUrl && (
                    <div className="mt-5 border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 transition hover:text-emerald-500 dark:text-emerald-400"
                      >
                        <span>View on {project.liveLabel}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
