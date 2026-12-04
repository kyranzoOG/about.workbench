import { ArrowUpRight } from 'lucide-react';
import { isConfiguredValue, workbenchConfig } from '../config/workbenchConfig';
import { navItems, overviewDoc } from '../data/workbenchDocs';

interface FooterProps {
  onOpenUnconfiguredWebApp: () => void;
  isWikiPage?: boolean;
}

export function Footer({ onOpenUnconfiguredWebApp, isWikiPage = false }: FooterProps) {
  const webAppConfigured = isConfiguredValue(workbenchConfig.links.webAppUrl);
  const hasLogoAsset = isConfiguredValue(workbenchConfig.brand.logoPath);

  const handleNavClick = (id: string) => {
    if (isWikiPage) {
      window.location.href = `/#${id}`;
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative z-10 border-t border-neutral-900/10 bg-[#FAFBF8]/85 py-12 backdrop-blur-xl dark:border-white/[0.08] dark:bg-black/80">
      <div className="mx-auto flex max-w-5xl flex-col justify-between gap-8 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            {hasLogoAsset ? (
              <img
                src={workbenchConfig.brand.logoPath}
                alt="Workbench logo"
                referrerPolicy="no-referrer"
                className="h-6 w-6 rounded object-contain"
              />
            ) : null}
            <span className="font-display text-lg font-semibold text-neutral-950 dark:text-white">
              {overviewDoc.title}
            </span>
          </div>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
            {overviewDoc.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={isWikiPage ? `/#${item.id}` : `#${item.id}`}
              onClick={(e) => {
                if (!isWikiPage) {
                  e.preventDefault();
                  handleNavClick(item.id);
                }
              }}
              className="text-xs text-neutral-600 transition-colors hover:text-[#4D7C0F] dark:text-neutral-300 dark:hover:text-[#BEF264]"
            >
              {item.label}
            </a>
          ))}

          {webAppConfigured ? (
            <a
              href={workbenchConfig.links.webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg bg-[#BEF264] px-3.5 py-2 text-xs font-semibold text-black transition-colors hover:bg-[#d2f886]"
            >
              <span>Open Web App</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenUnconfiguredWebApp}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#BEF264] px-3.5 py-2 text-xs font-semibold text-black transition-colors hover:bg-[#d2f886]"
            >
              <span>Open Web App</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
