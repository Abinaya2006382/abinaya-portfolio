import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, Eye, EyeOff, FileText, Maximize2 } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { SectionHeader } from '../layout/SectionHeader';

interface ResumeSectionProps {
  onOpenFullscreen: () => void;
}

export const ResumeSection: React.FC<ResumeSectionProps> = ({ onOpenFullscreen }) => {
  const [previewOpen, setPreviewOpen] = useState(true);

  return (
    <section id="resume" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="My Resume — View & Download"
          title="Original Resume Document"
          subtitle="Inspect my unmodified official resume PDF directly on this page, open it in full screen, or download a copy."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="glass-panel overflow-hidden rounded-3xl"
        >
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-violet-500/20 p-5 sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Abinaya_S_Resume.pdf
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Original uploaded PDF — preserved as-is without alteration
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPreviewOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-200"
              >
                {previewOpen ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {previewOpen ? 'Hide Preview' : 'View Resume'}
              </button>

              <button
                type="button"
                onClick={onOpenFullscreen}
                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-700 transition hover:bg-violet-500/20 dark:text-violet-200"
              >
                <Maximize2 className="h-4 w-4" />
                Full-Screen View
              </button>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-violet-500/40 dark:border-slate-700 dark:text-slate-200"
              >
                <ExternalLink className="h-4 w-4" />
                Open in New Tab
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Abinaya_S_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-violet-600/25 transition hover:from-violet-500 hover:to-indigo-500"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </div>

          {/* Embedded PDF Viewer */}
          {previewOpen && (
            <div className="bg-slate-100/70 p-4 dark:bg-[#070b1d] sm:p-6">
              <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-violet-500/25 bg-white shadow-xl">
                <iframe
                  src={`${PROFILE.resumeUrl}#view=FitH`}
                  title="Abinaya S Resume PDF Preview"
                  className="h-[680px] w-full bg-white"
                />
              </div>
              <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
                If your browser disables inline PDF embedding, use{' '}
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-violet-600 underline dark:text-violet-300"
                >
                  Open in New Tab
                </a>{' '}
                or{' '}
                <a
                  href={PROFILE.resumeUrl}
                  download="Abinaya_S_Resume.pdf"
                  className="font-semibold text-violet-600 underline dark:text-violet-300"
                >
                  Download Resume
                </a>
                .
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
