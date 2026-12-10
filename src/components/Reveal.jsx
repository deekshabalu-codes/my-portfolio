import { motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Scroll-triggered directional reveal wrapper.
 */
export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.7,
  className = '',
}) {
  const reducedMotion = useReducedMotion();

  const offsets = {
    up: { y: 24, x: 0 },
    down: { y: -24, x: 0 },
    left: { x: -32, y: 0 },
    right: { x: 32, y: 0 },
    none: { x: 0, y: 0 },
  };

  const initialOffset = reducedMotion ? { x: 0, y: 0 } : offsets[direction] || offsets.up;

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: reducedMotion ? 0.25 : duration,
        delay: reducedMotion ? 0 : delay,
        ease: EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked line-by-line editorial heading reveal.
 */
export function MaskedHeading({ lines, as: TagName = 'h2', className = '' }) {
  const reducedMotion = useReducedMotion();

  return (
    <TagName className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={reducedMotion ? { opacity: 0 } : { y: '105%', opacity: 0 }}
            whileInView={reducedMotion ? { opacity: 1 } : { y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reducedMotion ? 0.25 : 0.75,
              delay: reducedMotion ? 0 : i * 0.08,
              ease: EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </TagName>
  );
}
