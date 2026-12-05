import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Users, User } from 'lucide-react';
import { FEATURED_PROJECTS, ProjectItem } from '../../data/portfolioData';
import { SectionHeader } from '../layout/SectionHeader';
import { GithubIcon } from '../icons/BrandIcons';

type FilterCategory = 'All' | ProjectItem['categories'][number];

const FILTERS: FilterCategory[] = ['All', 'Computer Vision', 'AI Agents', 'Industrial AI', 'Full-Stack'];

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterCategory>('All');

  const visibleProjects =
    filter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Featured Projects — My Work Speaks"
            title="Engineering Ideas Into Working Systems"
            subtitle="Explore problem statements, system architectures, verified tech stacks, and honest ownership across individual and collaborative builds."
          />

          <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === cat
                    ? 'border-violet-400 bg-violet-600 text-white shadow-md shadow-violet-600/20'
                    : 'border-violet-500/20 bg-violet-500/5 text-slate-700 hover:border-violet-500/45 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08 }}
              className="glass-panel group flex flex-col justify-between rounded-3xl p-6 transition hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-950/20"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-[11px] font-medium text-violet-700 dark:text-violet-300">
                    {project.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                      project.ownershipType === 'Collaborative Team Project'
                        ? 'border border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                        : 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    {project.ownershipType === 'Collaborative Team Project' ? (
                      <Users className="h-3 w-3" />
                    ) : (
                      <User className="h-3 w-3" />
                    )}
                    {project.ownershipType}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-slate-900 transition group-hover:text-violet-600 dark:text-white dark:group-hover:text-violet-300">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>

                {project.ownershipType === 'Collaborative Team Project' && (
                  <p className="mt-3 rounded-xl border border-amber-500/25 bg-amber-500/5 px-3 py-2 text-xs text-amber-800 dark:text-amber-200">
                    Team build: Clearly distinguishes Abinaya&apos;s collaborative contribution from the broader team&apos;s work.
                  </p>
                )}

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-violet-500/20 bg-violet-500/5 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 6 && (
                    <span className="rounded-lg px-2 py-0.5 font-mono text-[11px] text-slate-500">
                      +{project.techStack.length - 6} more
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-violet-500/15 pt-4">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-violet-500"
                >
                  Deep Dive
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
                >
                  <GithubIcon className="h-4 w-4" />
                  Repository
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
