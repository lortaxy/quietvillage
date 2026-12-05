import { BOOKING_SECTION_ID, siteConfig } from '../../config/site.js';
import { Link } from '../../router/router.jsx';

const EXPLORE_LINKS = [
  { label: 'Stay', to: '/#stay' },
  { label: 'Jeep tours', to: '/jeep-tours' },
  { label: 'Hiking', to: '/hiking' },
  { label: 'Camel rides', to: '/camel-rides' },
  { label: 'Gallery', to: '/#gallery' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <p className="site-footer__wordmark">
        Wadi Rum
        <br />
        <em>Quiet Village</em>
      </p>

      <div className="site-footer__columns">
        <div>
          <h2 className="site-footer__heading">Explore</h2>
          {EXPLORE_LINKS.map(({ label, to }) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
          <a href={`#${BOOKING_SECTION_ID}`}>Book</a>
        </div>

        <div>
          <h2 className="site-footer__heading">Contact</h2>
          <a href={siteConfig.whatsappUrl}>{siteConfig.phoneLabel}</a>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          <a href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer">
            Wadi Rum, Aqaba, Jordan
            <br />
            {siteConfig.coordinates}
          </a>
        </div>

        <div>
          <h2 className="site-footer__heading">Follow</h2>
          {siteConfig.socialLinks.map(({ label, url }) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
        </div>
      </div>

      <p className="site-footer__legal">
        © {new Date().getFullYear()} {siteConfig.name}. Licensed by the Wadi Rum Protected Area Authority.
      </p>
    </footer>
  );
}
