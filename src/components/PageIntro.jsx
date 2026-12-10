import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Brief (<1.2s) editorial page-load intro showing initials before revealing the canvas.
 */
export function PageIntro() {
  const reducedMotion = useReducedMotion();
  const [show, setShow] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setShow(false);
      return;
    }
    const timer = window.setTimeout(() => setShow(false), 850);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-bg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2 font-serif text-4xl tracking-tight text-text sm:text-5xl"
          >
            <span>DB</span>
            <span className="h-2 w-2 rounded-full bg-accent" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
