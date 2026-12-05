import React, { useEffect } from 'react';
import { Award, FileCheck2, Info, X } from 'lucide-react';
import { CertificationItem } from '../../data/portfolioData';

interface CertificateModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  useEffect(() => {
    if (!certificate) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate details: ${certificate.title}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-violet-500/30 bg-white p-6 shadow-2xl dark:bg-[#0c1126]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-500">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                {certificate.issuer}
              </span>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">{certificate.title}</h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-violet-500/10 hover:text-slate-700 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {certificate.badge && (
          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <FileCheck2 className="h-3.5 w-3.5" />
            {certificate.badge}
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {certificate.focusAreas.map((area) => (
            <span
              key={area}
              className="rounded-lg border border-violet-500/20 bg-violet-500/5 px-2.5 py-1 text-xs text-slate-700 dark:text-slate-300"
            >
              {area}
            </span>
          ))}
        </div>

        {certificate.certificateAssetUrl ? (
          <div className="mt-5 overflow-hidden rounded-xl border border-violet-500/20">
            <img
              src={certificate.certificateAssetUrl}
              alt={`${certificate.title} certificate`}
              className="max-h-80 w-full object-contain bg-slate-950"
            />
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-dashed border-violet-500/30 bg-violet-500/5 p-5 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex items-start gap-2.5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Original Certificate Document Pending Attachment</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {certificate.note} In keeping with strict authenticity, no synthetic or placeholder certificate image is generated.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
