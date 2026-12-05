import { tourPages } from '../../data/tours.js';
import { Link } from '../../router/router.jsx';
import Img from '../ui/Img.jsx';
import Reveal from '../ui/Reveal.jsx';

export default function MoreExperiences({ currentPath }) {
  const otherPages = Object.entries(tourPages).filter(([path]) => path !== currentPath);

  return (
    <section className="section more-experiences">
      <Reveal>
        <p className="eyebrow">Keep exploring</p>
      </Reveal>
      <div className="more-experiences__grid">
        {otherPages.map(([path, page]) => (
          <Reveal key={path}>
            <Link to={path} className="experience-tile">
              <Img src={page.cardPhoto} alt="" />
              <div>
                <h3>{page.title}</h3>
                <span>View options</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
