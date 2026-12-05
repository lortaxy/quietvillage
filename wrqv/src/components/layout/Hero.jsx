import { useRef } from 'react';

import { BOOKING_SECTION_ID } from '../../config/site.js';
import { useParallax } from '../../hooks/useParallax.js';
import Img from '../ui/Img.jsx';

/** Full-bleed opening banner shared by the homepage and the tour pages. */
export default function Hero({ photo, alt, eyebrow, title, subtitle, ctaLabel = 'Plan your stay', short = false }) {
  const mediaRef = useRef(null);
  useParallax(mediaRef);

  return (
    <section id="top" className={`hero ${short ? 'hero--short' : ''}`}>
      <div ref={mediaRef} className="hero__media">
        <Img src={photo} alt={alt} priority />
      </div>

      <div className="hero__content">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="hero__title">{title}</h1>
        <div className="hero__footer">
          <p>{subtitle}</p>
          <a className="btn" href={`#${BOOKING_SECTION_ID}`}>
            {ctaLabel}
          </a>
        </div>
      </div>

      <span className="hero__scroll" aria-hidden="true">
        Scroll
      </span>
    </section>
  );
}
