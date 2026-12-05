import { useEffect, useState } from 'react';

import { BOOKING_SECTION_ID } from '../../config/site.js';
import { useEscapeKey } from '../../hooks/useEscapeKey.js';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll.js';
import { useScrolled } from '../../hooks/useScrolled.js';
import { Link, useLocation } from '../../router/router.jsx';

const NAV_ITEMS = [
  { label: 'Stay', to: '/#stay' },
  { label: 'Jeep tours', to: '/jeep-tours' },
  { label: 'Hiking', to: '/hiking' },
  { label: 'Camel rides', to: '/camel-rides' },
  { label: 'Gallery', to: '/#gallery' },
  { label: 'Reviews', to: '/#reviews' },
];

export default function Header() {
  const { pathname, hash } = useLocation();
  const scrolled = useScrolled(60);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);
  useEscapeKey(closeMenu, menuOpen);
  useLockBodyScroll(menuOpen);
  useEffect(closeMenu, [pathname, hash]);

  const headerClass = ['site-header', (scrolled || menuOpen) && 'site-header--solid'].filter(Boolean).join(' ');

  return (
    <header className={headerClass}>
      <Link className="site-header__brand" to="/">
        Quiet Village
      </Link>

      <nav id="site-nav" className={`site-nav ${menuOpen ? 'site-nav--open' : ''}`} aria-label="Main">
        {NAV_ITEMS.map(({ label, to }) => (
          <Link key={to} to={to} className="site-nav__link" aria-current={to === pathname ? 'page' : undefined}>
            {label}
          </Link>
        ))}
        <a className="btn btn--small" href={`#${BOOKING_SECTION_ID}`}>
          Book
        </a>
      </nav>

      <button
        type="button"
        className={`menu-toggle ${menuOpen ? 'menu-toggle--open' : ''}`}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
