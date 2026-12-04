import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { isConfiguredValue, workbenchConfig } from '../config/workbenchConfig';
import { navItems } from '../data/workbenchDocs';

interface NavbarProps {
  onOpenUnconfiguredWebApp: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  isWikiPage?: boolean;
}

export function Navbar({
  onOpenUnconfiguredWebApp,
  theme,
  onToggleTheme,
  isWikiPage = false,
}: NavbarProps) {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const webAppConfigured = isConfiguredValue(workbenchConfig.links.webAppUrl);
  const hasLogoAsset = isConfiguredValue(workbenchConfig.brand.logoPath);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isWikiPage) return;

    const sectionElements = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isWikiPage]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    const handlePointerDownOutside = (e: PointerEvent) => {
      const target = e.target as Node;
      const clickedToggle = toggleBtnRef.current?.contains(target) ?? false;
      const clickedDropdown = dropdownRef.current?.contains(target) ?? false;
      if (!clickedToggle && !clickedDropdown) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDownOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDownOutside);
    };
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    if (isWikiPage) {
      window.location.href = `/#${id}`;
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-neutral-900/10 bg-[#FAFBF8]/80 backdrop-blur-xl dark:border-white/[0.08] dark:bg-black/75'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href={isWikiPage ? '/' : '#home'}
          onClick={(e) => {
            if (!isWikiPage) {
              e.preventDefault();
              handleNavClick('home');
            }
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md px-1 font-display text-lg font-semibold tracking-tight text-neutral-950 transition-colors hover:text-[#4D7C0F] dark:text-white dark:hover:text-[#BEF264] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BEF264]/70"
        >
          {hasLogoAsset ? (
            <img
              src={workbenchConfig.brand.logoPath}
              alt="Workbench logo"
              referrerPolicy="no-referrer"
              className="h-6 w-6 rounded object-contain"
            />
          ) : null}
          <span>Workbench</span>
        </a>

        {/* Zone 2: Desktop Single-Line Navigation Links (Main page only) */}
        {!isWikiPage && (
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative shrink-0 whitespace-nowrap rounded py-1 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BEF264]/70 ${
                    isActive
                      ? 'text-[#4D7C0F] dark:text-[#BEF264]'
                      : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#65A30D] dark:bg-[#BEF264]"
                    />
                  )}
                </a>
              );
            })}
          </nav>
        )}

        {/* Zone 3: Open Web App CTA + Always-Visible Top-Right Three-Line Menu */}
        <div className="flex shrink-0 items-center gap-2.5">
          {webAppConfigured ? (
            <a
              href={workbenchConfig.links.webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#BEF264] px-3.5 py-2 text-xs font-semibold text-black transition-all duration-150 hover:bg-[#d2f886] sm:px-4 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BEF264]"
            >
              <span>Open Web App</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenUnconfiguredWebApp}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#BEF264] px-3.5 py-2 text-xs font-semibold text-black transition-all duration-150 hover:bg-[#d2f886] sm:px-4 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BEF264]"
            >
              <span>Open Web App</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          {/* Always-visible Three-Line Menu Toggle in Top-Right Corner */}
          <button
            ref={toggleBtnRef}
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-neutral-900/15 bg-white/75 text-neutral-800 transition-colors hover:border-[#65A30D]/60 hover:text-black dark:border-white/15 dark:bg-white/[0.05] dark:text-neutral-200 dark:hover:border-[#BEF264]/50 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BEF264]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Top-Right Dropdown Panel with Sliding Dark/Light Toggle Switch */}
      <AnimatePresence>
        {menuOpen && (
          <div className="pointer-events-none mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              ref={dropdownRef}
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="wb-glass pointer-events-auto ml-auto mt-2 w-full max-w-xs rounded-2xl p-4 shadow-2xl"
            >
              {/* Sliding Dark / Light Toggle Switch */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-neutral-900/10 bg-black/[0.03] px-3.5 py-2.5 dark:border-white/10 dark:bg-white/[0.04]">
                <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                </span>

                <button
                  type="button"
                  role="switch"
                  aria-checked={theme === 'dark'}
                  aria-label="Toggle dark and light theme"
                  onClick={onToggleTheme}
                  className={`relative inline-flex h-8 w-16 shrink-0 cursor-pointer items-center rounded-full border p-1 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BEF264] ${
                    theme === 'dark'
                      ? 'border-[#BEF264]/40 bg-black/80'
                      : 'border-neutral-900/15 bg-neutral-200/90'
                  }`}
                >
                  <Sun
                    className={`ml-1 h-3.5 w-3.5 transition-opacity ${
                      theme === 'light'
                        ? 'text-neutral-900 opacity-100'
                        : 'text-neutral-400 opacity-50'
                    }`}
                    aria-hidden="true"
                  />
                  <Moon
                    className={`mr-1 ml-auto h-3.5 w-3.5 transition-opacity ${
                      theme === 'dark'
                        ? 'text-[#BEF264] opacity-100'
                        : 'text-neutral-500 opacity-50'
                    }`}
                    aria-hidden="true"
                  />

                  {/* Sliding circular thumb */}
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                    className={`absolute top-1 h-6 w-6 rounded-full shadow-sm ${
                      theme === 'dark'
                        ? 'right-1 bg-[#BEF264]'
                        : 'left-1 bg-white border border-neutral-300'
                    }`}
                  />
                </button>
              </div>

              {/* Navigation Links */}
              {!isWikiPage && (
                <nav
                  aria-label="Menu navigation"
                  className="mt-3 flex flex-col gap-1 border-t border-neutral-900/10 pt-3 dark:border-white/10"
                >
                  {navItems.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.id);
                        }}
                        className={`flex min-h-[40px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#BEF264]/25 text-[#3F6212] dark:bg-[#BEF264]/12 dark:text-[#BEF264]'
                            : 'text-neutral-700 hover:bg-black/[0.04] hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-white/[0.05] dark:hover:text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
