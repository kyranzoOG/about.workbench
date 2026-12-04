import { motion, useReducedMotion } from 'motion/react';
import { isConfiguredValue, workbenchConfig } from '../config/workbenchConfig';
import { assetsPolicyDoc } from '../data/workbenchDocs';
import { ConfigurableImageFrame } from './ConfigurableImageFrame';
import { RevealText } from './RevealText';

export function AssetsSection() {
  const prefersReducedMotion = useReducedMotion();
  const hasPreview = isConfiguredValue(workbenchConfig.screenshots.assetsPreview);

  return (
    <section
      id="assets"
      className="relative z-10 border-t border-neutral-900/10 py-16 dark:border-white/[0.06] sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <RevealText>
            <p className="text-xs font-medium text-[#4D7C0F] dark:text-[#BEF264]">
              Assets Policy
            </p>
          </RevealText>
          <RevealText delay={0.05}>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-4xl">
              Assets Policy
            </h2>
          </RevealText>
        </div>

        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 72 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="wb-glass rounded-3xl p-6 sm:p-8"
        >
          <div className={hasPreview ? 'grid grid-cols-1 items-center gap-8 lg:grid-cols-12' : ''}>
            <div className={hasPreview ? 'space-y-4 lg:col-span-7' : 'space-y-4'}>
              {assetsPolicyDoc.paragraphs.map((paragraph, idx) => (
                <RevealText key={paragraph} delay={idx * 0.06}>
                  <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-base">
                    {paragraph}
                  </p>
                </RevealText>
              ))}
            </div>

            {hasPreview && (
              <div className="lg:col-span-5">
                <ConfigurableImageFrame
                  src={workbenchConfig.screenshots.assetsPreview}
                  alt="Workbench selected preview"
                  label="Assets Preview"
                  tiltDeg={1.5}
                  aspectClass="aspect-[4/3]"
                />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
