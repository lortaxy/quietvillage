import { experienceCards } from '../../data/home.js';
import { Link } from '../../router/router.jsx';
import Img from '../ui/Img.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function Experiences() {
  return (
    <section id="experiences" className="section experiences">
      <Reveal className="experiences__intro">
        <p className="eyebrow">Experiences</p>
        <h2>
          Three ways to <em>meet</em> the desert.
        </h2>
      </Reveal>

      {experienceCards.map((card, index) => (
        <Reveal key={card.title} className={`experience experience--${index + 1}`}>
          <Link to={card.path} className="experience__link">
            <div className="experience__media">
              <Img src={card.image} alt={card.title} />
            </div>
            <div className="experience__body">
              <span className="experience__number">{card.number}</span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <span className="experience__cta">View options</span>
            </div>
          </Link>
        </Reveal>
      ))}

      <Reveal className="experiences__note">
        <p>After dark: the camp fire with music, tea, and the Milky Way.</p>
      </Reveal>
    </section>
  );
}
