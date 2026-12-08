import React, { useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  FEATURED_PROJECTS,
  PROFILE,
  SKILLS,
} from '../../data/portfolioData';
import { SectionHeader } from '../layout/SectionHeader';

interface TerminalEntry {
  id: string;
  command: string;
  output: string;
}

const AVAILABLE_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'achievements',
  'certifications',
  'resume',
  'contact',
  'clear',
];

function evaluateCommand(raw: string): string | 'CLEAR' {
  const cmd = raw.trim().toLowerCase();

  switch (cmd) {
    case 'clear':
      return 'CLEAR';
    case 'help':
      return [
        'Available commands:',
        '  help            List all supported commands',
        '  about           Who Abinaya S is & core focus',
        '  skills          Programming, Web, DB, AI/DS & Tools',
        '  projects        Featured projects & GitHub links',
        '  experience      Internship & applied AI exposure',
        '  education       Degree, institution & academic scores',
        '  achievements    Awards & hackathon milestones',
        '  certifications  NPTEL, NASSCOM, Salesforce & Codec',
        '  resume          Resume PDF location & download path',
        '  contact         Email, LinkedIn & GitHub handles',
        '  clear           Clear terminal history',
      ].join('\n');
    case 'about':
      return [
        `${PROFILE.name} — ${PROFILE.tagline}`,
        `Role     : ${PROFILE.headline}`,
        `Location : ${PROFILE.location}`,
        `Languages: ${PROFILE.languages.join(', ')}`,
        '',
        PROFILE.summary,
      ].join('\n');
    case 'skills': {
      const grouped = new Map<string, string[]>();
      for (const s of SKILLS) {
        const list = grouped.get(s.category) ?? [];
        list.push(s.name);
        grouped.set(s.category, list);
      }
      return Array.from(grouped.entries())
        .map(([cat, names]) => `[${cat}] -> ${names.join(', ')}`)
        .join('\n');
    }
    case 'projects':
      return FEATURED_PROJECTS.map(
        (p, idx) =>
          `${idx + 1}. ${p.title} (${p.ownershipType})\n   ${p.description}\n   Repo: ${p.githubUrl}`
      ).join('\n\n');
    case 'experience':
      return EXPERIENCES.map(
        (e) => `• ${e.role} @ ${e.organization} [${e.status}]\n  ${e.summary}`
      ).join('\n\n');
    case 'education':
      return EDUCATION.map(
        (e) => `• ${e.degree}\n  ${e.institution} (${e.period}) | ${e.scoreLabel}: ${e.scoreValue}`
      ).join('\n\n');
    case 'achievements':
      return ACHIEVEMENTS.map(
        (a) => `• ${a.title} — ${a.eventOrVenue}\n  ${a.summary}`
      ).join('\n\n');
    case 'certifications':
      return CERTIFICATIONS.map(
        (c, i) => `${i + 1}. ${c.title} — ${c.issuer}${c.badge ? ` (${c.badge})` : ''}`
      ).join('\n');
    case 'resume':
      return `Original Resume PDF: ${window.location.origin}${PROFILE.resumeUrl}\nTip: Scroll to #resume or press Ctrl+K -> "View Resume Full Screen".`;
    case 'contact':
      return [
        `Email   : ${PROFILE.email}`,
        `LinkedIn: ${PROFILE.linkedin}`,
        `GitHub  : ${PROFILE.github}`,
        `Location: ${PROFILE.location}`,
      ].join('\n');
    case '':
      return '';
    default:
      return `Command not found: "${cmd}". Type "help" to list available commands.`;
  }
}

export const DeveloperTerminalSection: React.FC = () => {
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 'init',
      command: 'help',
      output: evaluateCommand('help') as string,
    },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>(['help']);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [typingOutput, setTypingOutput] = useState<string | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [entries, typingOutput]);

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    const result = evaluateCommand(trimmed);

    if (result === 'CLEAR') {
      setEntries([]);
      setTypingOutput(null);
      setInput('');
      return;
    }

    if (trimmed) {
      setHistory((prev) => [trimmed, ...prev.slice(0, 24)]);
    }
    setHistoryIdx(-1);
    setInput('');

    const newId = `cmd_${Date.now()}`;
    setEntries((prev) => [...prev, { id: newId, command: trimmed || ' ', output: '' }]);

    // Smooth typing effect for terminal output
    let pos = 0;
    const step = Math.max(4, Math.ceil(result.length / 28));
    const timer = window.setInterval(() => {
      pos = Math.min(result.length, pos + step);
      const slice = result.slice(0, pos);
      setTypingOutput(slice);
      setEntries((prev) => prev.map((item) => (item.id === newId ? { ...item, output: slice } : item)));
      if (pos >= result.length) {
        window.clearInterval(timer);
        setTypingOutput(null);
      }
    }, 16);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(input.trim().toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <section id="terminal" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Developer Terminal"
          title="Explore Abinaya's Profile via CLI"
          subtitle="Type any command below, use Tab to autocomplete, Up/Down for history, or click a quick-command chip."
        />

        <div
          className="overflow-hidden rounded-3xl border border-violet-200 bg-white/95 text-slate-800 shadow-xl shadow-violet-900/5"
          onClick={() => inputRef.current?.focus()}
        >
          {/* Terminal Window Chrome */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-violet-200/80 bg-[#f3f1fb] px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-400" />
              <span className="h-3 w-3 rounded-full bg-amber-400" />
              <span className="h-3 w-3 rounded-full bg-emerald-400" />
              <span className="ml-3 flex items-center gap-1.5 font-mono text-xs text-slate-600">
                <TerminalIcon className="h-3.5 w-3.5 text-violet-600" />
                abinaya@portfolio:~
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {AVAILABLE_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    runCommand(cmd);
                  }}
                  className="rounded-md border border-violet-300/80 bg-white px-2 py-0.5 font-mono text-[11px] text-violet-700 transition hover:bg-violet-600 hover:text-white"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          {/* Terminal Body */}
          <div
            ref={bodyRef}
            className="h-96 overflow-y-auto p-5 font-mono text-xs leading-relaxed sm:text-sm"
          >
            {entries.map((entry) => (
              <div key={entry.id} className="mb-4">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-violet-700">abinaya@portfolio:~$</span>
                  <span className="font-semibold text-indigo-700">{entry.command}</span>
                </div>
                {entry.output && (
                  <pre className="mt-1.5 whitespace-pre-wrap text-slate-700">{entry.output}</pre>
                )}
              </div>
            ))}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2"
            >
              <span className="shrink-0 font-semibold text-violet-700">abinaya@portfolio:~$</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                aria-label="Developer terminal command input"
                placeholder="type a command (e.g. projects)..."
                className="w-full bg-transparent text-slate-900 placeholder-slate-400 focus:outline-none"
              />
              <span className="h-4 w-2 animate-pulse bg-violet-600" aria-hidden="true" />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
