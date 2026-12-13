import { campPhotos, tentPhotos } from '../../data/home.js';
import { Link } from '../../router/router.jsx';
import Img from '../ui/Img.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function NightCallout() {
  return (
    <section className="section night-callout">
      <Reveal className="night-callout__media">
        <Img src={campPhotos[0]} alt="Bedouin camp tents" />
      </Reveal>
      <Reveal className="night-callout__text">
        <p className="eyebrow">Stay the night</p>
        <h2>
          Sleep at <em>camp</em>, under tent or stars.
        </h2>
        <p>
          Every overnight tour includes a night in a traditional Bedouin camp tent, or outside under the stars, with
          dinner and breakfast.
        </p>
        <p>
          For added privacy and comfort, upgrade to a Panorama Eco Wooden Tent. Each tent offers a private ensuite
          bathroom, air conditioning and warm wooden interiors, with double, twin and triple configurations available.
        </p>
        <Link className="text-link" to="/#stay">
          About the tents
        </Link>
      </Reveal>
      <Reveal className="night-callout__media night-callout__media--second">
        <Img src={tentPhotos[0]} alt="Panorama Eco Wooden Tent" />
      </Reveal>
    </section>
  );
}
