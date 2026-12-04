/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { AccessProgramSection } from './components/AccessProgramSection';
import { AssetsSection } from './components/AssetsSection';
import { AtmosphericBackdrop } from './components/AtmosphericBackdrop';
import { ExclusiveToolsSection } from './components/ExclusiveToolsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PublicToolsSection } from './components/PublicToolsSection';
import { WebAppNoticeModal } from './components/WebAppNoticeModal';
import { WikiPage } from './components/WikiPage';

function checkIsWikiRoute(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '/wiki';
}

export default function App() {
  const [webAppModalOpen, setWebAppModalOpen] = useState(false);
  const [isWikiPage] = useState<boolean>(() => checkIsWikiRoute());
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('workbench-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('workbench-theme', theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    const preventEvent = (e: Event) => {
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        const key = e.key.toLowerCase();
        if (key === 'c' || key === 'x' || key === 'a' || key === 's' || key === 'u') {
          e.preventDefault();
        }
      }
    };

    document.addEventListener('copy', preventEvent);
    document.addEventListener('cut', preventEvent);
    document.addEventListener('contextmenu', preventEvent);
    document.addEventListener('selectstart', preventEvent);
    document.addEventListener('dragstart', preventEvent);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('copy', preventEvent);
      document.removeEventListener('cut', preventEvent);
      document.removeEventListener('contextmenu', preventEvent);
      document.removeEventListener('selectstart', preventEvent);
      document.removeEventListener('dragstart', preventEvent);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const openNoticeModal = () => setWebAppModalOpen(true);
  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FAFBF8] text-neutral-900 transition-colors duration-300 dark:bg-black dark:text-neutral-100">
        <AtmosphericBackdrop isDark={theme === 'dark'} />

        <Navbar
          onOpenUnconfiguredWebApp={openNoticeModal}
          theme={theme}
          onToggleTheme={toggleTheme}
          isWikiPage={isWikiPage}
        />

        {isWikiPage ? (
          <WikiPage />
        ) : (
          <main className="relative z-10">
            <HeroSection onOpenUnconfiguredWebApp={openNoticeModal} />
            <AboutSection />
            <PublicToolsSection />
            <ExclusiveToolsSection />
            <AccessProgramSection />
            <AssetsSection />
          </main>
        )}

        <Footer
          onOpenUnconfiguredWebApp={openNoticeModal}
          isWikiPage={isWikiPage}
        />

        <WebAppNoticeModal
          open={webAppModalOpen}
          onClose={() => setWebAppModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
