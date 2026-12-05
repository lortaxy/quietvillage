import { useEffect, useState } from 'react';

import { BOOKING_SECTION_ID, siteConfig } from '../../config/site.js';
import { allTourNames } from '../../data/tours.js';
import { buildEnquiryMailto } from '../../utils/enquiry.js';
import Field from '../ui/Field.jsx';
import Reveal from '../ui/Reveal.jsx';

const EMPTY_FORM = { name: '', email: '', whatsapp: '', guests: '', date: '', tour: '', message: '' };

const todayIso = () => new Date().toISOString().split('T')[0];

/** @param {{ presetTour?: string }} props  Pre-selects a tour, e.g. after "Enquire" on a tour page. */
export default function BookingSection({ presetTour = '' }) {
  const [values, setValues] = useState(EMPTY_FORM);

  useEffect(() => {
    if (presetTour) setValues((current) => ({ ...current, tour: presetTour }));
  }, [presetTour]);

  const bind = (name) => ({
    name,
    value: values[name],
    onChange: (event) => setValues((current) => ({ ...current, [name]: event.target.value })),
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    window.location.href = buildEnquiryMailto(values, allTourNames);
  };

  return (
    <section id={BOOKING_SECTION_ID} className="section booking">
      <Reveal className="booking__intro">
        <p className="eyebrow">Reservations</p>
        <h2>
          Come and
          <br />
          <em>stay</em> a while.
        </h2>
        <p>Tell us when you would like to arrive and what you would like to do. We reply personally.</p>

        <ul className="contact-list">
          <li>
            <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp {siteConfig.phoneLabel}
            </a>
          </li>
          <li>
            <a href={`tel:${siteConfig.phone}`}>Call {siteConfig.phoneLabel}</a>
          </li>
          <li>
            <a href={`tel:${siteConfig.spainPhone}`}>From Spain {siteConfig.spainPhoneLabel}</a>
          </li>
          <li>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </li>
        </ul>

        <p className="booking__platforms">
          Also on{' '}
          {siteConfig.bookingPlatforms.map(({ label, url }, index) => (
            <span key={label}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
              {index < siteConfig.bookingPlatforms.length - 1 && ', '}
            </span>
          ))}
        </p>
      </Reveal>

      <Reveal as="form" className="booking-form" onSubmit={handleSubmit}>
        <Field label="Name">
          <input required maxLength={100} autoComplete="name" {...bind('name')} />
        </Field>
        <Field label="Email">
          <input required type="email" maxLength={254} autoComplete="email" {...bind('email')} />
        </Field>
        <div className="booking-form__row">
          <Field label="WhatsApp">
            <input type="tel" maxLength={30} autoComplete="tel" {...bind('whatsapp')} />
          </Field>
          <Field label="Guests">
            <input required type="number" min="1" max="99" inputMode="numeric" {...bind('guests')} />
          </Field>
        </div>
        <Field label="Date">
          <input required type="date" min={todayIso()} {...bind('date')} />
        </Field>
        <Field label="Tour">
          <select {...bind('tour')}>
            <option value="">Select a tour</option>
            {allTourNames.map((tourName) => (
              <option key={tourName}>{tourName}</option>
            ))}
          </select>
        </Field>
        <Field label="Additional requests">
          <textarea rows="3" maxLength={1500} {...bind('message')} />
        </Field>
        <button type="submit" className="btn">
          Send enquiry by email
        </button>
      </Reveal>
    </section>
  );
}
