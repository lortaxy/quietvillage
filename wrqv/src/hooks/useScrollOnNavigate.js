import { useEffect } from 'react';

import { hashToId } from '../utils/urls.js';

/** After every navigation, scrolls to the URL's #hash target, or back to the top. */
export function useScrollOnNavigate({ pathname, hash }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      const id = hashToId(hash);
      const target = id ? document.getElementById(id) : null;
      if (target) target.scrollIntoView();
      else window.scrollTo({ top: 0, behavior: 'instant' });
    }, 40);
    return () => clearTimeout(timer);
  }, [pathname, hash]);
}
