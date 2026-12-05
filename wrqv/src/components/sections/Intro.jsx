import { galleryPhotos, introPhoto } from '../../data/home.js';
import Img from '../ui/Img.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function Intro() {
  return (
    <section className="section intro">
      <Reveal className="intro__text">
        <p className="eyebrow">The camp</p>
        <h2>
          Silence is the <em>luxury</em> here.
        </h2>
        <p>
          Wadi Rum, the Valley of the Moon, lies in southern Jordan about 70 km north of Aqaba, a protected wilderness
          of red sandstone and pink sand. Our camp sits in its shade, run by a Bedouin family who have been welcoming
          guests for years.
        </p>
        <p>Come for a jeep ride or a camel walk. Stay for the fire, the music, the tea, and a sky that goes on forever.</p>
      </Reveal>

      <Reveal className="intro__photo">
        <Img src={introPhoto} alt="Wadi Rum Quiet Village" />
      </Reveal>

      <Reveal className="intro__photo-small">
        <Img src={galleryPhotos[3]} alt="Desert view" />
      </Reveal>
    </section>
  );
}
