import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { isConfiguredValue, workbenchConfig } from '../config/workbenchConfig';
import { overviewDoc } from '../data/workbenchDocs';
import { HeroCubeCanvas } from './HeroCubeCanvas';

interface HeroSectionProps {
  onOpenUnconfiguredWebApp: () => void;
}

export function HeroSection({ onOpenUnconfiguredWebApp }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      scrollProgressRef.current = latest;
    });
  }, [scrollYProgress]);

  const webAppConfigured = isConfiguredValue(workbenchConfig.links.webAppUrl);

  const handleExploreClick = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative z-10 flex min-h-[calc(100vh-2rem)] flex-col items-center justify-center px-4 pt-20 pb-10 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Heading */}
        <motion.h1
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-6xl lg:text-7xl [text-wrap:balance]"
        >
          {overviewDoc.title}
        </motion.h1>

        {/* Simple 3D Cube directly below the Workbench heading, visible on initial load */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="my-1 h-[280px] w-[280px] sm:h-[340px] sm:w-[340px] lg:h-[380px] lg:w-[380px]"
        >
          <HeroCubeCanvas
            scrollProgressRef={scrollProgressRef}
            reducedMotion={prefersReducedMotion}
          />
        </motion.div>

        {/* Tagline & Actions */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl font-display text-lg font-medium text-neutral-700 dark:text-neutral-100 sm:text-xl [text-wrap:balance]"
        >
          <em>{overviewDoc.tagline}</em>
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={handleExploreClick}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-neutral-900/15 bg-white/75 px-5 py-2.5 text-sm font-semibold text-neutral-900 backdrop-blur-md transition-colors hover:border-[#65A30D]/60 hover:bg-white dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-[#BEF264]/50 dark:hover:bg-white/[0.08]"
          >
            <span>Explore Workbench</span>
            <ArrowDown className="h-4 w-4 text-[#4D7C0F] dark:text-[#BEF264]" aria-hidden="true" />
          </button>

          {webAppConfigured ? (
            <a
              href={workbenchConfig.links.webAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#BEF264] px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-[#d2f886]"
            >
              <span>Open Web App</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenUnconfiguredWebApp}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#BEF264] px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-[#d2f886]"
            >
              <span>Open Web App</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
