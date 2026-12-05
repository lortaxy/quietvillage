import { siteConfig } from '../../config/site.js';
import { guestReviews, reviewSummary } from '../../data/home.js';
import Reveal from '../ui/Reveal.jsx';

const TRIPADVISOR_URL = siteConfig.bookingPlatforms.find(({ label }) => label === 'Tripadvisor').url;

export default function Reviews() {
  return (
    <section id="reviews" className="section reviews">
      <Reveal>
        <p className="eyebrow">Guests · {reviewSummary}</p>
      </Reveal>

      <div className="reviews__list">
        {guestReviews.map(({ quote, author, source }, index) => (
          <Reveal as="figure" key={author} className={`review review--${index + 1}`}>
            <blockquote>“{quote}”</blockquote>
            <figcaption>
              {author}, {source}
            </figcaption>
          </Reveal>
        ))}
      </div>

      <a className="text-link" href={TRIPADVISOR_URL} target="_blank" rel="noopener noreferrer">
        Read all reviews
      </a>
    </section>
  );
}
