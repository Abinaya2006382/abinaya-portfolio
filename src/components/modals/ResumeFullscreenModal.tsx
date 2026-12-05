import React, { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

interface ResumeFullscreenModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeFullscreenModal: React.FC<ResumeFullscreenModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/90 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Full screen resume viewer"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-violet-500/25 bg-[#090d1f] px-4 py-3 text-white sm:px-6">
        <div className="flex items-center gap-2.5">
          <FileText className="h-5 w-5 text-violet-400" />
          <span className="font-display text-sm font-semibold sm:text-base">
            {PROFILE.name} — Original Resume (PDF)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-200 hover:bg-violet-500/20"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open Tab
          </a>
          <a
            href={PROFILE.resumeUrl}
            download="Abinaya_S_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Exit full screen resume"
            className="rounded-lg border border-slate-700 p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 p-2 sm:p-4">
        <iframe
          src={`${PROFILE.resumeUrl}#view=FitH`}
          title="Abinaya S Resume Fullscreen"
          className="h-full w-full rounded-xl border border-violet-500/25 bg-white"
        />
      </div>
    </div>
  );
};
