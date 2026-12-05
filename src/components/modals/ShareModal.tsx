import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Share2, X } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const url = typeof window !== 'undefined' ? window.location.href : '';

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const nativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${PROFILE.name} — ${PROFILE.tagline}`,
          text: `Explore ${PROFILE.name}'s interactive AI & Data Science portfolio.`,
          url,
        });
      } catch {
        // User cancelled share
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Share portfolio"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-violet-500/30 bg-white p-6 shadow-2xl dark:bg-[#0c1126]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Share2 className="h-5 w-5 text-violet-500" />
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">Share Portfolio</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close share dialog"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-violet-500/10 hover:text-slate-700 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Share Abinaya S&apos;s interactive portfolio with recruiters, teammates, or mentors.
        </p>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-violet-500/20 bg-slate-50 p-2 dark:bg-slate-900/70">
          <input
            readOnly
            value={url}
            aria-label="Portfolio URL"
            className="w-full bg-transparent px-2 font-mono text-xs text-slate-700 focus:outline-none dark:text-slate-300"
          />
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-violet-500"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {typeof navigator !== 'undefined' && 'share' in navigator && (
            <button
              type="button"
              onClick={nativeShare}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-700 hover:bg-violet-500/20 dark:text-violet-200"
            >
              <Share2 className="h-3.5 w-3.5" />
              System Share
            </button>
          )}
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-xs font-semibold text-violet-700 hover:bg-violet-500/20 dark:text-violet-200"
          >
            LinkedIn <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
