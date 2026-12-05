import { useState } from 'react';

import Hero from '../components/layout/Hero.jsx';
import BookingSection from '../components/sections/BookingSection.jsx';
import GuestQuote from '../components/tour/GuestQuote.jsx';
import MoreExperiences from '../components/tour/MoreExperiences.jsx';
import NightCallout from '../components/tour/NightCallout.jsx';
import TourOptions from '../components/tour/TourOptions.jsx';
import TourOverview from '../components/tour/TourOverview.jsx';
import { BOOKING_SECTION_ID } from '../config/site.js';

export default function TourPage({ page, path }) {
  const [selectedTour, setSelectedTour] = useState('');
  const [leadIn, emphasis, tail] = page.headline;

  const handleEnquire = (tourName) => {
    setSelectedTour(tourName);
    setTimeout(() => document.getElementById(BOOKING_SECTION_ID)?.scrollIntoView({ behavior: 'smooth' }), 30);
  };

  return (
    <>
      <Hero
        short
        photo={page.heroPhoto}
        alt={page.heroAlt}
        eyebrow={page.eyebrow}
        title={
          <>
            {leadIn} <em>{emphasis}</em>
            <br />
            {tail}
          </>
        }
        subtitle={page.subtitle}
        ctaLabel="Enquire now"
      />
      <TourOverview lede={page.lede} facts={page.facts} />
      <TourOptions groups={page.groups} onEnquire={handleEnquire} />
      <NightCallout />
      <GuestQuote quote={page.quote} />
      <MoreExperiences currentPath={path} />
      <BookingSection presetTour={selectedTour} />
    </>
  );
}
