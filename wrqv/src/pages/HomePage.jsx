import Hero from '../components/layout/Hero.jsx';
import BookingSection from '../components/sections/BookingSection.jsx';
import Discover from '../components/sections/Discover.jsx';
import Experiences from '../components/sections/Experiences.jsx';
import Gallery from '../components/sections/Gallery.jsx';
import Intro from '../components/sections/Intro.jsx';
import Reviews from '../components/sections/Reviews.jsx';
import Stay from '../components/sections/Stay.jsx';
import { heroPhoto } from '../data/home.js';

export default function HomePage() {
  return (
    <>
      <Hero
        photo={heroPhoto}
        alt="Hikers among the red sandstone of Wadi Rum"
        eyebrow="Wadi Rum, Jordan · 29.52° N"
        title={
          <>
            Find your
            <br />
            <em>quiet</em> in the
            <br />
            heart of the desert.
          </>
        }
        subtitle="A family-run Bedouin camp, licensed by the Wadi Rum Protected Area Authority."
      />
      <Intro />
      <Stay />
      <Experiences />
      <Discover />
      <Gallery />
      <Reviews />
      <BookingSection />
    </>
  );
}
