import { useState } from 'react';

import { galleryPhotos } from '../../data/home.js';
import Img from '../ui/Img.jsx';
import Reveal from '../ui/Reveal.jsx';
import Lightbox from './Lightbox.jsx';

export default function Gallery() {
  const [openPhoto, setOpenPhoto] = useState(null);

  return (
    <section id="gallery" className="section gallery">
      <Reveal className="gallery__intro">
        <p className="eyebrow">Gallery</p>
        <h2>
          Under a million stars <em>&amp;</em> a silver moon.
        </h2>
      </Reveal>

      <div className="gallery__grid">
        {galleryPhotos.map((photo, index) => (
          <button
            key={photo}
            type="button"
            className={`gallery__item gallery__item--${index + 1}`}
            aria-label={`Open photo ${index + 1}`}
            onClick={() => setOpenPhoto(photo)}
          >
            <Img src={photo} alt={`Wadi Rum photo ${index + 1}`} />
          </button>
        ))}
      </div>

      {openPhoto && <Lightbox src={openPhoto} onClose={() => setOpenPhoto(null)} />}
    </section>
  );
}
