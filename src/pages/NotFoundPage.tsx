import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export const NotFoundPage: React.FC = () => (
  <main
    id="main-content"
    className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-4 pt-28 text-center"
  >
    <div className="glass-panel rounded-3xl p-8 sm:p-12">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/15 font-mono text-xl font-bold text-violet-500">
        404
      </span>
      <h1 className="mt-5 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
        Page Outside the Showcase
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        The route you visited doesn&apos;t exist in Abinaya S&apos;s portfolio. Head back to the main experience or press{' '}
        <kbd className="rounded bg-violet-500/15 px-1.5 py-0.5 font-mono text-xs text-violet-600 dark:text-violet-300">
          Ctrl+K
        </kbd>{' '}
        to jump anywhere.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:from-violet-500 hover:to-indigo-500"
        >
          <ArrowLeft className="h-4 w-4" />
          Return Home
        </Link>
        <Link
          to="/projects/sign-speak-ai-2-0"
          className="inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-5 py-2.5 text-sm font-semibold text-violet-700 dark:text-violet-200"
        >
          <Compass className="h-4 w-4" />
          Explore Sign Speak AI 2.0
        </Link>
      </div>
    </div>
  </main>
);
