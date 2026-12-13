/**
 * Content for the three tour pages, taken from the individual tour pages on
 * wadirumquietvillage.com. Prices are per person, in JOD.
 * `tourName` is what the booking form and WhatsApp messages use.
 * Photos are the ones the original site uses for each tour.
 */
import { uploadsUrl } from '../utils/images.js';

const LICENSED_GUIDES = ['Guides', 'Licensed by the Wadi Rum Protected Area Authority'];
const SLEEP = [
  'Sleep',
  'Camp tent included in the overnight tours. Panorama Eco Wooden Tents offer a private ensuite bathroom, air conditioning and warm wooden interiors.',
];
const RATES = ['Rates', 'Per person, in JOD. Guidelines that can change with the season'];

const ENTRY_FEE = 'Wadi Rum entrance fee (5 JOD) not included';
const CHILDREN = 'Children under 10 pay 50%, under 2 free';
const JEEP_INCLUDES = 'Includes Bedouin guide, jeep, water and Bedouin tea';
const CAMEL_INCLUDES = 'Includes Bedouin guide, camel, water and Bedouin tea';
const OVERNIGHT_RETURN = 'Back to the village after breakfast, or by camel for an extra fee';
const privateTour = (amount) => `Private tour: +${amount} JOD per person`;

export const tourPages = {
  '/jeep-tours': {
    title: 'Jeep Tours',
    metaDescription:
      'Jeep tours in Wadi Rum from 2 hours to a full day, with licensed Bedouin guides. Add a night at Quiet Village camp.',
    eyebrow: 'Jeep tours · Wadi Rum',
    headline: ['Into the', 'red', 'valley.'],
    subtitle: 'Two hours or a full day, with a licensed guide.',
    heroPhoto: uploadsUrl('2023/07/Jeep-tours.jpg'),
    heroAlt: 'Jeep tour in Wadi Rum',
    cardPhoto: uploadsUrl('2023/07/Jeep-tours.jpg'),
    lede: 'Wadi Rum is best read from the back of a jeep: rock bridges, canyons and dunes, with a guide who knows the valley.',
    facts: [LICENSED_GUIDES, ['Length', '2 hours to a full day, or add a night at camp'], SLEEP, RATES],
    quote: { text: 'The 4x4 all day jeep tour was incredible!', author: 'Huw E' },
    groups: [
      {
        title: 'Day tours',
        options: [
          {
            tourName: 'Jeep tour: 2 hours',
            title: '2-hour jeep tour',
            duration: '2 hours',
            description:
              'From Rum village to the Nabatean temple, Lawrence’s Spring, the golden sand dunes and Khazali Canyon with its ancient inscriptions.',
            photo: uploadsUrl('2020/06/Jeep-tour-daytime.jpg'),
            prices: [['1 person', '35 JOD'], ['2 people', '20 JOD each'], ['3 people', '15 JOD each'], ['4 or more', '10 JOD each']],
            notes: [JEEP_INCLUDES, privateTour(15), ENTRY_FEE],
          },
          {
            tourName: 'Jeep tour: 3 hours',
            title: '3-hour jeep tour',
            duration: '3 hours',
            description: 'The classic route, plus the Little Bridge, a short climb with a view over the desert.',
            photo: uploadsUrl('2020/06/Jeep-tour-1.jpg'),
            prices: [['1 person', '45 JOD'], ['2–3 people', '25 JOD each'], ['4–8 people', '20 JOD each'], ['9 or more', '15 JOD each']],
            notes: [JEEP_INCLUDES, CHILDREN, privateTour(10), ENTRY_FEE],
          },
          {
            tourName: 'Jeep tour: half day',
            title: 'Half-day jeep tour',
            duration: '4–5 hours',
            description:
              'A slower circuit: the dunes, the Little Bridge, Lawrence’s House with its balancing rocks, and Khazali Canyon.',
            photo: uploadsUrl('2020/06/Jeep-tour-overnight.jpg'),
            prices: [['1 person', '65 JOD'], ['2–3 people', '35 JOD each'], ['4–8 people', '30 JOD each'], ['9 or more', '20 JOD each']],
            notes: [JEEP_INCLUDES, CHILDREN, privateTour(10), 'Wadi Rum entrance fee (7 JOD) not included'],
          },
          {
            tourName: 'Jeep tour: full day',
            title: 'Full-day jeep tour',
            duration: 'Full day',
            description:
              'Lawrence’s Spring, Khazali and Mahama canyons, the dunes, lunch in the shade, Mushroom Rock, the Burdah and Um Fruth arches, and sunset on the red sand.',
            photo: uploadsUrl('2020/06/jour-tour-portrait.jpg'),
            prices: [['1 person', '85 JOD'], ['2–3 people', '50 JOD each'], ['4–8 people', '45 JOD each'], ['9 or more', '40 JOD each']],
            notes: ['Includes Bedouin guide, boxed lunch, jeep, water and tea', 'Departs 9:45 AM, no overnight', CHILDREN, privateTour(10), ENTRY_FEE],
          },
        ],
      },
      {
        title: 'Tour and a night at camp',
        options: [
          {
            tourName: 'Jeep tour: 3 hours & one night',
            title: '3 hours & one night',
            duration: '3 hours + 1 night',
            description:
              'The 3-hour route, then sunset, a traditional dinner by the fire with music and dance, and a night in a tent or under the stars.',
            photo: uploadsUrl('2023/07/jeep-overnight-stars.png'),
            prices: [['1 person', '65 JOD'], ['2–3 people', '45 JOD each'], ['4–8 people', '35 JOD each'], ['9 or more', '30 JOD each']],
            notes: ['Includes all meals, Bedouin guide, jeep, sandboarding, water and tea', OVERNIGHT_RETURN, CHILDREN, privateTour(20), ENTRY_FEE],
          },
          {
            tourName: 'Jeep tour: half day & one night',
            title: 'Half day & one night',
            duration: '4–5 hours + 1 night',
            description: 'The half-day route, then sunset, dinner by the fire and a night in a tent or under a sky full of stars.',
            photo: uploadsUrl('2023/07/jeep-overnight.png'),
            prices: [['1 person', '70 JOD'], ['2–3 people', '50 JOD each'], ['4 or more', '40 JOD each']],
            notes: ['Includes dinner, breakfast, Bedouin guide, jeep, sandboarding, water and tea', OVERNIGHT_RETURN, CHILDREN, privateTour(20), ENTRY_FEE],
          },
          {
            tourName: 'Jeep tour: full day & one night',
            title: 'Full day & one night',
            duration: 'Full day + 1 night',
            description:
              'The full-day route, then dinner and music by the fire, and a night in a tent or under the Milky Way. Starts at 10 AM every day.',
            photo: uploadsUrl('2023/07/jeep-tour-overnight.png'),
            prices: [['2 people', '60 JOD each'], ['3 people', '50 JOD each'], ['4 or more', '45 JOD each']],
            notes: ['Includes all meals, Bedouin guide, jeep, sandboarding, water and tea', OVERNIGHT_RETURN, privateTour(20), ENTRY_FEE],
          },
        ],
      },
    ],
  },

  '/hiking': {
    title: 'Hiking',
    metaDescription:
      'Guided hikes in Wadi Rum: Burdah Arch, Jabel Umm Addamy, Jabel Al Hash and desert treks with nights at Quiet Village camp.',
    eyebrow: 'Hiking · Wadi Rum',
    headline: ['On foot,', 'slowly', 'through the stone.'],
    subtitle: 'Guided hikes with a night, or two, at camp.',
    heroPhoto: uploadsUrl('2023/07/9c5529f5-35f9-4753-9b12-b54cc9b4c8a1-e1688476747641.jpg'),
    heroAlt: 'Hikers with the Jordanian flag on a Wadi Rum mountain summit',
    cardPhoto: uploadsUrl('2023/07/9c5529f5-35f9-4753-9b12-b54cc9b4c8a1-e1688476747641.jpg'),
    lede: 'The sandstone looks different at walking pace. Hike with a licensed guide, then come back to camp for the night.',
    facts: [
      LICENSED_GUIDES,
      ['Routes', 'Burdah Arch, Jabel Umm Addamy, Jabel Al Hash, desert hiking'],
      ['Length', 'One or two nights, all meals included'],
      SLEEP,
      RATES,
    ],
    quote: { text: 'Jeep tour, hiking in the desert, camel tour', author: 'Florence H' },
    groups: [
      {
        title: 'One night',
        options: [
          {
            tourName: 'Burdah Arch hiking & one night',
            title: 'Burdah Arch',
            duration: 'Hike ~3 h + 1 night',
            description:
              'Drive to the foot of Burdah Mountain and hike about 3 hours to the biggest arch in Wadi Rum. There is a short scramble just before and after the arch. Then Um Fruth Rock Bridge, the Little Bridge and Khazali Canyon.',
            photo: uploadsUrl('2023/07/Burdah-Arch.jpg'),
            prices: [['1 person', '90 JOD'], ['2–3 people', '60 JOD each'], ['4–8 people', '40 JOD each'], ['9 or more', '25 JOD each']],
            notes: ['Includes all meals, hiking guide, jeep, sleeping equipment, water and tea', 'Starts 10 AM', privateTour(10), ENTRY_FEE],
          },
          {
            tourName: 'Jabel Umm Addamy hiking & one night',
            title: 'Jabel Umm Addamy',
            duration: 'Hike ~2.5 h + 1 night',
            description:
              'A drive of about 40 km through remote valleys to Jabel Umm Addamy (1,832 m), then a guided summit hike. Afterwards, the White Area rock bridge, Elqettar Spring and sunset over the dunes.',
            photo: uploadsUrl('2023/07/9c5529f5-35f9-4753-9b12-b54cc9b4c8a1-e1688476747641.jpg'),
            prices: [['1 person', '125 JOD'], ['2–4 people', '75 JOD each'], ['5–8 people', '50 JOD each'], ['9 or more', '40 JOD each']],
            notes: ['Includes lunch, dinner, breakfast, guide, overnight at camp and the drive back', 'Starts 10 AM', ENTRY_FEE],
          },
        ],
      },
      {
        title: 'Two nights',
        options: [
          {
            tourName: 'Jabel Al Hash hiking: 2 days & 2 nights',
            title: 'Jabel Al Hash',
            duration: '2 days, 2 nights',
            description:
              'Day one is the classic jeep circuit. Day two is a hike of about 5 hours up Jabel Al Hash (1,700 m), described as easy for beginners, with views of all the colours of Wadi Rum.',
            photo: uploadsUrl('2020/06/Hiking-adventures.jpg'),
            prices: [['2 people', '130 JOD each'], ['3–4 people', '100 JOD each'], ['5 or more', '70 JOD each']],
            notes: ['Includes all meals, guide, jeep, sleeping equipment, water and tea', 'Starts 10 AM', 'Children 50% off, under 2 free', ENTRY_FEE],
          },
          {
            tourName: 'Desert hiking & 2 nights',
            title: 'Desert hiking',
            duration: '2 days, 2 nights',
            description:
              'On foot from Rum village past the Nabatean temple, Lawrence’s Spring and Khazali Canyon to camp. Day two: Um Fruth Rock Bridge and the Little Bridge.',
            photo: uploadsUrl('2023/07/24da90a0-84a4-4091-b3d5-2a5a4097e185.jpg'),
            prices: [['2–3 people', '120 JOD each'], ['5–8 people', '80 JOD each']],
            notes: ['Includes 2 nights at camp, all meals, hiking guide and the jeep ride back', ENTRY_FEE],
          },
        ],
      },
    ],
  },

  '/camel-rides': {
    title: 'Camel Rides',
    metaDescription:
      'Camel rides in Wadi Rum: one hour, sunrise, sunset, night and half-day overnight rides from Quiet Village camp.',
    eyebrow: 'Camel rides · Wadi Rum',
    headline: ['The', 'slow way', 'across the sand.'],
    subtitle: 'From one hour to half a day, with an overnight.',
    heroPhoto: uploadsUrl('2023/07/Camels-tour-2.jpg'),
    heroAlt: 'Camels in Wadi Rum',
    cardPhoto: uploadsUrl('2023/07/Camels-tour-1.jpg'),
    lede: 'Camels set the pace in Wadi Rum: unhurried, quiet, and perfectly matched to the landscape.',
    facts: [
      ['Rides', 'One hour to half a day with an overnight'],
      ['When', 'Sunrise, sunset, daytime and night'],
      SLEEP,
      RATES,
    ],
    quote: { text: 'Camel tour was so much fun', author: 'Huw E' },
    groups: [
      {
        title: 'Short rides',
        options: [
          {
            tourName: 'Camel ride: 1 hour',
            title: 'One-hour ride',
            duration: '1 hour',
            description: 'A short ride across the sand with a Bedouin guide. The easiest way to meet the desert’s favourite animal.',
            photo: uploadsUrl('2023/07/Camels-tour.jpg'),
            prices: [['1 person', '15 JOD']],
            notes: [CAMEL_INCLUDES, ENTRY_FEE],
          },
          {
            tourName: 'Camel ride: 3 hours',
            title: 'Three-hour ride',
            duration: '3 hours',
            description: 'From Rum village to the Nabatean temple and Lawrence’s Spring for a break among the mountains, then back.',
            photo: uploadsUrl('2023/07/Camels-tour-1.jpg'),
            prices: [['1 person', '40 JOD']],
            notes: [CAMEL_INCLUDES, ENTRY_FEE],
          },
        ],
      },
      {
        title: 'Sunrise, sunset and night',
        options: [
          {
            tourName: 'Camel ride: sunrise',
            title: 'Sunrise ride',
            duration: '1.5 hours',
            description: 'Sunrise and sunset are the most beautiful scenes in the desert. Ride out as the first light reaches the rock.',
            photo: uploadsUrl('2023/06/sand-dunes-sahara-desert-e1688481425807.jpg'),
            prices: [['1 person', '20 JOD']],
            notes: [CAMEL_INCLUDES, ENTRY_FEE],
          },
          {
            tourName: 'Camel ride: sunset',
            title: 'Sunset ride',
            duration: '1.5 hours',
            description: 'Watch the desert turn gold and red from the back of a camel.',
            photo: uploadsUrl('2023/06/Desert-Sunset-e1688481492330.jpg'),
            prices: [['1 person', '20 JOD']],
            notes: [CAMEL_INCLUDES, ENTRY_FEE],
          },
          {
            tourName: 'Night camel ride',
            title: 'Night ride',
            duration: '1 hour',
            description:
              'Silver moonlight or a sky full of stars, and often shooting stars. This is how the Bedouin used to travel at night.',
            photo: uploadsUrl('2023/07/Stary-night.png'),
            prices: [['1 person', '15 JOD']],
            notes: [CAMEL_INCLUDES, ENTRY_FEE],
          },
        ],
      },
      {
        title: 'Overnight',
        options: [
          {
            tourName: 'Camel ride: half a day, overnight',
            title: 'Half a day & overnight',
            duration: 'Half day + 1 night',
            description:
              'Ride past the Nabatean temple, Lawrence’s Spring, the golden dunes and Khazali Canyon, and arrive at camp by camel for dinner, music and a night under the stars.',
            photo: uploadsUrl('2023/07/Stary-night.png'),
            prices: [['1 person', '75 JOD'], ['2–4 people', '60 JOD each'], ['5–8 people', '50 JOD each'], ['9 or more', '40 JOD each']],
            notes: ['Includes all meals, guide, camel, sleeping equipment, water and tea', 'Back to the village after breakfast', CHILDREN, ENTRY_FEE],
          },
        ],
      },
    ],
  },
};

/** Every bookable tour, derived from the pages above so the booking form never drifts out of sync. */
export const allTourNames = Object.values(tourPages).flatMap((page) =>
  page.groups.flatMap((group) => group.options.map((item) => item.tourName)),
);
