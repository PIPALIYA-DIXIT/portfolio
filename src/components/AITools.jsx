import { Bot, Sparkles, Zap } from 'lucide-react';
import { AI_TOOLS } from '../data/portfolioData';

const COLOR_MAP = {
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  cyan: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
  violet: 'border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400',
  rose: 'border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400',
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400',
  teal: 'border-teal-500/30 bg-teal-500/10 text-teal-600 dark:text-teal-400',
};

const ICON_COLOR_MAP = {
  emerald: 'text-emerald-500',
  cyan: 'text-cyan-500',
  violet: 'text-violet-500',
  rose: 'text-rose-500',
  amber: 'text-amber-500',
  teal: 'text-teal-500',
};

export default function AITools() {
  return (
    <section
      id="ai-tools"
      className="border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              AI-Powered Workflow
            </p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              AI Tools I Use
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            Leveraging cutting-edge AI assistants to accelerate development, improve code quality, and ship faster.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AI_TOOLS.map((tool) => {
            const colorClass = COLOR_MAP[tool.color] ?? COLOR_MAP.emerald;
            const iconColor = ICON_COLOR_MAP[tool.color] ?? ICON_COLOR_MAP.emerald;

            return (
              <div
                key={tool.name}
                className="group rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition hover:border-emerald-500/40 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${colorClass}`}
                  >
                    {tool.name === 'Antigravity' ? (
                      <Zap className={`h-5 w-5 ${iconColor}`} />
                    ) : tool.name === 'ChatGPT' || tool.name === 'Claude AI' || tool.name === 'Gemini AI' ? (
                      <Sparkles className={`h-5 w-5 ${iconColor}`} />
                    ) : (
                      <Bot className={`h-5 w-5 ${iconColor}`} />
                    )}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {tool.name}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {tool.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
