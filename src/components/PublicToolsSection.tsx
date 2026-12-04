import { motion, useReducedMotion } from 'motion/react';
import { publicToolsDoc, publicToolsIntro } from '../data/workbenchDocs';
import { ConfigurableImageFrame } from './ConfigurableImageFrame';
import { RevealText } from './RevealText';

export function PublicToolsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="tools"
      className="relative z-10 border-t border-neutral-900/10 py-16 dark:border-white/[0.06] sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <RevealText>
            <p className="text-xs font-medium text-[#4D7C0F] dark:text-[#BEF264]">
              Public Tools
            </p>
          </RevealText>
          <RevealText delay={0.05}>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
              Public Tools
            </h2>
          </RevealText>
          <RevealText delay={0.1}>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-base">
              {publicToolsIntro}
            </p>
          </RevealText>
        </div>

        {/* All 7 Public Tools documented one by one, scrolling in from right to left */}
        <div className="space-y-6">
          {publicToolsDoc.map((tool, index) => (
            <motion.article
              key={tool.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 72 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.55,
                delay: 0.03,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="wb-glass-soft rounded-3xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <RevealText>
                    <p className="font-mono text-xs font-medium text-[#4D7C0F] dark:text-[#BEF264] tabular-nums">
                      {tool.number}
                    </p>
                  </RevealText>
                  <RevealText delay={0.04}>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-neutral-950 dark:text-white">
                      {tool.name}
                    </h3>
                  </RevealText>
                  <RevealText delay={0.08}>
                    <p className="mt-3 text-sm leading-relaxed text-neutral-800 dark:text-neutral-200 sm:text-base">
                      {tool.description}
                    </p>
                  </RevealText>

                  <RevealText delay={0.11}>
                    <p className="mt-5 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                      Purpose and use
                    </p>
                  </RevealText>
                  <ul className="mt-2.5 space-y-2">
                    {tool.uses.map((useItem, uIdx) => (
                      <motion.li
                        key={useItem}
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          duration: 0.42,
                          delay: 0.12 + uIdx * 0.045,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#65A30D] dark:bg-[#BEF264]"
                        />
                        <span>{useItem}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-5">
                  <ConfigurableImageFrame
                    src={tool.screenshotPath}
                    alt={tool.name}
                    label={tool.name}
                    tiltDeg={index % 2 === 0 ? -1.5 : 1.5}
                    aspectClass="aspect-[16/10]"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
