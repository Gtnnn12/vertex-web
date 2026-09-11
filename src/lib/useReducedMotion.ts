import { useEffect, useState } from 'react';

/**
 * matchMedia hook for `prefers-reduced-motion`.
 * The site-wide MotionConfig(reducedMotion="user") already disables transform
 * animations for these users; this hook lets us also skip JS-driven loops
 * (blink timers, welcome typing delays) so nothing depends on timing.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}
