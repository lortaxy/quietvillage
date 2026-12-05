import { siteConfig } from '../../config/site.js';
import Img from '../ui/Img.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function TourOption({ option, reversed, onEnquire }) {
  const whatsappMessage = encodeURIComponent(`Hello, I would like to ask about: ${option.tourName}`);

  return (
    <Reveal className={`tour-option ${reversed ? 'tour-option--reversed' : ''}`}>
      <div className="tour-option__media">
        <Img src={option.photo} alt={option.title} />
      </div>

      <div className="tour-option__body">
        <span className="tour-option__duration">{option.duration}</span>
        <h3>{option.title}</h3>
        <p>{option.description}</p>

        <dl className="price-table">
          {option.prices.map(([who, amount]) => (
            <div key={who}>
              <dt>{who}</dt>
              <dd>{amount}</dd>
            </div>
          ))}
        </dl>
        <ul className="tour-option__notes">
          {option.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>

        <div className="tour-option__actions">
          <button type="button" className="btn btn--dark" onClick={() => onEnquire(option.tourName)}>
            Enquire
          </button>
          <a className="text-link" href={`${siteConfig.whatsappUrl}?text=${whatsappMessage}`} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </div>
      </div>
    </Reveal>
  );
}
