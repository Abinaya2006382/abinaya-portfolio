import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, CheckCircle2, Eye, GraduationCap, Medal, ShieldCheck, Trophy } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  CertificationItem,
  EDUCATION,
  EXPERIENCES,
} from '../../data/portfolioData';
import { SectionHeader } from '../layout/SectionHeader';
import { CertificateModal } from '../modals/CertificateModal';

export const CredentialsSection: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <>
      {/* EXPERIENCE & INTERNSHIP */}
      <section id="experience" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Experience & Internship"
            title="Practical Exposure in AI & Machine Learning"
            subtitle="Applying academic AI and data science foundations through structured internships and project-oriented technical activities."
          />

          <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-px before:bg-gradient-to-b before:from-violet-500/70 before:to-transparent sm:before:left-6">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08 }}
                className="relative pl-14 sm:pl-16"
              >
                <span className="absolute top-6 left-2.5 flex h-6 w-6 items-center justify-center rounded-full border border-violet-400 bg-violet-600 text-white shadow-md shadow-violet-600/30 sm:left-3.5">
                  <Briefcase className="h-3.5 w-3.5" />
                </span>

                <div className="glass-panel rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {exp.role} — <span className="text-violet-600 dark:text-violet-300">{exp.organization}</span>
                      </h3>
                    </div>
                    <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-xs font-medium text-violet-700 dark:text-violet-300">
                      {exp.status}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS & CERTIFICATIONS */}
      <section id="achievements" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Achievements & Recognition"
            title="Milestones Beyond Classroom Walls"
            subtitle="Competitions, hackathons, and technical presentations that tested collaboration and execution."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {ACHIEVEMENTS.map((ach, idx) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08 }}
                className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/20 to-indigo-500/20 text-violet-600 dark:text-violet-300">
                    {ach.type === 'Competition' ? <Medal className="h-6 w-6" /> : <Trophy className="h-6 w-6" />}
                  </div>
                  <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-violet-700 dark:text-violet-300">
                    {ach.year ? `${ach.type} • ${ach.year}` : ach.type}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {ach.title}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                  {ach.eventOrVenue}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {ach.summary}
                </p>

                {ach.imageAssetUrl && (
                  <img
                    src={ach.imageAssetUrl}
                    alt={ach.title}
                    loading="lazy"
                    className="mt-4 rounded-xl border border-violet-500/20 object-cover"
                  />
                )}
              </motion.div>
            ))}
          </div>

          {/* CERTIFICATIONS */}
          <div id="certifications" className="mt-20">
            <SectionHeader
              eyebrow="Certifications"
              title="Verified Technical Learning & Credentials"
              subtitle="Click any certification card to inspect details and certificate preview support."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.button
                  key={cert.id}
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.05 }}
                  className="glass-panel group flex flex-col justify-between rounded-2xl p-5 text-left transition hover:-translate-y-0.5 hover:border-violet-500/50"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                        <Award className="h-5 w-5" />
                      </span>
                      {cert.badge && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                          <ShieldCheck className="h-3 w-3" />
                          {cert.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-display text-base font-bold text-slate-900 group-hover:text-violet-600 dark:text-white dark:group-hover:text-violet-300">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-violet-600 dark:text-violet-400">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-violet-500/15 pt-3 text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span>{cert.focusAreas.slice(0, 2).join(' • ')}</span>
                    <span className="inline-flex items-center gap-1 text-violet-600 dark:text-violet-300">
                      <Eye className="h-3.5 w-3.5" />
                      Preview
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Education"
            title="Academic Foundation"
            subtitle="Consistent academic performance supporting specialization in Artificial Intelligence and Data Science."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.08 }}
                className="glass-panel rounded-3xl p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-xs font-medium text-violet-700 dark:text-violet-300">
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-violet-600 dark:text-violet-300">
                  {edu.institution}
                </p>

                <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <span>{edu.scoreLabel}:</span>
                  <span>{edu.scoreValue}</span>
                </div>

                <ul className="mt-4 space-y-2">
                  {edu.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CertificateModal certificate={selectedCert} onClose={() => setSelectedCert(null)} />
    </>
  );
};
