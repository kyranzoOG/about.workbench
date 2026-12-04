import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { isConfiguredValue, workbenchConfig } from '../config/workbenchConfig';
import { exclusiveToolsDoc, publicToolsDoc, wikiDoc } from '../data/workbenchDocs';
import { RevealText } from './RevealText';

function TransparentModelVisual({
  path,
  alt,
  index,
}: {
  path: string;
  alt: string;
  index: number;
}) {
  const [loadError, setLoadError] = useState(false);
  const configured = isConfiguredValue(path);
  const showImage = configured && !loadError;

  if (showImage) {
    return (
      <img
        src={path}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setLoadError(true)}
        className="max-h-56 w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] sm:max-h-64"
      />
    );
  }

  return (
    <div className="inline-flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-900/20 px-5 py-6 text-center dark:border-white/15">
      <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
        {`Transparent Model Image ${index + 1}`}
      </p>
      <code className="mt-1.5 break-all font-mono text-[11px] text-[#4D7C0F] dark:text-[#BEF264]">
        {configured && loadError ? `Unable to load: ${path}` : path}
      </code>
    </div>
  );
}

export function WikiPage() {
  const prefersReducedMotion = useReducedMotion();
  const models = workbenchConfig.wiki.modelImages;

  useEffect(() => {
    document.title = 'Workbench Wiki — Created by Kyranzo';
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', 'https://about.workbench.bond/wiki');
    }
  }, []);

  return (
    <main className="relative z-10 pt-28 pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Intro + Transparent Model 1 beside text */}
        <section className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <RevealText>
              <p className="text-xs font-medium text-[#4D7C0F] dark:text-[#BEF264]">
                {wikiDoc.creatorNote}
              </p>
            </RevealText>
            <RevealText delay={0.04}>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-5xl">
                {wikiDoc.title}
              </h1>
            </RevealText>
            <RevealText delay={0.08}>
              <p className="mt-4 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                {wikiDoc.overview}
              </p>
            </RevealText>
            <RevealText delay={0.12}>
              <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400">
                Creator: <strong className="font-semibold text-neutral-900 dark:text-white">{wikiDoc.creator}</strong>
              </p>
            </RevealText>
          </div>

          {/* Transparent Model 1 directly alongside the intro text */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="shrink-0"
          >
            <TransparentModelVisual
              path={models[0].path}
              alt={models[0].alt}
              index={0}
            />
          </motion.div>
        </section>

        {/* Fast Public Tools Overview + Transparent Model 2 beside text */}
        <section className="mt-16 border-t border-neutral-900/10 pt-12 dark:border-white/[0.08]">
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
            <div className="max-w-xl space-y-5">
              <RevealText>
                <h2 className="font-display text-2xl font-semibold text-neutral-950 dark:text-white">
                  Public Tools — Quick Guide
                </h2>
              </RevealText>

              <ul className="space-y-4">
                {publicToolsDoc.map((tool, idx) => (
                  <motion.li
                    key={tool.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 48 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.03,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <p className="text-sm font-semibold text-neutral-950 dark:text-white">
                      <span className="mr-2 font-mono text-xs text-[#4D7C0F] dark:text-[#BEF264] tabular-nums">
                        {tool.number}.
                      </span>
                      {tool.name}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {tool.description}
                    </p>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Transparent Model 2 beside the Public Tools text */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="shrink-0"
            >
              <TransparentModelVisual
                path={models[1].path}
                alt={models[1].alt}
                index={1}
              />
            </motion.div>
          </div>
        </section>

        {/* Fast Exclusive Tools Overview + Transparent Model 3 beside text */}
        <section className="mt-16 border-t border-neutral-900/10 pt-12 dark:border-white/[0.08]">
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
            <div className="max-w-xl space-y-5">
              <RevealText>
                <h2 className="font-display text-2xl font-semibold text-neutral-950 dark:text-white">
                  Exclusive Tools — Quick Guide
                </h2>
              </RevealText>
              <RevealText delay={0.04}>
                <p className="text-xs font-medium text-[#4D7C0F] dark:text-[#BEF264]">
                  Requires a valid Workbench Access Token.
                </p>
              </RevealText>

              <ul className="space-y-4">
                {exclusiveToolsDoc.map((tool, idx) => (
                  <motion.li
                    key={tool.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 48 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <p className="text-sm font-semibold text-neutral-950 dark:text-white">
                      <span className="mr-2 font-mono text-xs text-[#4D7C0F] dark:text-[#BEF264] tabular-nums">
                        {tool.number}.
                      </span>
                      {tool.name}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {tool.description}
                    </p>
                    {tool.extraNote && (
                      <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                        {tool.extraNote}
                      </p>
                    )}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Transparent Model 3 beside the Exclusive Tools text */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="shrink-0"
            >
              <TransparentModelVisual
                path={models[2].path}
                alt={models[2].alt}
                index={2}
              />
            </motion.div>
          </div>
        </section>
      </div>
    </main>
  );
}
