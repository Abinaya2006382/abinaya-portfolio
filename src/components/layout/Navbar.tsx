import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Command, Menu, Moon, Share2, Sun, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { PROFILE } from '../../data/portfolioData';

interface NavbarProps {
  onOpenPalette: () => void;
  onOpenShare: () => void;
}

const NAV_LINKS = [
  { label: 'About', hash: '#about' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Experience', hash: '#experience' },
  { label: 'Resume', hash: '#resume' },
  { label: 'Ask AI', hash: '#ask-abinaya' },
  { label: 'Terminal', hash: '#terminal' },
  { label: 'Connect', hash: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenPalette, onOpenShare }) => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-violet-500/20 bg-white/80 py-3 shadow-lg shadow-violet-950/5 backdrop-blur-xl dark:bg-[#050816]/85'
          : 'bg-transparent py-4'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/40 bg-violet-600/15 font-display text-sm font-bold text-violet-600 transition group-hover:border-violet-400 group-hover:bg-violet-600 group-hover:text-white dark:text-violet-300">
            {PROFILE.initials}
          </span>
          <div className="hidden sm:block">
            <span className="block font-display text-sm font-bold tracking-wide text-slate-900 dark:text-white">
              {PROFILE.name}
            </span>
            <span className="block text-[10px] font-medium tracking-wider text-violet-600 dark:text-violet-400">
              BEYOND A RESUME
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <button
              key={item.hash}
              type="button"
              onClick={() => handleNavClick(item.hash)}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:bg-violet-500/10 hover:text-violet-700 dark:text-slate-300 dark:hover:text-violet-300"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl+K)"
            className="hidden items-center gap-2 rounded-xl border border-violet-500/25 bg-violet-500/5 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-violet-500/50 hover:bg-violet-500/10 dark:text-slate-300 sm:flex"
          >
            <Command className="h-3.5 w-3.5 text-violet-500" />
            <span>Search</span>
            <kbd className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenShare}
            aria-label="Share portfolio"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/5 text-slate-700 transition hover:border-violet-500/50 hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
          >
            <Share2 className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/5 text-slate-700 transition hover:border-violet-500/50 hover:text-violet-600 dark:text-slate-300 dark:hover:text-violet-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-300" /> : <Moon className="h-4 w-4 text-violet-600" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/25 bg-violet-500/5 text-slate-700 dark:text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-violet-500/20 bg-white/95 px-4 py-4 backdrop-blur-xl dark:bg-[#070b1e]/95 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => handleNavClick(item.hash)}
                className="rounded-xl border border-violet-500/15 bg-violet-500/5 px-3 py-2.5 text-left text-sm font-medium text-slate-800 hover:bg-violet-500/15 dark:text-slate-200"
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPalette();
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-violet-500/30 bg-violet-600/15 py-2.5 text-sm font-medium text-violet-700 dark:text-violet-200"
          >
            <Command className="h-4 w-4" />
            Open Command Palette
          </button>
        </div>
      )}
    </header>
  );
};
