import { ArrowRight, Check, Copy, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { useState } from 'react';
import profilePhoto from '../assets/dixit-profile.jpg';
import { PROFILE } from '../data/portfolioData';
import GithubIcon from './GithubIcon';

export default function Hero() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Fallback handled silently if clipboard permission is unavailable
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl dark:bg-emerald-500/10" />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span>Building at Berivox · Sep 7, 2026 – Present</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 bg-clip-text text-transparent">
                {PROFILE.name}
              </span>
            </h1>

            <p className="mt-3 text-lg font-semibold text-slate-700 sm:text-xl dark:text-slate-200">
              {PROFILE.role}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {PROFILE.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 dark:border-slate-800 dark:bg-slate-900/80">
                <MapPin className="h-4 w-4 text-emerald-500" />
                {PROFILE.location}
              </span>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 transition hover:border-emerald-500/50 dark:border-slate-800 dark:bg-slate-900/80"
                title="Copy phone number"
              >
                <Phone className="h-4 w-4 text-emerald-500" />
                <span>{PROFILE.phone}</span>
                {copiedField === 'phone' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-slate-400" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 transition hover:border-emerald-500/50 dark:border-slate-800 dark:bg-slate-900/80"
                title="Copy email address"
              >
                <Mail className="h-4 w-4 text-cyan-500" />
                <span>{PROFILE.email}</span>
                {copiedField === 'email' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-slate-400" />
                )}
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:brightness-105"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-500/60 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:text-emerald-400"
              >
                <span>View Experience</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-500/60 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:text-emerald-400"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200/90 bg-white/90 p-5 shadow-xl shadow-slate-900/5 backdrop-blur sm:p-6 dark:border-slate-800 dark:bg-slate-900/80 dark:shadow-none">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-slate-950">
                <img
                  src={profilePhoto}
                  alt={PROFILE.name}
                  className="h-72 w-full object-cover object-[50%_18%] sm:h-80"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
                <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-white">{PROFILE.name}</p>
                    <p className="text-xs text-slate-200">{PROFILE.role}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[11px] font-semibold text-slate-950 shadow-sm">
                    <Sparkles className="h-3 w-3" />
                    Berivox
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {PROFILE.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-3.5 dark:border-slate-800 dark:bg-slate-950/70"
                  >
                    <p className="text-base font-extrabold text-slate-900 sm:text-lg dark:text-white">
                      {item.value}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
