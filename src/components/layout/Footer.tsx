import React from 'react';
import { Mail } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../icons/BrandIcons';

export const Footer: React.FC = () => (
  <footer className="border-t border-violet-500/20 pt-10 pb-20 sm:pb-12">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:pr-20 sm:text-left lg:px-8 lg:pr-24">
      <div>
        <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
          {PROFILE.name} — <span className="text-violet-600 dark:text-violet-400">{PROFILE.tagline}</span>
        </p>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Built with React, TypeScript, Tailwind CSS &amp; Framer Motion. All facts verified from Abinaya&apos;s resume and repositories.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/25 text-slate-600 transition hover:border-violet-500 hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
        >
          <GithubIcon className="h-4 w-4" />
        </a>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/25 text-slate-600 transition hover:border-violet-500 hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
        >
          <LinkedinIcon className="h-4 w-4" />
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          aria-label="Email Abinaya"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/25 text-slate-600 transition hover:border-violet-500 hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
        >
          <Mail className="h-4 w-4" />
        </a>
      </div>
    </div>
  </footer>
);
