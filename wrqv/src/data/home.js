import { uploadsUrl } from '../utils/images.js';

export const tentPhotos = [
  '2026/06/PHOTO-2026-02-23-11-19-47.jpg',
  '2026/06/PHOTO-2026-02-23-13-00-12-3.jpg',
  '2026/06/PHOTO-2026-02-23-13-00-11.jpg',
  '2026/06/PHOTO-2026-02-23-13-00-12-4.jpg',
  '2026/06/PHOTO-2026-02-23-13-00-12-2.jpg',
].map(uploadsUrl);

export const galleryPhotos = [
  'Hiking-site',
  '648749e5-65be-48bb-a7d2-d573b88353f1',
  '86d61a99-214d-43ae-82f3-5470a90edf70',
  '22f1c455-5086-4774-80dc-657eac0fa3e2',
  '3d5a7a7a-dcd6-4259-bd65-cd7706eb2f56',
  'b11505ac-6e8e-4656-918a-9b79a29cb37f-2',
  'd3701d10-a6be-4302-8dc3-a82f318a27c8',
  'dabc5416-302f-40d9-9477-c2dc765b0561',
  'f1dd12df-c099-4b74-92ef-1c6a62ab25af-2',
].map((name) => uploadsUrl(`2023/06/${name}.jpg`));

export const campPhotos = ['2023/07/Our-bivouac.jpg', '2023/07/our-bivouacs.jpg', '2023/07/Campsite-overview.jpg'].map(uploadsUrl);

export const stayOptions = [
  {
    name: 'Panorama Eco Wooden Tents',
    description:
      'Thoughtfully designed for comfort in the desert, Panorama tents pair warm wooden interiors with a private ensuite bathroom and air conditioning. Double, twin and triple configurations provide a quiet, restorative stay for couples, families and small groups.',
  },
  {
    name: 'Bedouin camp tents',
    description:
      'Traditional tents at our camp, with modern toilets and hot water built in Bedouin style. Prefer the open sky? You can also sleep outside under the stars.',
    price: 'Included',
    priceNote: 'in every overnight tour, with sleeping equipment and meals',
  },
];

export const heroPhoto = campPhotos[2];
export const introPhoto = uploadsUrl('2023/06/bf4f19e8-5da9-4f3b-b238-11efaa56372c-e1688480628979.jpg');

export const experienceCards = [
  {
    number: '01',
    title: 'Jeep tours',
    description:
      'From two hours to a full day, with a licensed guide, lunch and water on the road. Add a night at camp.',
    path: '/jeep-tours',
    image: uploadsUrl('2023/07/Jeep-tours.jpg'),
  },
  {
    number: '02',
    title: 'Camel rides',
    description: 'One hour, sunrise, night, or half a day with an overnight. The slow way to read the desert.',
    path: '/camel-rides',
    image: uploadsUrl('2023/07/Camels-tour-1.jpg'),
  },
  {
    number: '03',
    title: 'Hiking',
    description: 'Burdah Arch, Jabel Umm Addamy, Jabel Al Hash and longer desert treks, with nights at camp.',
    path: '/hiking',
    image: uploadsUrl('2023/07/9c5529f5-35f9-4753-9b12-b54cc9b4c8a1-e1688476747641.jpg'),
  },
];

export const landmarks = [
  'Umm Fruth Rock Bridge',
  'Burdah Rock Bridge',
  'Golden Sand Dunes',
  'Khazali Canyon',
  "Lawrence's Spring",
  'The Nabatean temple',
  'Lawrence house',
];

export const guestReviews = [
  { quote: 'A very friendly Bedouin family runs it. The food is local and great.', author: 'Marcel', source: 'Tripadvisor' },
  { quote: 'Silence in the protected area and a spectacular starry sky.', author: 'Sabrina C', source: 'Tripadvisor' },
  { quote: 'Hosts attentive and welcoming. Dinners were delicious.', author: 'Huw E', source: 'Tripadvisor' },
];

export const reviewSummary = 'Excellent on Tripadvisor, 377 reviews';
