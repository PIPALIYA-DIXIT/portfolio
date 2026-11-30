import { Briefcase, Calendar, ExternalLink, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
            Career Journey
          </p>
          <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Work Experience
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
          Hands-on production experience shipping mobile and full-stack applications from concept to Google Play release.
        </p>
      </div>

      <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:hidden before:w-px before:bg-slate-200 sm:before:block dark:before:bg-slate-800">
        {EXPERIENCES.map((exp) => (
          <article
            key={exp.id}
            className="relative rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition hover:border-emerald-500/40 hover:shadow-md sm:ml-12 sm:p-8 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <span className="absolute top-8 -left-[2.9rem] hidden h-4 w-4 rounded-full border-4 border-white bg-emerald-500 sm:block dark:border-slate-950" />

            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {exp.role}
                  </h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      exp.badge === 'Current Role'
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {exp.badge}
                  </span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm font-medium text-slate-600 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-emerald-500" />
                    {exp.companyUrl ? (
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-emerald-600 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-500 dark:text-emerald-400"
                      >
                        {exp.company}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-semibold text-slate-800 dark:text-slate-100">
                        {exp.company}
                      </span>
                    )}
                  </span>

                  <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                    <MapPin className="h-4 w-4" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
                <Calendar className="h-3.5 w-3.5 text-emerald-500" />
                {exp.period}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {exp.description}
            </p>

            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              {exp.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {exp.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
