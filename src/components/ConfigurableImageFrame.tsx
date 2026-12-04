import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { isConfiguredValue } from '../config/workbenchConfig';

interface ConfigurableImageFrameProps {
  src: string;
  alt: string;
  label?: string;
  tiltDeg?: number;
  aspectClass?: string;
  exclusive?: boolean;
  className?: string;
}

export function ConfigurableImageFrame({
  src,
  alt,
  label,
  tiltDeg = 0,
  aspectClass = 'aspect-[16/10]',
  exclusive = false,
  className = '',
}: ConfigurableImageFrameProps) {
  const prefersReducedMotion = useReducedMotion();
  const [loadError, setLoadError] = useState(false);

  const hasConfiguredPath = isConfiguredValue(src);
  const showActualImage = hasConfiguredPath && !loadError;
  const restingRotate = prefersReducedMotion ? 0 : tiltDeg;

  return (
    <motion.figure
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 36, rotate: restingRotate }}
      whileInView={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0, rotate: restingRotate }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : {
              rotate: 0,
              y: -4,
              transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
            }
      }
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-2xl p-2.5 ${
        exclusive ? 'wb-glass-exclusive' : 'wb-glass'
      } ${className}`}
    >
      <div
        className={`relative overflow-hidden rounded-xl border border-neutral-900/10 bg-neutral-100/80 dark:border-white/[0.07] dark:bg-black/75 ${aspectClass}`}
      >
        {showActualImage ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setLoadError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
            <ImageIcon
              className="h-5 w-5 text-neutral-500 dark:text-neutral-400"
              aria-hidden="true"
            />
            {label && (
              <p className="mt-2 text-xs font-medium text-neutral-700 dark:text-neutral-300">
                {label}
              </p>
            )}
            <code className="mt-1.5 break-all rounded border border-neutral-900/10 bg-white/80 px-2 py-0.5 font-mono text-[10px] text-[#3F6212] dark:border-white/10 dark:bg-black/70 dark:text-[#BEF264]">
              {hasConfiguredPath && loadError ? `Unable to load: ${src}` : src}
            </code>
          </div>
        )}
      </div>
    </motion.figure>
  );
}
