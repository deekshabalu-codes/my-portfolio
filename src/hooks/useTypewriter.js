import { useEffect, useState } from 'react';

/**
 * Custom typewriter hook (no external library).
 * Types text character-by-character at `speed` ms (~70ms default).
 * Respects `reducedMotion` by revealing the full string immediately.
 */
export function useTypewriter(text, { speed = 70, startDelay = 250, reducedMotion = false } = {}) {
  const [index, setIndex] = useState(reducedMotion ? text.length : 0);

  useEffect(() => {
    if (reducedMotion) {
      setIndex(text.length);
      return;
    }

    setIndex(0);
    let intervalId;
    const delayTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setIndex((prev) => {
          if (prev >= text.length) {
            window.clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(delayTimer);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [text, speed, startDelay, reducedMotion]);

  return {
    displayText: text.slice(0, index),
    isDone: index >= text.length,
  };
}
