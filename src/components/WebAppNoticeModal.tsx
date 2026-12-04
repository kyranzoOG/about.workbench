import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { workbenchConfig } from '../config/workbenchConfig';

interface WebAppNoticeModalProps {
  open: boolean;
  onClose: () => void;
}

export function WebAppNoticeModal({ open, onClose }: WebAppNoticeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="webapp-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-md dark:bg-black/80"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="wb-glass w-full max-w-lg rounded-2xl p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#4D7C0F] dark:text-[#BEF264]">
                  Workbench Web App Destination
                </p>
                <h3
                  id="webapp-modal-title"
                  className="mt-1 font-display text-xl font-semibold text-neutral-950 dark:text-white"
                >
                  Open Web App URL Not Configured Yet
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-neutral-900/15 bg-black/[0.04] text-neutral-700 transition-colors hover:border-neutral-900/35 hover:text-black dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-300 dark:hover:border-white/25 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              This site is the official{' '}
              <strong className="text-neutral-950 dark:text-white">About Workbench</strong>{' '}
              informational website—separate from the interactive Workbench application itself.
            </p>

            <div className="mt-4 rounded-xl border border-neutral-900/10 bg-neutral-100/80 p-4 dark:border-white/10 dark:bg-black/60">
              <p className="text-xs text-neutral-600 dark:text-neutral-400">
                Configured placeholder value
              </p>
              <code className="mt-1.5 block break-all font-mono text-xs text-[#3F6212] dark:text-[#BEF264]">
                {workbenchConfig.links.webAppUrl}
              </code>
              <p className="mt-2.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                Set <span className="font-mono text-neutral-900 dark:text-neutral-200">links.webAppUrl</span> in{' '}
                <span className="font-mono text-neutral-900 dark:text-neutral-200">src/config/workbenchConfig.ts</span>{' '}
                to link all Open Web App buttons directly to the live application.
              </p>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#BEF264] px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#d2f886]"
              >
                <span>Got It</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
