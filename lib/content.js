// All copy is verbatim from baliwoodbingin.com (see docs/source-audit/03-content-inventory.md).
// Typos in the source are kept on purpose.
import data from './site-content.json';

export const CONTACT = data.contact;
export const BOOKING = data.booking;
export const SEO = data.seo;

export const NAV = [
  { id: 'resort', label: 'Resort' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'villa', label: 'Villa' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'bingin', label: 'Bingin' },
  { id: 'stay', label: 'Contact' },
];

// Hero: per-slide step pattern for the terrace-step reveal.
// dir: where the edge travels to; steps: tread count; rise: riser depth (share of the frame)
export const HERO_SLIDES = [
  { src: 'hero-courtyard', alt: 'The courtyard of Baliwood Bingin: white terraces, palms and the two-tier pool below the bamboo shala roof', pos: '50% 60%' },
  { src: 'hero-pool-steps', alt: 'White terrace steps either side of the glass-fronted upper pool spilling into the main pool', pos: '50% 55%', louvre: { axis: 'y', count: 8, order: 'start', turn: 1 } },
  { src: 'hero-courtyard-b', alt: 'Aerial view over the palms to the main pool with the Baliwood B tiled into its floor', pos: '50% 50%', louvre: { axis: 'y', count: 11, order: 'end', turn: -1 } },
  { src: 'hero-pool-b', alt: 'Looking straight down on the pool, the gold B monogram on its floor and two swimmers', pos: '50% 45%', louvre: { axis: 'x', count: 6, order: 'start', turn: 1 } },
];
// the change back to slide 1
export const HERO_RETURN = { axis: 'y', count: 9, order: 'centre', turn: 1 };

export const HERO = {
  title: 'Your ultimate wellness resort in Bali',
  lead: 'In the heart of Bingin, Uluwatu, 5 minutes from the beach. Pool, rooftop yoga shala, spa and rooms with terrace, balcony or plunge pool.',
};

export const RESORT = {
  title: 'More than a place to sleep',
  text: 'In the heart of Bingin, Uluwatu, just 5 minutes from the beach, Baliwood Bingin is a beautifully designed, adults-only boutique resort with a glass-fronted pool. Start the day in our rooftop yoga shala, unwind with a treatment in the spa, and end it by the fire pit. Book one of our 14 individually designed rooms, or take the whole resort for your retreat or celebration.',
  facts: ['14 bedrooms', 'Adults-only', '5 minutes from the beach'],
  facilities: [
    { id: 'shala', name: 'Rooftop yoga shala', text: data.facilities[0].text, img: 'resort-shala', alt: 'The bamboo yoga shala on the roof, lit at night' },
    { id: 'spa', name: 'Onsite spa', text: data.facilities[1].text, img: 'resort-spa', alt: 'The spa reception with the Baliwood B' },
    { id: 'pool', name: 'Pool', text: data.facilities[2].text, img: 'resort-pool', alt: 'Guests with a floating breakfast in the glass-fronted pool' },
    { id: 'lounge', name: 'Common area', text: data.facilities[3].text, img: 'resort-lounge', alt: 'The sunken lounge and fire pit beside the upper pool' },
  ],
};

const room = (id) => data.rooms.find((r) => r.id === id);

export const ROOMS_INTRO = {
  title: 'Our rooms',
  text: 'Experience comfort and elegance in our 14 thoughtfully designed bedrooms. Whether you choose a terrace room with Bingin views or a spacious suite with a private plunge pool, every detail ensures a memorable stay.',
  amenities: ['Air conditioning', 'Fan', 'High-speed Wi-Fi', 'Complimentary coffee/tea', 'Bottled water', 'Personal safe', 'Luxury bath products', 'Daily housekeeping'],
};

export const ROOMS = [
  {
    id: 'balcony-room', name: 'Balcony room', cover: 'room-balcony',
    facts: ['44 m²', 'Up to 2 adults', 'King-size bed'],
    text: 'Located on the upper floor, our Balcony Rooms are thoughtfully designed to offer both comfort and style. Each room opens onto a private balcony overlooking the pool and palms.',
    chips: ['Upper floor', 'Private balcony with pool view', 'Rain shower', 'Desk and make-up table', 'Minibar', 'Bathrobes'],
  },
  {
    id: 'garden-room', name: 'Garden room with terrace', cover: 'room-garden',
    facts: ['52 m²', 'Up to 2 adults', 'King-size bed'],
    text: 'Located on the ground floor, our spacious Garden Rooms open onto a private terrace screened by palms, designed to create a relaxing atmosphere.',
    chips: ['A metre above the pool deck', 'Private terrace', 'Partially open-air shower', 'Bar counter', 'Reading corner', 'Minibar'],
  },
  {
    id: 'poolside-room', name: 'Poolside room with terrace', cover: 'room-poolside',
    facts: ['56 m²', 'Up to 3 guests', 'King-size bed'],
    text: 'Located on the ground floor, our spacious Poolside Rooms open onto a private terrace screened by palms, with the pool just a step beyond.',
    chips: ['A step from the pool', 'Private terrace', 'Partially open-air garden shower', 'Bar counter', 'Reading corner', 'Beach towels'],
  },
  {
    id: 'poolside-twin', name: 'Poolside twin with terrace', cover: 'room-twin',
    facts: ['56 m²', 'Up to 3 guests', 'Two single beds'],
    text: 'Located on the ground floor, our spacious Poolside Twins open onto a private terrace screened by palms, with the pool just a step beyond.',
    chips: ['Two single beds, 120 × 200 cm', 'Private terrace', 'Partially open-air garden shower', 'Reading corner', 'Minibar', 'Beach towels'],
  },
  {
    id: 'plunge-pool-suite', name: 'Plunge pool suite', cover: 'room-suite',
    facts: ['78 m²', 'Up to 2 (3 with sofa bed)', 'King-size bed'],
    text: 'Set apart on the upper floor, our Plunge Pool Suites are the only rooms at Baliwood Bingin with a pool of their own.',
    chips: ['Private plunge pool', 'Large private terrace', 'Separate lounge area', 'Sofa bed', 'Minibar', 'Bathrobes'],
  },
].map((r) => ({ ...r, gallery: room(r.id).gallery.map((_, i) => `gal-${r.id}-${i + 1}`), features: room(r.id).features }));

export const VILLA = {
  title: 'Your private villa in Uluwatu',
  lead: data.villa.paragraphs[0],
  facts: ['14 en-suite rooms', 'Up to 30 guests', '12 king size beds | 4 single beds', 'Flexible cancellation'],
  price: { from: 'From', amount: '€2,800', per: 'per night' },
  tabs: [
    { id: 'spaces', label: 'Spaces', text: 'An open-plan kitchen with a long dining table for shared meals, a sunken lounge opening onto the two-tier glass-fronted pool, an on-site spa, and a bamboo yoga shala that takes up the whole rooftop, with views over the hills of Uluwatu.' },
    { id: 'who', label: 'Who it’s for', text: 'Retreats and workshops, milestone birthdays and special occasions, pre-wedding groups, and families and friends who want a place of their own.' },
    { id: 'tailored', label: 'Tailored', text: 'Our team will help plan your stay around your schedule, and can arrange extras such as private yoga classes, spa treatments, and a projector for workshops or movie nights on the rooftop.' },
    { id: 'care', label: 'Taken care of', text: 'Our warm, attentive team is on hand throughout your stay, from a light breakfast every morning and daily housekeeping to fresh water, drinks and poolside service whenever you need it.' },
  ],
  strip: [
    { img: 'villa-kitchen', alt: 'The open-plan kitchen and long dining table' },
    { img: 'villa-lounge', alt: 'The sunken lounge by the two-tier pool' },
    { img: 'villa-aerial', alt: 'The resort and pool from above' },
  ],
};

export const WELLNESS = {
  title: 'Yoga, spa, retreats and celebrations',
  text: 'We offer bespoke wellness packages that include yoga sessions, spa treatments, and healthy meals. Whether you’re here for a short stay or a week-long retreat, our packages are designed to cater to your needs and enhance your well-being.',
  panels: [
    {
      id: 'yoga', name: 'Yoga', img: 'well-yoga', alt: 'A morning class in the rooftop bamboo shala', topic: 'Yoga',
      title: 'A sanctuary for mind and body',
      text: 'Settled on our rooftop, our 90-square-meter yoga shala is designed to cultivate peace and mindfulness. Join our sunrise yoga and meditation classes or book a personalized session on the rooftop deck or in your private suite.',
      chips: data.yogaPrivate,
      cta: 'Book a yoga session',
    },
    {
      id: 'spa', name: 'Spa', img: 'well-spa', alt: 'A treatment room in the onsite spa', topic: 'Spa',
      title: 'Your personalized oasis',
      text: 'Our spa is designed to create a serene and inviting atmosphere where you can truly relax and escape. Indulge in our private treatment rooms, complete with soothing music and soft lighting.',
      chips: data.spaTreatments,
      cta: 'Book your escape',
    },
    {
      id: 'retreats', name: 'Retreats', img: 'well-retreats', alt: 'A group stretching under the bamboo ribs of the shala', topic: 'Retreat',
      title: 'Wellness retreats and transformative experiences',
      text: 'Whether you’re looking to host an unforgettable retreat or join us for one of our curated retreats or workshops, our resort offers the perfect setting for transformative journeys.',
      chips: data.retreatInterests,
      cta: 'Host or join a retreat',
    },
    {
      id: 'occasions', name: 'Occasions', img: 'well-occasions', alt: 'The long dining table laid for a group dinner', topic: 'Occasion',
      title: 'Create lifelong memories',
      text: 'Whether you are celebrating a milestone birthday surrounded by friends and family, planning an intimate engagement, marking a significant anniversary, or reuniting with loved ones, our resort provides the perfect backdrop.',
      chips: data.occasionInterests,
      cta: 'Book your event',
    },
  ],
};

export const BINGIN = {
  title: 'Discover the magic of Bali',
  text: 'Baliwood Bingin is located right in the heart of Uluwatu. For those looking to catch some waves, the nerby surf spots offer some of the best breaks in Bali with beaches such as Bingin, Padang Padang and Dreamland.',
  note: 'Close to Uluwatu’s surf breaks, beach clubs and sunset spots, and about 50 minutes from the airport.',
  tiles: [
    { img: 'bingin-surf', caption: 'Surfing world class waves', alt: 'A surfer walking out at Bingin', pos: '60% 50%' },
    { img: 'bingin-sunset-swim', caption: 'Iconic sunset viewpoints', alt: 'Two swimmers in the sea at sunset', pos: '50% 40%' },
    { img: 'bingin-cliffs', caption: 'Stunning cliffs', alt: 'Uluwatu cliffs and bougainvillea above the surf', pos: '50% 50%' },
    { img: 'bingin-reef', caption: 'Turquoise waters', alt: 'Waves breaking over the reef, seen from above', pos: '50% 50%' },
    { img: 'bingin-cave', caption: 'Padang Padang and Dreamland', alt: 'A surfer in a sea cave looking out at the ocean', pos: '55% 50%' },
    { img: 'bingin-sunset', caption: 'Sunsets over the Indian Ocean', alt: 'Sunset over the reef at low tide', pos: '50% 50%' },
  ],
  reviews: data.testimonials,
};

export const STAY = {
  title: 'Plan your stay',
  bestRate: 'Book on our official website and save 10% compared to third-party booking sites, plus priority supports for special requests.',
  offers: [
    { title: 'Tropical Wellness Escape', img: 'well-spa', alt: 'Massage tables in the spa room', text: 'Book a minimum 3-night stay and receive exceptional benefits.', list: data.offerTropicalWellnessEscape.inclusion },
    { title: 'Last Minute Escape', img: 'resort-pool', alt: 'The pool at Baliwood Bingin', text: data.lastMinute },
  ],
  topics: ['Room stay', 'Rent the villa', 'Yoga', 'Spa', 'Retreat', 'Occasion'],
  faq: data.faq
    .filter((f) => !/neighborhood|restaurants and shops/i.test(f.q))
    .map((f) => ({ q: f.q, a: f.a })),
};
