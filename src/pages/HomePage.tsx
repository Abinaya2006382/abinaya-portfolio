import React, { Suspense, lazy } from 'react';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { CredentialsSection } from '../components/sections/CredentialsSection';
import { ResumeSection } from '../components/sections/ResumeSection';
import { ContactSection } from '../components/sections/ContactSection';

const AskAbinayaSection = lazy(() =>
  import('../components/interactive/AskAbinayaSection').then((m) => ({ default: m.AskAbinayaSection }))
);
const DeveloperTerminalSection = lazy(() =>
  import('../components/interactive/DeveloperTerminalSection').then((m) => ({
    default: m.DeveloperTerminalSection,
  }))
);
const ProjectExplorerSection = lazy(() =>
  import('../components/interactive/ProjectExplorerSection').then((m) => ({
    default: m.ProjectExplorerSection,
  }))
);
const BeyondPortfolioSection = lazy(() =>
  import('../components/interactive/BeyondPortfolioSection').then((m) => ({
    default: m.BeyondPortfolioSection,
  }))
);

interface HomePageProps {
  onOpenResumeFullscreen: () => void;
}

const SectionFallback = () => (
  <div className="mx-auto max-w-7xl px-4 py-16">
    <div className="glass-panel h-48 animate-pulse rounded-3xl" />
  </div>
);

export const HomePage: React.FC<HomePageProps> = ({ onOpenResumeFullscreen }) => (
  <main id="main-content">
    <HeroSection />
    <AboutSection />
    <SkillsSection />
    <ProjectsSection />
    <CredentialsSection />
    <ResumeSection onOpenFullscreen={onOpenResumeFullscreen} />
    <Suspense fallback={<SectionFallback />}>
      <AskAbinayaSection />
      <DeveloperTerminalSection />
      <ProjectExplorerSection />
      <BeyondPortfolioSection />
    </Suspense>
    <ContactSection />
  </main>
);
