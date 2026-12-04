import { KeyRound } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { exclusiveToolsDoc, exclusiveToolsIntro } from '../data/workbenchDocs';
import { ConfigurableImageFrame } from './ConfigurableImageFrame';
import { RevealText } from './RevealText';

export function ExclusiveToolsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="exclusive-tools"
      className="relative z-10 border-t border-[#65A30D]/25 py-16 dark:border-[#BEF264]/20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <RevealText>
              <p className="text-xs font-medium text-[#4D7C0F] dark:text-[#BEF264]">
                Exclusive Tools
              </p>
            </RevealText>
            <RevealText delay={0.05}>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
                Exclusive Tools
              </h2>
            </RevealText>
            <RevealText delay={0.1}>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-base">
                {exclusiveToolsIntro}
              </p>
            </RevealText>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#65A30D]/30 bg-[#BEF264]/35 px-3.5 py-2 text-xs font-medium text-[#365314] dark:border-[#BEF264]/25 dark:bg-[#BEF264]/10 dark:text-[#BEF264]">
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Workbench Access Token</span>
          </div>
        </div>

        <div className="space-y-6">
          {exclusiveToolsDoc.map((tool, index) => (
            <motion.article
              key={tool.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 72 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="wb-glass-exclusive rounded-3xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <RevealText>
                    <p className="font-mono text-xs font-medium text-[#3F6212] dark:text-[#BEF264] tabular-nums">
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
                    <p className="mt-5 text-xs font-semibold text-neutral-600 dark:text-neutral-400">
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
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4D7C0F] dark:bg-[#BEF264]"
                        />
                        <span>{useItem}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {tool.extraNote && (
                    <RevealText delay={0.2}>
                      <p className="mt-4 border-t border-[#65A30D]/20 pt-3 text-xs leading-relaxed text-neutral-700 dark:border-[#BEF264]/15 dark:text-neutral-300">
                        {tool.extraNote}
                      </p>
                    </RevealText>
                  )}
                </div>

                <div className="lg:col-span-5">
                  <ConfigurableImageFrame
                    src={tool.screenshotPath}
                    alt={tool.name}
                    label={tool.name}
                    exclusive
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
