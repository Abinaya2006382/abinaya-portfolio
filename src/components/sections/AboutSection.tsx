import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Code2, GraduationCap, MapPin, Sparkles, UserCheck } from 'lucide-react';
import { JOURNEY_TIMELINE, JourneyStep, PROFILE } from '../../data/portfolioData';
import { SectionHeader } from '../layout/SectionHeader';

const KIND_ICON: Record<JourneyStep['kind'], React.ReactNode> = {
  education: <GraduationCap className="h-4 w-4" />,
  internship: <Briefcase className="h-4 w-4" />,
  certification: <UserCheck className="h-4 w-4" />,
  project: <Code2 className="h-4 w-4" />,
  achievement: <Award className="h-4 w-4" />,
};

export const AboutSection: React.FC = () => {
  const [selectedStepId, setSelectedStepId] = useState<string>(JOURNEY_TIMELINE[1].id);
  const selectedStep = JOURNEY_TIMELINE.find((s) => s.id === selectedStepId) ?? JOURNEY_TIMELINE[0];

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me — My Story"
          title="Curiosity in Data, Discipline in Engineering"
          subtitle="Exploring Artificial Intelligence and Data Science through practical systems, collaborative projects, and continuous technical growth."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative + Quick Verified Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="flex items-center gap-4">
              <img
                src={PROFILE.photoUrl}
                alt="Portrait of Abinaya S"
                loading="lazy"
                className="h-16 w-16 rounded-2xl border border-violet-500/35 object-cover object-top"
              />
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{PROFILE.name}</h3>
                <p className="flex items-center gap-1.5 text-xs font-medium text-violet-600 dark:text-violet-300">
                  <MapPin className="h-3.5 w-3.5" />
                  {PROFILE.location}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                I am pursuing my <strong>B.Tech in Artificial Intelligence and Data Science</strong> at V.S.B. Engineering College (2024–2028, CGPA 8.60). My fascination with AI comes from seeing algorithms move off slides and solve real human challenges.
              </p>
              <p>
                With a foundation in <strong>Python, Java, C++, SQL, and full-stack web technologies</strong>, I focus on developing practical AI-based applications—ranging from real-time computer vision accessibility tools to dependency-aware project reasoning agents.
              </p>
              <p>
                Alongside independent builds, I value <strong>collaborative engineering</strong>—working with teammates on industrial digital twin ideas like Oil-Twin AI and hackathon challenges like HackFusion 2026 while continuously expanding my knowledge through NPTEL, NASSCOM, and industry internships.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-violet-500/20 pt-5">
              <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-3">
                <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">Languages</span>
                <span className="mt-1 block font-display text-sm font-semibold text-slate-900 dark:text-white">
                  {PROFILE.languages.join(' & ')}
                </span>
              </div>
              <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-3">
                <span className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">B.Tech CGPA</span>
                <span className="mt-1 block font-display text-sm font-semibold text-slate-900 dark:text-white">
                  8.60 (2024–2028)
                </span>
              </div>
            </div>
          </motion.div>

          {/* Interactive "My Journey" Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-violet-500" />
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">My Journey</h3>
              </div>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                Click any milestone to inspect
              </span>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-12">
              <div className="space-y-2 md:col-span-6">
                {JOURNEY_TIMELINE.map((step) => {
                  const active = step.id === selectedStepId;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setSelectedStepId(step.id)}
                      className={`flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? 'border-violet-500/60 bg-violet-600/15 shadow-sm shadow-violet-500/10'
                          : 'border-violet-500/15 bg-transparent hover:border-violet-500/35 hover:bg-violet-500/5'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                          active
                            ? 'bg-violet-600 text-white'
                            : 'bg-violet-500/15 text-violet-600 dark:text-violet-300'
                        }`}
                      >
                        {KIND_ICON[step.kind]}
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[11px] font-medium text-violet-600 dark:text-violet-400">
                          {step.period}
                        </span>
                        <span className="block truncate font-display text-sm font-semibold text-slate-900 dark:text-white">
                          {step.title}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-violet-500/25 bg-violet-500/5 p-5 md:col-span-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] text-violet-700 dark:text-violet-300">
                    {KIND_ICON[selectedStep.kind]}
                    {selectedStep.period}
                  </span>
                  <h4 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {selectedStep.title}
                  </h4>
                  <p className="mt-1 text-xs font-semibold text-violet-600 dark:text-violet-300">
                    {selectedStep.subtitle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {selectedStep.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-violet-500/20 pt-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Verified academic &amp; project milestone
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
