import { motion, useReducedMotion } from 'motion/react';
import { workbenchConfig } from '../config/workbenchConfig';
import { accessProgramDoc } from '../data/workbenchDocs';
import { ConfigurableImageFrame } from './ConfigurableImageFrame';
import { RevealText } from './RevealText';

export function AccessProgramSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="access-program"
      className="relative z-10 border-t border-neutral-900/10 py-16 dark:border-white/[0.06] sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <RevealText>
            <p className="text-xs font-medium text-[#4D7C0F] dark:text-[#BEF264]">
              Exclusive Access Program
            </p>
          </RevealText>
          <RevealText delay={0.05}>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
              {accessProgramDoc.slogan}
            </h2>
          </RevealText>
          <RevealText delay={0.1}>
            <p className="mt-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-base">
              {accessProgramDoc.intro}
            </p>
          </RevealText>
        </div>

        <div className="space-y-6">
          {/* Access Token */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 72 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="wb-glass rounded-3xl p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <RevealText>
                  <h3 className="font-display text-xl font-semibold text-neutral-950 dark:text-white">
                    Access Token
                  </h3>
                </RevealText>
                <ul className="mt-4 space-y-2">
                  {accessProgramDoc.accessToken.map((line, idx) => (
                    <motion.li
                      key={line}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.42,
                        delay: 0.06 + idx * 0.045,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#65A30D] dark:bg-[#BEF264]"
                      />
                      <span>{line}</span>
                    </motion.li>
                  ))}
                </ul>
                <RevealText delay={0.2}>
                  <p className="mt-4 inline-block rounded-lg border border-[#65A30D]/30 bg-[#BEF264]/25 px-3 py-1.5 font-mono text-sm font-medium text-[#365314] dark:border-[#BEF264]/25 dark:bg-black/60 dark:text-[#BEF264] tabular-nums">
                    WB-123456
                  </p>
                </RevealText>
              </div>

              <div className="lg:col-span-5">
                <ConfigurableImageFrame
                  src={workbenchConfig.screenshots.accessPortal}
                  alt="Workbench Access Portal"
                  label="Access Portal"
                  exclusive
                  tiltDeg={1.5}
                  aspectClass="aspect-[16/10]"
                />
              </div>
            </div>
          </motion.div>

          {/* Eligibility and review */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 72 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="wb-glass rounded-3xl p-6 sm:p-8"
          >
            <RevealText>
              <h3 className="font-display text-xl font-semibold text-neutral-950 dark:text-white">
                Eligibility and review
              </h3>
            </RevealText>
            <RevealText delay={0.05}>
              <p className="mt-3 text-sm text-neutral-700 dark:text-neutral-300">
                {accessProgramDoc.eligibilityIntro}
              </p>
            </RevealText>
            <ul className="mt-3 space-y-2">
              {accessProgramDoc.eligibility.map((line, idx) => (
                <motion.li
                  key={line}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.08 + idx * 0.045,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#65A30D] dark:bg-[#BEF264]"
                  />
                  <span>{line}</span>
                </motion.li>
              ))}
            </ul>
            <RevealText delay={0.22}>
              <p className="mt-4 border-t border-neutral-900/10 pt-4 text-sm leading-relaxed text-neutral-800 dark:border-white/[0.08] dark:text-neutral-200">
                {accessProgramDoc.eligibilityReview}
              </p>
            </RevealText>
          </motion.div>

          {/* Token rules */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 72 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="wb-glass rounded-3xl p-6 sm:p-8"
          >
            <RevealText>
              <h3 className="font-display text-xl font-semibold text-neutral-950 dark:text-white">
                Token rules
              </h3>
            </RevealText>
            <ul className="mt-4 space-y-2">
              {accessProgramDoc.tokenRules.map((line, idx) => (
                <motion.li
                  key={line}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.06 + idx * 0.045,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#65A30D] dark:bg-[#BEF264]"
                  />
                  <span>{line}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
