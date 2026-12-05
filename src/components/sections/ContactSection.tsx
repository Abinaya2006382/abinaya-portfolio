import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { SectionHeader } from '../layout/SectionHeader';
import { GithubIcon, LinkedinIcon } from '../icons/BrandIcons';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'submitting' | 'success' | 'error'; text: string }>({
    type: 'idle',
    text: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setStatus({ type: 'error', text: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (message.trim().length < 10) {
      setStatus({ type: 'error', text: 'Please write a message of at least 10 characters.' });
      return;
    }

    setStatus({ type: 'submitting', text: 'Submitting message...' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim() || 'Portfolio Contact Enquiry',
          message: message.trim(),
          source: 'contact-section',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Unable to submit message.');
      }
      setStatus({
        type: 'success',
        text: data.notice || 'Message recorded.',
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setStatus({
        type: 'error',
        text:
          err instanceof Error
            ? `${err.message} You can also reach me directly at ${PROFILE.email}.`
            : `Unable to submit via backend. Please email ${PROFILE.email} directly.`,
      });
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact & Connect"
          title="Let's Build Something Meaningful"
          subtitle="Open to AI/ML internships, software engineering roles, collaborative builds, and technical conversations."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="glass-panel flex items-center justify-between rounded-2xl p-5 transition hover:border-violet-500/50"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">Email</span>
                  <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    {PROFILE.email}
                  </span>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel flex items-center justify-between rounded-2xl p-5 transition hover:border-violet-500/50"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                  <LinkedinIcon className="h-5 w-5" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">LinkedIn</span>
                  <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    linkedin.com/in/abinaya04
                  </span>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel flex items-center justify-between rounded-2xl p-5 transition hover:border-violet-500/50"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                  <GithubIcon className="h-5 w-5" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">GitHub</span>
                  <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    github.com/Abinaya2006382
                  </span>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-slate-400" />
            </a>

            <div className="glass-panel flex items-center gap-3.5 rounded-2xl p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-600 dark:text-violet-300">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-xs font-medium text-slate-500 dark:text-slate-400">Location</span>
                <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                  {PROFILE.location}
                </span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">Send a Message</h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Validated and handled by the portfolio backend API.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Name
                </label>
                <input
                  id="contact-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-violet-500/25 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none dark:bg-slate-900/70 dark:text-white"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-violet-500/25 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none dark:bg-slate-900/70 dark:text-white"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Subject
              </label>
              <input
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship opportunity, collaboration, or question"
                className="w-full rounded-xl border border-violet-500/25 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none dark:bg-slate-900/70 dark:text-white"
              />
            </div>

            <div className="mt-4">
              <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                placeholder="Write your message here..."
                className="w-full rounded-xl border border-violet-500/25 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none dark:bg-slate-900/70 dark:text-white"
              />
            </div>

            {status.type !== 'idle' && (
              <div
                className={`mt-4 flex items-start gap-2 rounded-xl px-4 py-3 text-xs font-medium ${
                  status.type === 'success'
                    ? 'border border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                    : status.type === 'error'
                    ? 'border border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                    : 'border border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300'
                }`}
              >
                {status.type === 'success' && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
                <span>{status.text}</span>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status.type === 'submitting'}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>

              <a
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(subject || 'Connecting via Portfolio')}`}
                className="inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2.5 text-xs font-semibold text-violet-700 hover:bg-violet-500/20 dark:text-violet-200"
              >
                <Mail className="h-4 w-4" />
                Open in Mail App
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
