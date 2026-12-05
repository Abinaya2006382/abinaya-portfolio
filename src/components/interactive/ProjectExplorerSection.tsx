import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, RotateCcw, XCircle } from 'lucide-react';
import { FEATURED_PROJECTS } from '../../data/portfolioData';
import { SectionHeader } from '../layout/SectionHeader';

export const ProjectExplorerSection: React.FC = () => {
  const scenarios = [
    {
      id: 'sc-oil',
      challenge:
        'An oilfield needs better production monitoring and predictive insights to anticipate operational issues early. Which project addresses this challenge?',
      correctSlug: 'oil-twin-ai',
    },
    {
      id: 'sc-sign',
      challenge:
        'A public service desk wants a camera-based accessibility tool that converts sign-language gestures into real-time text and spoken voice. Which project fits best?',
      correctSlug: 'sign-speak-ai-2-0',
    },
    {
      id: 'sc-plan',
      challenge:
        'A final-year student team wants to map task dependencies, find zero-slack bottlenecks, and simulate how a 3-day slip impacts their final viva. Which project solves this?',
      correctSlug: 'academic-project-planning-agent',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const current = scenarios[activeIndex];
  const matchedProject = FEATURED_PROJECTS.find((p) => p.slug === current.correctSlug)!;
  const isCorrect = selectedSlug === current.correctSlug;

  const chooseProject = (slug: string) => {
    setSelectedSlug(slug);
  };

  const switchScenario = (idx: number) => {
    setActiveIndex(idx);
    setSelectedSlug(null);
  };

  return (
    <section id="explorer" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Interactive Project Explorer"
          title="Match Real-World Problems to Solutions"
          subtitle="Select a scenario and choose which of Abinaya's projects addresses the engineering challenge."
        />

        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {scenarios.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => switchScenario(idx)}
                  className={`rounded-xl border px-3.5 py-1.5 font-mono text-xs font-semibold transition ${
                    idx === activeIndex
                      ? 'border-violet-400 bg-violet-600 text-white'
                      : 'border-violet-500/25 bg-violet-500/5 text-slate-700 hover:border-violet-500/45 dark:text-slate-300'
                  }`}
                >
                  Scenario 0{idx + 1}
                </button>
              ))}
            </div>

            {selectedSlug && (
              <button
                type="button"
                onClick={() => setSelectedSlug(null)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-violet-500"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Choice
              </button>
            )}
          </div>

          <div className="mt-6 rounded-2xl border border-violet-500/25 bg-violet-500/5 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <Compass className="mt-0.5 h-5 w-5 shrink-0 text-violet-500" />
              <p className="font-display text-lg font-semibold text-slate-900 dark:text-white sm:text-xl">
                &ldquo;{current.challenge}&rdquo;
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {FEATURED_PROJECTS.map((proj) => {
              const chosen = selectedSlug === proj.slug;
              const correctOption = proj.slug === current.correctSlug;
              let borderClass = 'border-violet-500/20 bg-violet-500/5 hover:border-violet-500/50';
              if (chosen && correctOption) {
                borderClass = 'border-emerald-500/60 bg-emerald-500/15';
              } else if (chosen && !correctOption) {
                borderClass = 'border-rose-500/60 bg-rose-500/10';
              }

              return (
                <button
                  key={proj.slug}
                  type="button"
                  onClick={() => chooseProject(proj.slug)}
                  className={`rounded-2xl border p-4 text-left transition ${borderClass}`}
                >
                  <span className="font-mono text-[11px] text-violet-600 dark:text-violet-400">
                    {proj.category}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                    {proj.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">{proj.description}</p>
                </button>
              );
            })}
          </div>

          {selectedSlug && (
            <div
              className={`mt-6 rounded-2xl border p-5 ${
                isCorrect
                  ? 'border-emerald-500/40 bg-emerald-500/10'
                  : 'border-amber-500/40 bg-amber-500/10'
              }`}
            >
              <div className="flex items-start gap-3">
                {isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                )}
                <div className="flex-1">
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {isCorrect
                      ? `Spot on — ${matchedProject.title}!`
                      : `Not quite — ${matchedProject.title} is the strongest match here.`}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {matchedProject.scenarioInsight}
                  </p>
                  <Link
                    to={`/projects/${matchedProject.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                  >
                    Explore {matchedProject.shortTitle} Architecture
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
