import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  Bot,
  Briefcase,
  Code2,
  FileText,
  FolderGit2,
  GraduationCap,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { FEATURED_PROJECTS, PROFILE, SKILLS } from '../../data/portfolioData';
import { useTheme } from '../../context/ThemeContext';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenResumeFullscreen: () => void;
}

interface PaletteAction {
  id: string;
  label: string;
  hint: string;
  group: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose, onOpenResumeFullscreen }) => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const jumpToSection = (hash: string) => {
    onClose();
    navigate('/');
    window.setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }, 90);
  };

  const actions: PaletteAction[] = useMemo(() => {
    const sectionItems: PaletteAction[] = [
      { id: 'sec-about', label: 'About Me & Journey', hint: '#about', group: 'Sections', icon: <Sparkles className="h-4 w-4" />, run: () => jumpToSection('#about') },
      { id: 'sec-skills', label: 'Technical Skills', hint: '#skills', group: 'Sections', icon: <Code2 className="h-4 w-4" />, run: () => jumpToSection('#skills') },
      { id: 'sec-projects', label: 'Featured Projects', hint: '#projects', group: 'Sections', icon: <FolderGit2 className="h-4 w-4" />, run: () => jumpToSection('#projects') },
      { id: 'sec-exp', label: 'Experience & Education', hint: '#experience', group: 'Sections', icon: <Briefcase className="h-4 w-4" />, run: () => jumpToSection('#experience') },
      { id: 'sec-ach', label: 'Achievements & Certifications', hint: '#achievements', group: 'Sections', icon: <Award className="h-4 w-4" />, run: () => jumpToSection('#achievements') },
      { id: 'sec-edu', label: 'Education (CGPA 8.60)', hint: '#education', group: 'Sections', icon: <GraduationCap className="h-4 w-4" />, run: () => jumpToSection('#education') },
      { id: 'sec-resume', label: 'My Resume (Preview & Download)', hint: '#resume', group: 'Sections', icon: <FileText className="h-4 w-4" />, run: () => jumpToSection('#resume') },
      { id: 'sec-ask', label: 'Ask Abinaya — AI Assistant', hint: '#ask-abinaya', group: 'Interactive', icon: <Bot className="h-4 w-4" />, run: () => jumpToSection('#ask-abinaya') },
      { id: 'sec-term', label: 'Developer Terminal', hint: '#terminal', group: 'Interactive', icon: <Terminal className="h-4 w-4" />, run: () => jumpToSection('#terminal') },
      { id: 'sec-explorer', label: 'Scenario Project Explorer', hint: '#explorer', group: 'Interactive', icon: <Search className="h-4 w-4" />, run: () => jumpToSection('#explorer') },
      { id: 'sec-beyond', label: 'Beyond the Portfolio Zone', hint: '#beyond', group: 'Interactive', icon: <Sparkles className="h-4 w-4" />, run: () => jumpToSection('#beyond') },
      { id: 'sec-contact', label: 'Contact & Connect', hint: '#contact', group: 'Sections', icon: <Mail className="h-4 w-4" />, run: () => jumpToSection('#contact') },
    ];

    const projectItems: PaletteAction[] = FEATURED_PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      label: `Open Project: ${p.title}`,
      hint: p.category,
      group: 'Projects',
      icon: <FolderGit2 className="h-4 w-4 text-violet-400" />,
      run: () => {
        onClose();
        navigate(`/projects/${p.slug}`);
      },
    }));

    const skillItems: PaletteAction[] = SKILLS.slice(0, 8).map((s) => ({
      id: `skill-${s.id}`,
      label: `Skill: ${s.name}`,
      hint: s.category,
      group: 'Skills',
      icon: <Code2 className="h-4 w-4 text-sky-400" />,
      run: () => jumpToSection('#skills'),
    }));

    const utilityItems: PaletteAction[] = [
      {
        id: 'util-resume-full',
        label: 'View Resume Full Screen (PDF)',
        hint: 'Modal',
        group: 'Utilities',
        icon: <FileText className="h-4 w-4 text-emerald-400" />,
        run: () => {
          onClose();
          onOpenResumeFullscreen();
        },
      },
      {
        id: 'util-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        hint: 'Theme',
        group: 'Utilities',
        icon: theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-violet-500" />,
        run: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'util-email',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        group: 'Utilities',
        icon: <Mail className="h-4 w-4 text-violet-400" />,
        run: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          onClose();
        },
      },
    ];

    return [...utilityItems, ...projectItems, ...sectionItems, ...skillItems];
  }, [navigate, onClose, onOpenResumeFullscreen, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/70 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-violet-500/30 bg-white shadow-2xl dark:bg-[#0c1126]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-violet-500/20 px-4 py-3">
          <Search className="h-4 w-4 text-violet-500" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, skill, or action..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none dark:text-white"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded-lg p-1 text-slate-400 hover:bg-violet-500/10 hover:text-slate-700 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">No matching commands found.</p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.run}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition hover:bg-violet-500/12"
              >
                <span className="flex items-center gap-3 font-medium text-slate-800 dark:text-slate-100">
                  <span className="text-violet-500">{item.icon}</span>
                  {item.label}
                </span>
                <span className="rounded-md bg-violet-500/10 px-2 py-0.5 font-mono text-[11px] text-violet-600 dark:text-violet-300">
                  {item.hint}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
