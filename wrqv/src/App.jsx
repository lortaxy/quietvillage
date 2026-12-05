import { useEffect } from 'react';

import Footer from './components/layout/Footer.jsx';
import Header from './components/layout/Header.jsx';
import { siteConfig } from './config/site.js';
import { tourPages } from './data/tours.js';
import { useScrollOnNavigate } from './hooks/useScrollOnNavigate.js';
import HomePage from './pages/HomePage.jsx';
import TourPage from './pages/TourPage.jsx';
import { useLocation } from './router/router.jsx';

export default function App() {
  const location = useLocation();
  const tourPage = tourPages[location.pathname];

  useScrollOnNavigate(location);

  useEffect(() => {
    document.title = tourPage ? `${tourPage.title} | ${siteConfig.name}` : siteConfig.defaultTitle;
    if (tourPage) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', tourPage.metaDescription);
    }
  }, [tourPage]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" key={location.pathname}>
        {tourPage ? <TourPage page={tourPage} path={location.pathname} /> : <HomePage />}
      </main>
      <Footer />
    </>
  );
}
