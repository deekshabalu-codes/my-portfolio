import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTypewriter } from '../hooks/useTypewriter';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Typewriter display text with a continuously blinking accent-colored cursor.
 */
export function Typewriter({ text, speed = 70, startDelay = 300, onComplete }) {
  const reducedMotion = useReducedMotion();
  const { displayText, isDone } = useTypewriter(text, {
    speed,
    startDelay,
    reducedMotion,
  });

  useEffect(() => {
    if (isDone && onComplete) {
      onComplete();
    }
  }, [isDone, onComplete]);

  return (
    <span className="inline">
      <span>{displayText}</span>
      <motion.span
        aria-hidden="true"
        className="ml-1.5 inline-block h-[0.82em] w-[3px] align-[-0.06em] rounded-full bg-accent sm:w-[4px]"
        animate={reducedMotion ? { opacity: 1 } : { opacity: [1, 1, 0, 0] }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                duration: 0.95,
                repeat: Infinity,
                times: [0, 0.49, 0.5, 1],
                ease: 'linear',
              }
        }
      />
    </span>
  );
}
