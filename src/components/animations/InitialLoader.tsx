import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

export function InitialLoader({ onDone }: { onDone?: () => void }) {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    return !window.sessionStorage.getItem('studio_intro_seen');
  });

  useEffect(() => {
    if (!visible) {
      onDone?.();
      return;
    }

    const timer = window.setTimeout(() => {
      window.sessionStorage.setItem('studio_intro_seen', '1');
      setVisible(false);
      onDone?.();
    }, 620);

    return () => window.clearTimeout(timer);
  }, [visible, onDone]);

  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09090B]"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#27272A] bg-[#111114]"
            >
              <span className="font-display text-lg font-bold tracking-tight text-[#FAFAFA]">
                A<span className="text-[#8B5CF6]">S</span>
              </span>
            </motion.div>
            <div className="flex flex-col items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A1A1AA]">
                AI Agent Studio // v2.0
              </span>
              <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[#27272A]">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'left' }}
                  className="h-full w-full bg-gradient-to-r from-[#8B5CF6] to-[#6366F1]"
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
