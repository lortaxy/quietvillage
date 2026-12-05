# Wadi Rum Quiet Village

React + Vite website: homepage plus Jeep tours, Hiking and Camel rides pages.

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
```

## Project structure

```
src/
  config/site.js          Contact details, social and booking links
  data/home.js            Homepage photos, tent types, experiences, landmarks, reviews
  data/tours.js           Tour pages: options, facts, photos (single source for the booking form too)
  router/router.jsx       Small pushState router (Link, useLocation, navigate)
  hooks/                  useScrolled, useParallax, useLockBodyScroll, useEscapeKey, useScrollOnNavigate
  components/ui/          Img, Reveal, Field
  components/layout/      Header, Footer, Hero
  components/sections/    Homepage sections and the shared BookingSection
  components/tour/        Building blocks of the tour pages
  pages/                  HomePage, TourPage
  styles/                 tokens, base, buttons, header, hero, home, tour, booking, footer
```

## Common edits

- **Change a tour price:** edit the `prices` list of the option in `src/data/tours.js` (per person, JOD).
- **Change a photo:** edit the image lists in `src/data/home.js` or `src/data/tours.js`.
- **Add a tour page:** add an entry to `tourPages` in `src/data/tours.js`, and a nav link in `Header.jsx`.

Security: see `SECURITY.md` (headers, deployment requirements, dependency audit).

Deploying: the host must serve `index.html` for every path (`public/_redirects` covers Netlify).
