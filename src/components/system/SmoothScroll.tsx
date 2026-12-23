import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';

interface Props { children: ReactNode }

export function SmoothScroll({ children }: Props) {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const lenis = new Lenis({ duration: 0.9, easing: (t) => 1 - Math.pow(1 - t, 3), smoothWheel: true });
    let frame = 0;
    let alive = true;
    const raf = (time: number) => {
      if (!alive || document.hidden) return;
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(frame);
      else frame = requestAnimationFrame(raf);
    };
    document.addEventListener('visibilitychange', onVisibility);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href?.startsWith('#') || href === '#') return;
      const destination = document.querySelector(href);
      if (!destination) return;
      event.preventDefault();
      lenis.scrollTo(destination as HTMLElement, { duration: 0.8 });
    };
    document.addEventListener('click', handleClick);
    return () => {
      alive = false;
      document.removeEventListener('visibilitychange', onVisibility);
      document.removeEventListener('click', handleClick);
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);
  return <>{children}</>;
}
