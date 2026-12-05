import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Preloader } from './components/layout/Preloader';
import { BackToTop, CursorGlow, ScrollProgress } from './components/layout/PageUtilities';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CommandPalette } from './components/modals/CommandPalette';
import { ShareModal } from './components/modals/ShareModal';
import { ResumeFullscreenModal } from './components/modals/ResumeFullscreenModal';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

const AppShell: React.FC = () => {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [resumeFullscreen, setResumeFullscreen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="ambient-mesh relative min-h-screen overflow-x-hidden">
      <Preloader />
      <ScrollProgress />
      <CursorGlow />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} onOpenShare={() => setShareOpen(true)} />

      <Routes>
        <Route path="/" element={<HomePage onOpenResumeFullscreen={() => setResumeFullscreen(true)} />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
      <BackToTop />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenResumeFullscreen={() => setResumeFullscreen(true)}
      />
      <ShareModal open={shareOpen} onClose={() => setShareOpen(false)} />
      <ResumeFullscreenModal open={resumeFullscreen} onClose={() => setResumeFullscreen(false)} />
    </div>
  );
};

export const App: React.FC = () => (
  <ThemeProvider>
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  </ThemeProvider>
);

export default App;
