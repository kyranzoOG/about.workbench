import { motion, useReducedMotion } from 'motion/react';
import { overviewDoc } from '../data/workbenchDocs';
import { RevealText } from './RevealText';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative z-10 border-t border-neutral-900/10 py-16 dark:border-white/[0.06] sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 72 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="wb-glass rounded-3xl p-6 sm:p-9"
        >
          <RevealText>
            <p className="text-xs font-medium text-[#4D7C0F] dark:text-[#BEF264]">
              Project Overview
            </p>
          </RevealText>

          <RevealText delay={0.05}>
            <p className="mt-4 text-lg leading-relaxed text-neutral-950 dark:text-white sm:text-xl">
              {overviewDoc.summary}
            </p>
          </RevealText>

          <RevealText delay={0.1}>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-base">
              {overviewDoc.audience}
            </p>
          </RevealText>

          <RevealText delay={0.14}>
            <p className="mt-6 text-sm font-medium text-neutral-800 dark:text-neutral-200">
              {overviewDoc.presentationIntro}
            </p>
          </RevealText>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {overviewDoc.twoParts.map((part, idx) => (
              <motion.div
                key={part.name}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 56 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl border border-neutral-900/10 bg-white/60 p-5 dark:border-white/[0.08] dark:bg-black/50"
              >
                <RevealText delay={0.04}>
                  <h2 className="font-display text-base font-semibold text-[#3F6212] dark:text-[#BEF264]">
                    {part.name}
                  </h2>
                </RevealText>
                <RevealText delay={0.09}>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {part.text}
                  </p>
                </RevealText>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
