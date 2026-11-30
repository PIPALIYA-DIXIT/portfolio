import { PROFILE } from '../data/portfolioData';
import GithubIcon from './GithubIcon';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/60 dark:border-slate-800/80 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:px-6 dark:text-slate-400">
        <p>
          © {CURRENT_YEAR} {PROFILE.name}. Crafted with React &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-emerald-500"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            {PROFILE.githubHandle}
          </a>
          <span>·</span>
          <a href={PROFILE.phoneHref} className="hover:text-emerald-500">
            {PROFILE.phone}
          </a>
          <span>·</span>
          <a href={PROFILE.emailHref} className="hover:text-emerald-500">
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
