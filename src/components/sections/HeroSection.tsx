import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, Compass, FileText, Mail, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon } from '../icons/BrandIcons';

const FLOATING_BADGE_POSITIONS = [
  'top-2 left-1 sm:top-4 sm:-left-6',
  'top-10 right-1 sm:top-12 sm:-right-6',
  'bottom-12 left-1 sm:bottom-14 sm:-left-7',
  'bottom-2 right-1 sm:bottom-4 sm:-right-5',
];

export const HeroSection: React.FC = () => {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % PROFILE.rotatingPhrases.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const scrollTo = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center pt-24 pb-16 sm:pt-28 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="min-w-0 lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-500/10 px-3.5 py-1.5 font-mono text-xs font-semibold tracking-[0.2em] text-violet-700 dark:text-violet-300">
            <Sparkles className="h-3.5 w-3.5 text-violet-500" />
            {PROFILE.heroLabel}
          </div>

          <h1 className="mt-5 font-display text-5xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl lg:text-7xl">
            <span className="gradient-text">{PROFILE.name}</span>
          </h1>

          <p className="mt-4 text-base font-medium text-slate-700 dark:text-slate-200 sm:text-lg">
            {PROFILE.headline}
          </p>

          <div className="mt-4 flex h-9 items-center overflow-hidden">
            <span className="mr-2 font-mono text-sm text-violet-500">&gt;</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={PROFILE.rotatingPhrases[phraseIndex]}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="font-display text-lg font-semibold text-violet-700 dark:text-violet-300 sm:text-xl"
              >
                {PROFILE.rotatingPhrases[phraseIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {PROFILE.heroIntro}
          </p>

          <p className="mt-3 font-mono text-xs tracking-wider text-slate-500 dark:text-slate-400">
            {PROFILE.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo('#projects')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:-translate-y-0.5 hover:from-violet-500 hover:to-indigo-500"
            >
              <Compass className="h-4 w-4" />
              EXPLORE MY WORLD
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('#resume')}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-500/35 bg-violet-500/10 px-5 py-3 text-sm font-semibold text-violet-800 transition hover:bg-violet-500/20 dark:text-violet-200"
            >
              <FileText className="h-4 w-4" />
              VIEW RESUME
            </button>

            <button
              type="button"
              onClick={() => scrollTo('#contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/70 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-violet-500/40 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:text-violet-300"
            >
              <Mail className="h-4 w-4" />
              LET&apos;S CONNECT
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-violet-600 dark:hover:text-violet-300"
            >
              <GithubIcon className="h-4 w-4" /> GitHub
            </a>
            <span aria-hidden="true">•</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-violet-600 dark:hover:text-violet-300"
            >
              <LinkedinIcon className="h-4 w-4" /> LinkedIn
            </a>
            <span aria-hidden="true" className="hidden sm:inline">•</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 break-all transition hover:text-violet-600 dark:hover:text-violet-300"
            >
              <Mail className="h-4 w-4 shrink-0" /> {PROFILE.email}
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE: AUTHENTIC PROFILE PORTRAIT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex min-w-0 justify-center lg:col-span-5"
        >
          <div className="relative flex items-center justify-center p-4">
            {/* Subtle ambient violet halo */}
            <div
              className="absolute inset-2 rounded-full bg-gradient-to-tr from-violet-600/30 via-purple-500/20 to-sky-500/25 blur-3xl"
              aria-hidden="true"
            />

            {/* Animated gradient border container */}
            <div className="relative h-64 w-64 max-w-[calc(100vw-3rem)] overflow-hidden rounded-[2rem] p-[3px] shadow-2xl shadow-violet-950/40 sm:h-88 sm:w-88">
              <div
                className="animate-border-spin absolute -inset-[40%] bg-[conic-gradient(from_0deg,#7c3aed,#38bdf8,#a855f7,#4f46e5,#7c3aed)] opacity-85"
                aria-hidden="true"
              />
              <div className="relative h-full w-full overflow-hidden rounded-[calc(2rem-3px)] bg-slate-100 dark:bg-[#0b1024]">
                <img
                  src={PROFILE.photoUrl}
                  alt="Abinaya S — AI and Data Science Student"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            {/* Floating identity labels */}
            {PROFILE.floatingHeroTags.map((tag, idx) => (
              <motion.div
                key={tag}
                animate={{ y: [0, idx % 2 === 0 ? -6 : 6, 0] }}
                transition={{ duration: 4 + idx * 0.6, repeat: Infinity, ease: 'easeInOut' }}
                className={`glass-panel absolute z-10 rounded-xl px-3 py-1.5 font-mono text-xs font-semibold text-violet-800 shadow-lg dark:text-violet-200 ${FLOATING_BADGE_POSITIONS[idx]}`}
              >
                {tag}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
