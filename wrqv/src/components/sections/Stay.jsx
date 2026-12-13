import { campPhotos, stayOptions, tentPhotos } from '../../data/home.js';
import { Link } from '../../router/router.jsx';
import Img from '../ui/Img.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function Stay() {
  return (
    <section id="stay" className="section stay">
      <div className="stay__title">
        <p className="eyebrow">Accommodation</p>
        <h2>
          Two ways to
          <br />
          <em>sleep</em> in the desert
        </h2>
      </div>

      <Reveal className="stay__photo stay__photo--main">
        <Img src={tentPhotos[0]} alt="Panorama Eco Wooden Tent" />
      </Reveal>

      <Reveal className="stay__copy">
        {stayOptions.map(({ name, description, price, priceNote }) => (
          <article key={name} className="stay-option">
            <h3>{name}</h3>
            <p>{description}</p>
            {price && (
              <p className="price-note">
                <em>{price}</em> {priceNote}
              </p>
            )}
          </article>
        ))}
        <Link className="text-link" to="/#book">
          Ask about availability
        </Link>
      </Reveal>

      <Reveal className="stay__photo stay__photo--interior">
        <Img src={tentPhotos[1]} alt="Panorama tent interior" />
      </Reveal>
      <Reveal className="stay__photo stay__photo--detail">
        <Img src={campPhotos[0]} alt="Bedouin camp tents" />
      </Reveal>
      <Reveal className="stay__photo stay__photo--exterior">
        <Img src={campPhotos[2]} alt="Quiet Village campsite" />
      </Reveal>
    </section>
  );
}
