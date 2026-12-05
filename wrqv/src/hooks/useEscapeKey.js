import { useEffect } from 'react';

/** Calls `handler` when Escape is pressed, while `active` is true. */
export function useEscapeKey(handler, active = true) {
  useEffect(() => {
    if (!active) return undefined;
    const onKeyDown = (event) => event.key === 'Escape' && handler();
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handler, active]);
}
