import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  ShieldAlert,
  User,
  Users,
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { GithubIcon } from '../components/icons/BrandIcons';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setActiveNodeId(project?.architectureNodes[0]?.id ?? null);
  }, [slug, project]);

  if (!project) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 pt-28 text-center">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">Project Not Found</h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          The project route you requested does not match one of Abinaya&apos;s featured case studies.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-500"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Showcase
        </Link>
      </div>
    );
  }

  return (
    <main id="main-content" className="mx-auto max-w-6xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-200"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Portfolio Projects
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 glass-panel rounded-3xl p-6 sm:p-10"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-xs font-semibold text-violet-700 dark:text-violet-300">
            {project.category}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              project.ownershipType === 'Collaborative Team Project'
                ? 'border border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                : 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
            }`}
          >
            {project.ownershipType === 'Collaborative Team Project' ? (
              <Users className="h-3.5 w-3.5" />
            ) : (
              <User className="h-3.5 w-3.5" />
            )}
            {project.ownershipType}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          {project.tagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 hover:from-violet-500 hover:to-indigo-500"
          >
            <GithubIcon className="h-4 w-4" />
            View GitHub Repository
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {project.repoStatusNote}
          </span>
        </div>
      </motion.div>

      {/* Overview, Problem, Solution */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="glass-panel rounded-3xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Project Overview</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.overview}</p>
        </div>
        <div className="glass-panel rounded-3xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Problem Statement</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.problemStatement}</p>
        </div>
        <div className="glass-panel rounded-3xl p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">Proposed Solution</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.proposedSolution}</p>
        </div>
      </div>

      {/* System Architecture Workflow Diagram */}
      <section className="mt-8 glass-panel rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-violet-500" />
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              System Architecture &amp; Data Flow
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">End-to-End Pipeline</span>
        </div>

        <div className="mt-6 flex flex-col items-stretch gap-3 md:flex-row md:items-center">
          {project.architectureNodes.map((node, index) => {
            const isSelected = activeNodeId === node.id;
            return (
              <React.Fragment key={node.id}>
                <button
                  type="button"
                  onClick={() => setActiveNodeId(node.id)}
                  className={`flex-1 rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-violet-400 bg-violet-600/15 shadow-lg shadow-violet-600/15'
                      : 'border-violet-500/25 bg-violet-500/5 hover:border-violet-500/50'
                  }`}
                >
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    0{index + 1} • {node.layer}
                  </span>
                  <h3 className="mt-1.5 font-display text-sm font-bold text-slate-900 dark:text-white">
                    {node.label}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {node.detail}
                  </p>
                </button>
                {index < project.architectureNodes.length - 1 && (
                  <div className="flex shrink-0 items-center justify-center text-violet-500" aria-hidden="true">
                    <ArrowRight className="h-4 w-4 rotate-90 md:rotate-0" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <p className="mt-4 font-mono text-xs text-slate-500 dark:text-slate-400">
          Note: {project.architectureNote}
        </p>
      </section>

      {/* Key Features, Tech Stack & Role/Contributions */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">Key Features</h2>
          <ul className="mt-4 space-y-3">
            {project.keyFeatures.map((feat) => (
              <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-violet-500/20 pt-6">
            <div className="flex items-center gap-2">
              <Cpu className="h-5 w-5 text-violet-500" />
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">Technology Stack</h2>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-violet-500/25 bg-violet-500/10 px-3 py-1.5 font-mono text-xs font-medium text-violet-800 dark:text-violet-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-5">
          <div className="flex items-center gap-2">
            <GitBranch className="h-5 w-5 text-violet-500" />
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              My Role &amp; Contributions
            </h2>
          </div>
          <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300">
            {project.roleTitle}
          </p>

          {project.ownershipType === 'Collaborative Team Project' && (
            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-200">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                This project is a collaborative team effort. Abinaya credits the full team and does not claim sole ownership.
              </span>
            </div>
          )}

          <ul className="mt-4 space-y-3">
            {project.contributions.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Verified Diagrams / Demo & Asset Section */}
      <section className="mt-8 glass-panel rounded-3xl p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Verified Diagrams &amp; Repository Artifacts
        </h2>

        {project.verifiedAssets.length > 0 ? (
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {project.verifiedAssets.map((asset) => (
              <div key={asset.title} className="rounded-2xl border border-violet-500/25 bg-violet-500/5 p-4">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">{asset.title}</h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{asset.caption}</p>
                {asset.src && (
                  <img
                    src={asset.src}
                    alt={asset.title}
                    loading="lazy"
                    className="mt-3 max-h-96 w-full rounded-xl border border-violet-500/20 bg-white object-contain p-2"
                  />
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            No live screenshots are attached for this repository yet. In keeping with strict authenticity, synthetic or mock screenshots are never fabricated—inspect the repository or project architecture above for verified technical scope.
          </p>
        )}
      </section>
    </main>
  );
};
