import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Brain,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  FileText,
  FolderGit2,
  Lightbulb,
  MessageSquarePlus,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EXPERIENCES,
  FEATURED_PROJECTS,
  HOW_I_THINK_STEPS,
  QUIZ_QUESTIONS,
  SKILLS,
} from '../../data/portfolioData';
import { SectionHeader } from '../layout/SectionHeader';

type ZoneTab = 'quiz' | 'thinking' | 'world' | 'impression';

export const BeyondPortfolioSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ZoneTab>('quiz');

  // A. Quick Knowledge Challenge state
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answeredIds, setAnsweredIds] = useState<Record<string, boolean>>({});

  // B. How I Think active step
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // D. Leave Your Impression state
  const [impName, setImpName] = useState('');
  const [impEmail, setImpEmail] = useState('');
  const [impMessage, setImpMessage] = useState('');
  const [impStatus, setImpStatus] = useState<{ type: 'idle' | 'submitting' | 'success' | 'error'; text: string }>({
    type: 'idle',
    text: '',
  });

  const currentQ = QUIZ_QUESTIONS[qIndex];

  const handleAnswer = (optIdx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIdx);
    if (!answeredIds[currentQ.id]) {
      setAnsweredIds((prev) => ({ ...prev, [currentQ.id]: true }));
      if (optIdx === currentQ.correctIndex) {
        setScore((s) => s + 1);
      }
    }
  };

  const resetQuiz = () => {
    setQIndex(0);
    setSelectedOpt(null);
    setScore(0);
    setAnsweredIds({});
  };

  const handleImpressionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (impName.trim().length < 2) {
      setImpStatus({ type: 'error', text: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(impEmail.trim())) {
      setImpStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (impMessage.trim().length < 10) {
      setImpStatus({ type: 'error', text: 'Please share a brief message (at least 10 characters).' });
      return;
    }

    setImpStatus({ type: 'submitting', text: 'Submitting your impression...' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: impName.trim(),
          email: impEmail.trim(),
          subject: 'Beyond the Portfolio — Visitor Impression',
          message: impMessage.trim(),
          source: 'leave-your-impression',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Submission failed.');
      }
      setImpStatus({
        type: 'success',
        text: data.notice || 'Thank you! Your impression was recorded.',
      });
      setImpName('');
      setImpEmail('');
      setImpMessage('');
    } catch (err) {
      setImpStatus({
        type: 'error',
        text:
          err instanceof Error
            ? `${err.message} (Ensure the backend API server is running or email abinayapasuvai@gmail.com directly.)`
            : 'Unable to submit right now.',
      });
    }
  };

  const scrollToSection = (hash: string) => {
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="beyond" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Beyond the Portfolio — Interactive Zone"
          title="Experience How I Think, Solve &amp; Build"
          subtitle="Four interactive experiences designed to go beyond static bullet points."
        />

        {/* Zone Tabs */}
        <div className="mb-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { id: 'quiz' as ZoneTab, label: 'A. Quick Knowledge Challenge', icon: <Brain className="h-4 w-4" /> },
            { id: 'thinking' as ZoneTab, label: 'B. How I Think', icon: <Lightbulb className="h-4 w-4" /> },
            { id: 'world' as ZoneTab, label: 'C. Explore My World', icon: <Compass className="h-4 w-4" /> },
            { id: 'impression' as ZoneTab, label: 'D. Leave Your Impression', icon: <MessageSquarePlus className="h-4 w-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-xs font-semibold transition ${
                activeTab === tab.id
                  ? 'border-violet-400 bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/20'
                  : 'glass-panel text-slate-700 hover:border-violet-500/45 dark:text-slate-200'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8">
          {/* A. QUICK KNOWLEDGE CHALLENGE */}
          {activeTab === 'quiz' && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-violet-600 dark:text-violet-400">
                    Question {qIndex + 1} of {QUIZ_QUESTIONS.length} • {currentQ.topic}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {currentQ.question}
                  </h3>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-xs font-semibold text-violet-700 dark:text-violet-200">
                    Score: {score}/{QUIZ_QUESTIONS.length}
                  </span>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-violet-500"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {currentQ.options.map((opt, idx) => {
                  const chosen = selectedOpt === idx;
                  const isRight = idx === currentQ.correctIndex;
                  let style = 'border-violet-500/20 bg-violet-500/5 hover:border-violet-500/50';
                  if (selectedOpt !== null) {
                    if (isRight) style = 'border-emerald-500/60 bg-emerald-500/15';
                    else if (chosen) style = 'border-rose-500/60 bg-rose-500/10';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={selectedOpt !== null}
                      onClick={() => handleAnswer(idx)}
                      className={`flex items-start gap-3 rounded-2xl border p-4 text-left text-sm transition ${style}`}
                    >
                      <span className="mt-0.5 font-mono text-xs font-bold text-violet-500">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span className="text-slate-800 dark:text-slate-200">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-violet-500/25 bg-violet-500/5 p-4">
                  <div className="flex items-start gap-2.5">
                    {selectedOpt === currentQ.correctIndex ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                    ) : (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-500" />
                    )}
                    <p className="text-sm text-slate-700 dark:text-slate-200">{currentQ.explanation}</p>
                  </div>
                  {qIndex < QUIZ_QUESTIONS.length - 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        setQIndex((i) => i + 1);
                        setSelectedOpt(null);
                      }}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                    >
                      Next Question <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* B. HOW I THINK */}
          {activeTab === 'thinking' && (
            <div>
              <div className="max-w-3xl">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                  Case Problem: Real-Time Sign-to-Speech Accessibility Under Noisy Webcam Conditions
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                  Step-by-Step Engineering Reasoning
                </h3>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="space-y-2.5 lg:col-span-5">
                  {HOW_I_THINK_STEPS.map((st, idx) => (
                    <button
                      key={st.step}
                      type="button"
                      onClick={() => setActiveStepIdx(idx)}
                      className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition ${
                        activeStepIdx === idx
                          ? 'border-violet-500/60 bg-violet-600/15'
                          : 'border-violet-500/15 hover:border-violet-500/40'
                      }`}
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-600 font-mono text-xs font-bold text-white">
                        {st.step}
                      </span>
                      <div>
                        <span className="block font-display text-sm font-bold text-slate-900 dark:text-white">
                          {st.title}
                        </span>
                        <span className="block text-xs text-slate-500 dark:text-slate-400">{st.subtitle}</span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-violet-500/25 bg-violet-500/5 p-6 lg:col-span-7">
                  <div>
                    <span className="font-mono text-xs font-semibold text-violet-600 dark:text-violet-400">
                      STEP {HOW_I_THINK_STEPS[activeStepIdx].step}
                    </span>
                    <h4 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {HOW_I_THINK_STEPS[activeStepIdx].title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {HOW_I_THINK_STEPS[activeStepIdx].detail}
                    </p>
                  </div>
                  <div className="mt-6 rounded-xl border border-violet-500/20 bg-white/70 px-4 py-3 font-mono text-xs text-violet-800 dark:bg-slate-900/60 dark:text-violet-200">
                    {HOW_I_THINK_STEPS[activeStepIdx].artifact}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* C. EXPLORE MY WORLD */}
          {activeTab === 'world' && (
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Explore My World — Interactive Navigation Hub
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Jump directly into any pillar of Abinaya&apos;s technical showcase.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('#projects')}
                  className="rounded-2xl border border-violet-500/25 bg-violet-500/5 p-5 text-left transition hover:border-violet-500/60 hover:bg-violet-500/10"
                >
                  <FolderGit2 className="h-6 w-6 text-violet-500" />
                  <h4 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
                    {FEATURED_PROJECTS.length} Featured AI Projects
                  </h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Sign Speak AI 2.0, Academic Planning Agent, and collaborative Oil-Twin AI.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('#skills')}
                  className="rounded-2xl border border-violet-500/25 bg-violet-500/5 p-5 text-left transition hover:border-violet-500/60 hover:bg-violet-500/10"
                >
                  <Code2 className="h-6 w-6 text-sky-500" />
                  <h4 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
                    {SKILLS.length} Verified Technical Skills
                  </h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Python, Java, C++, SQL/MySQL, ML, NLP, Data Analysis, Web &amp; Bilingual Typing.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('#experience')}
                  className="rounded-2xl border border-violet-500/25 bg-violet-500/5 p-5 text-left transition hover:border-violet-500/60 hover:bg-violet-500/10"
                >
                  <Briefcase className="h-6 w-6 text-emerald-500" />
                  <h4 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
                    {EXPERIENCES.length} Internship Credentials
                  </h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    AI/ML Intern at Cybernaut &amp; Artificial Intelligence Intern at Codec Technologies.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('#achievements')}
                  className="rounded-2xl border border-violet-500/25 bg-violet-500/5 p-5 text-left transition hover:border-violet-500/60 hover:bg-violet-500/10"
                >
                  <Award className="h-6 w-6 text-amber-500" />
                  <h4 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
                    {ACHIEVEMENTS.length} Recognitions &amp; {CERTIFICATIONS.length} Certifications
                  </h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    CIT 2nd Prize, HackFusion 2026 Grand Finale shortlist, NPTEL, NASSCOM &amp; Trailhead.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('#resume')}
                  className="rounded-2xl border border-violet-500/25 bg-violet-500/5 p-5 text-left transition hover:border-violet-500/60 hover:bg-violet-500/10"
                >
                  <FileText className="h-6 w-6 text-violet-500" />
                  <h4 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
                    Official Resume PDF
                  </h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Inline preview, full-screen reader, and direct PDF download.
                  </p>
                </button>

                <Link
                  to="/projects/sign-speak-ai-2-0"
                  className="rounded-2xl border border-violet-500/25 bg-violet-500/5 p-5 text-left transition hover:border-violet-500/60 hover:bg-violet-500/10"
                >
                  <ArrowRight className="h-6 w-6 text-fuchsia-500" />
                  <h4 className="mt-3 font-display text-base font-bold text-slate-900 dark:text-white">
                    Flagship Case Study
                  </h4>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                    Dive straight into Sign Speak AI 2.0 architecture, ER diagram &amp; repo specs.
                  </p>
                </Link>
              </div>
            </div>
          )}

          {/* D. LEAVE YOUR IMPRESSION */}
          {activeTab === 'impression' && (
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Leave Your Impression
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Recruiter feedback, technical comments, or collaboration ideas are always welcome. Only your name, email, and message are requested—no unnecessary personal information is collected.
                </p>
              </div>

              <form onSubmit={handleImpressionSubmit} className="space-y-4 lg:col-span-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    value={impName}
                    onChange={(e) => setImpName(e.target.value)}
                    placeholder="Your Name"
                    aria-label="Your Name"
                    required
                    className="rounded-xl border border-violet-500/25 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none dark:bg-slate-900/70 dark:text-white"
                  />
                  <input
                    type="email"
                    value={impEmail}
                    onChange={(e) => setImpEmail(e.target.value)}
                    placeholder="Your Email"
                    aria-label="Your Email"
                    required
                    className="rounded-xl border border-violet-500/25 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none dark:bg-slate-900/70 dark:text-white"
                  />
                </div>
                <textarea
                  rows={3}
                  value={impMessage}
                  onChange={(e) => setImpMessage(e.target.value)}
                  placeholder="Share your impression, feedback, or collaboration enquiry..."
                  aria-label="Your impression or feedback"
                  required
                  className="w-full rounded-xl border border-violet-500/25 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-violet-500 focus:outline-none dark:bg-slate-900/70 dark:text-white"
                />

                {impStatus.type !== 'idle' && (
                  <p
                    className={`rounded-xl px-4 py-2.5 text-xs font-medium ${
                      impStatus.type === 'success'
                        ? 'border border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : impStatus.type === 'error'
                        ? 'border border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                        : 'border border-violet-500/30 bg-violet-500/10 text-violet-700 dark:text-violet-300'
                    }`}
                  >
                    {impStatus.text}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={impStatus.type === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  {impStatus.type === 'submitting' ? 'Sending...' : 'Submit Impression'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
