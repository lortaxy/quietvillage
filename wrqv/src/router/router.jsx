import { useEffect, useState } from 'react';

import { isInternalPath } from '../utils/urls.js';

/** Minimal client-side router: pushState navigation with path + hash tracking. */

const basePath = import.meta.env.BASE_URL;

function toPublicPath(path) {
  return `${basePath}${path.slice(1)}`;
}

export function navigate(to) {
  if (!isInternalPath(to)) return;
  window.history.pushState({}, '', toPublicPath(to));
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function normalizePath(pathname) {
  let appPath = pathname;
  if (basePath !== '/') {
    const baseWithoutTrailingSlash = basePath.replace(/\/$/, '');
    if (pathname === baseWithoutTrailingSlash) appPath = '/';
    else if (pathname.startsWith(basePath)) appPath = `/${pathname.slice(basePath.length)}`;
  }
  return appPath.replace(/\/$/, '') || '/';
}

export function useLocation() {
  const read = () => ({ pathname: normalizePath(window.location.pathname), hash: window.location.hash });
  const [location, setLocation] = useState(read);

  useEffect(() => {
    const handleChange = () => setLocation(read());
    window.addEventListener('popstate', handleChange);
    return () => window.removeEventListener('popstate', handleChange);
  }, []);

  return location;
}

/** Anchor that navigates without a page reload, but still behaves normally for modified clicks. */
export function Link({ to, onClick, children, ...props }) {
  const handleClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    if (!isInternalPath(to)) return;
    event.preventDefault();
    onClick?.();
    navigate(to);
  };

  return (
    <a href={isInternalPath(to) ? toPublicPath(to) : toPublicPath('/')} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
