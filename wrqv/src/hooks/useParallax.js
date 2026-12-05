import { useEffect } from 'react';
import { prefersReducedMotion } from '../utils/motion.js';

/** Writes a `--parallax` CSS variable on the referenced element as the page scrolls. */
export function useParallax(ref, factor = 0.18) {
  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return undefined;

    let frame = null;
    const update = () => {
      element.style.setProperty('--parallax', `${Math.min(window.scrollY, 900) * factor}px`);
      frame = null;
    };
    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [ref, factor]);
}
