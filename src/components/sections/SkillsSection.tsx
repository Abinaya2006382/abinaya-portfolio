import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu, Database, Globe, Keyboard, Layers, Terminal, Wrench } from 'lucide-react';
import { SKILLS, SkillItem } from '../../data/portfolioData';
import { SectionHeader } from '../layout/SectionHeader';

const CATEGORIES: SkillItem['category'][] = [
  'Programming',
  'Web Development',
  'Database',
  'AI & Data Science',
  'Tools',
  'Additional Skills',
];

const CATEGORY_ICON: Record<SkillItem['category'], React.ReactNode> = {
  Programming: <Terminal className="h-4 w-4" />,
  'Web Development': <Globe className="h-4 w-4" />,
  Database: <Database className="h-4 w-4" />,
  'AI & Data Science': <Cpu className="h-4 w-4" />,
  Tools: <Wrench className="h-4 w-4" />,
  'Additional Skills': <Keyboard className="h-4 w-4" />,
};

const STACK_LAYERS = [
  {
    layer: 'Interface & Web Layer',
    skills: ['HTML', 'CSS', 'JavaScript'],
    role: 'Accessible browser UIs, webcam capture, and interactive DAG dashboards.',
  },
  {
    layer: 'Core Programming & APIs',
    skills: ['Python', 'Java', 'C++'],
    role: 'Flask & FastAPI backends, OOP logic, and algorithmic problem solving.',
  },
  {
    layer: 'AI, Vision & Reasoning',
    skills: ['Machine Learning', 'Data Analysis', 'NLP'],
    role: 'MediaPipe landmarks, TensorFlow/Keras classifiers, NetworkX CPM, and sentiment/intent workflows.',
  },
  {
    layer: 'Data & Engineering Workflow',
    skills: ['SQL', 'MySQL', 'GitHub', 'VS Code', 'Excel'],
    role: 'Relational schema design, version control, IDE debugging, and structured data analysis.',
  },
];

export const SkillsSection: React.FC = () => {
  const [activeSkillId, setActiveSkillId] = useState<string>('python');
  const [viewMode, setViewMode] = useState<'cards' | 'stack'>('cards');

  const activeSkill = useMemo(
    () => SKILLS.find((s) => s.id === activeSkillId) ?? SKILLS[0],
    [activeSkillId]
  );

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Technical Skills — Show, Don't Just Tell"
            title="Tools I Build With, Grounded in Real Work"
            subtitle="Click any technology to inspect the projects, coursework, and practical engineering contexts where I have applied it."
          />

          <div className="mb-10 inline-flex rounded-xl border border-violet-500/25 bg-violet-500/5 p-1">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === 'cards'
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Skill Cards
            </button>
            <button
              type="button"
              onClick={() => setViewMode('stack')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === 'stack'
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Stack Architecture Map
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Interactive Cards or Stack Visualization */}
          <div className="lg:col-span-7">
            {viewMode === 'cards' ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {CATEGORIES.map((category) => {
                  const items = SKILLS.filter((s) => s.category === category);
                  return (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      className="glass-panel rounded-2xl p-5"
                    >
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300">
                        {CATEGORY_ICON[category]}
                        <span>{category}</span>
                      </div>

                      <div className="mt-3.5 flex flex-wrap gap-2">
                        {items.map((skill) => {
                          const selected = skill.id === activeSkill.id;
                          return (
                            <button
                              key={skill.id}
                              type="button"
                              onClick={() => setActiveSkillId(skill.id)}
                              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                                selected
                                  ? 'border-violet-400 bg-violet-600 text-white shadow-md shadow-violet-600/25'
                                  : 'border-violet-500/25 bg-violet-500/5 text-slate-800 hover:border-violet-500/50 hover:bg-violet-500/15 dark:text-slate-200'
                              }`}
                            >
                              {skill.name}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-3">
                {STACK_LAYERS.map((layer, index) => (
                  <div key={layer.layer} className="glass-panel rounded-2xl p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-violet-500">LAYER 0{index + 1}</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">{layer.role}</span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                      {layer.layer}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {layer.skills.map((skillName) => {
                        const match = SKILLS.find((s) => s.name === skillName);
                        const selected = match?.id === activeSkill.id;
                        return (
                          <button
                            key={skillName}
                            type="button"
                            onClick={() => match && setActiveSkillId(match.id)}
                            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                              selected
                                ? 'border-violet-400 bg-violet-600 text-white'
                                : 'border-violet-500/25 bg-violet-500/5 text-slate-800 hover:border-violet-500/50 dark:text-slate-200'
                            }`}
                          >
                            {skillName}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Linked Evidence Panel */}
          <div className="lg:col-span-5">
            <motion.div
              key={activeSkill.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="glass-panel sticky top-24 rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-[11px] font-medium text-violet-700 dark:text-violet-300">
                  {CATEGORY_ICON[activeSkill.category]}
                  {activeSkill.category}
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Applied Evidence
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                {activeSkill.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {activeSkill.summary}
              </p>

              <div className="mt-6 space-y-3">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Where I&apos;ve Used {activeSkill.name}
                </h4>
                {activeSkill.applications.map((app) => (
                  <div
                    key={app.title}
                    className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                        {app.title}
                      </span>
                      {app.projectSlug && (
                        <Link
                          to={`/projects/${app.projectSlug}`}
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-violet-600/15 px-2.5 py-1 text-[11px] font-semibold text-violet-700 hover:bg-violet-600 hover:text-white dark:text-violet-300"
                        >
                          Explore <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      )}
                      {app.repoUrl && !app.projectSlug && (
                        <a
                          href={app.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-violet-600/15 px-2.5 py-1 text-[11px] font-semibold text-violet-700 hover:bg-violet-600 hover:text-white dark:text-violet-300"
                        >
                          GitHub <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {app.context}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
