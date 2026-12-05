import { galleryPhotos, landmarks } from '../../data/home.js';
import Img from '../ui/Img.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function Discover() {
  return (
    <section id="discover" className="section discover">
      <div className="discover__background">
        <Img src={galleryPhotos[5]} alt="Wadi Rum landscape" />
      </div>

      <div className="discover__inner">
        <Reveal>
          <p className="eyebrow">Discover Wadi Rum</p>
          <h2>
            Rock bridges,
            <br />
            canyons <em>&amp;</em> dunes.
          </h2>
        </Reveal>

        <Reveal as="ul" className="landmark-list">
          {landmarks.map((name, index) => (
            <li key={name}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {name}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
