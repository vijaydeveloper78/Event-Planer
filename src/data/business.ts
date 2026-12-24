/**
 * Central business details & placeholders for P.K Events.
 * Replace the bracketed placeholder strings with real details before publishing.
 */
export const BUSINESS_INFO = {
  name: 'P.K Events',
  fullName: 'P.K Events – Balloon Decoration and Light Decoration',
  category: 'Balloon decoration, light decoration, wedding and event planning',
  tagline: 'Making Every Celebration Memorable',
  address: '194, Goshala Road, Ramdev Ji Mandir, Ratlam, Madhya Pradesh',
  shortLocation: 'Goshala Road, Ratlam',
  hours: 'Open 24 hours',
  googleRating: 4.3,
  googleReviewCount: 6,
  // Replace with digits including country code, e.g. '9198XXXXXXXX'
  whatsappNumber: '[NUMBER]',
  // Replace with display/dial phone number, e.g. '+91 98XXX XXXXX'
  phoneDisplay: '[NUMBER]',
  // Replace with full Instagram profile URL
  instagramUrl: '[LINK]',
  // Replace with your direct Google Reviews link
  googleReviewsUrl: '[GOOGLE_REVIEWS_LINK]',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=194+Goshala+Road+Ramdev+Ji+Mandir+Ratlam+Madhya+Pradesh',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=194+Goshala+Road+Ramdev+Ji+Mandir+Ratlam+Madhya+Pradesh&t=&z=16&ie=UTF8&iwloc=&output=embed',
} as const;

export const GENERATED_MEDIA = {
  heroBackdrop: '/src/assets/images/pk_events_hero_decor_1798105623513.jpg',
  lightDecorSample: '/src/assets/images/pk_events_light_decor_1798105622511.jpg',
  roomSurpriseSample: '/src/assets/images/pk_events_room_surprise_1798105624622.jpg',
} as const;

export function hasRealValue(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length > 0 && !trimmed.startsWith('[');
}

export function normalizeDigits(value: string): string {
  return value.replace(/\D/g, '');
}

/**
 * Builds a WhatsApp deep link with a pre-filled English message.
 * When whatsappNumber is still a placeholder, it opens wa.me with the text query
 * so visitors can still compose/preview their enquiry directly.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (hasRealValue(BUSINESS_INFO.whatsappNumber)) {
    const digits = normalizeDigits(BUSINESS_INFO.whatsappNumber);
    if (digits.length >= 10) {
      return `https://wa.me/${digits}?text=${encoded}`;
    }
  }
  return `https://wa.me/?text=${encoded}`;
}

export function getTelHref(): string | null {
  if (!hasRealValue(BUSINESS_INFO.phoneDisplay)) {
    return null;
  }
  const cleaned = BUSINESS_INFO.phoneDisplay.replace(/[^\d+]/g, '');
  return cleaned.length >= 10 ? `tel:${cleaned}` : null;
}

export type ServiceId =
  | 'birthday'
  | 'baby-welcome'
  | 'baby-shower'
  | 'anniversary'
  | 'room-surprise'
  | 'wedding'
  | 'ring-ceremony'
  | 'light-decoration';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  name: string;
  hinLabel: string;
  description: string;
  galleryCategory: GalleryCategory;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'birthday',
    number: '01',
    name: 'Birthday',
    hinLabel: 'Kids & Adult Parties',
    description:
      'Custom color themes, balloon arches, backdrops, and fairy-light setups for homes, halls, or terraces.',
    galleryCategory: 'Birthday',
  },
  {
    id: 'baby-welcome',
    number: '02',
    name: 'Baby Welcome',
    hinLabel: 'Home Welcome Setup',
    description:
      'Soft pastel balloons, warm lights, and a welcoming home entrance arrangement for your new arrival.',
    galleryCategory: 'Baby & Welcome',
  },
  {
    id: 'baby-shower',
    number: '03',
    name: 'Baby Shower',
    hinLabel: 'Celebration Backdrop',
    description:
      'Blush pink, champagne gold, and ivory tones styled into a soft backdrop and photo corner.',
    galleryCategory: 'Baby & Welcome',
  },
  {
    id: 'anniversary',
    number: '04',
    name: 'Anniversary',
    hinLabel: 'Milestone Celebrations',
    description:
      'Warm fairy lights, custom backdrops, and floral-balloon accents crafted for couples and parents.',
    galleryCategory: 'Anniversary & Room',
  },
  {
    id: 'room-surprise',
    number: '05',
    name: 'Room Surprise',
    hinLabel: 'Romantic & Birthday Setups',
    description:
      'Ceiling balloons, LED fairy curtains, warm bedside lighting, and neatly styled bedroom surprises.',
    galleryCategory: 'Anniversary & Room',
  },
  {
    id: 'wedding',
    number: '06',
    name: 'Wedding',
    hinLabel: 'Complete Wedding Events',
    description:
      'Venue lighting, entrance styling, stage backdrops, and complete planning support for every ceremony.',
    galleryCategory: 'Wedding & Ring',
  },
  {
    id: 'ring-ceremony',
    number: '07',
    name: 'Ring Ceremony',
    hinLabel: 'Engagement Stage & Entry',
    description:
      'Photo-ready engagement ring backdrops, soft pink-gold draping, and ambient stage illumination.',
    galleryCategory: 'Wedding & Ring',
  },
  {
    id: 'light-decoration',
    number: '08',
    name: 'Light Decoration',
    hinLabel: 'Home & Venue Lighting',
    description:
      'Warm fairy-light canopies, curtain lights, facade illumination, and festive venue lighting.',
    galleryCategory: 'Light Decor',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Birthday'
  | 'Baby & Welcome'
  | 'Anniversary & Room'
  | 'Wedding & Ring'
  | 'Light Decor';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Birthday',
  'Baby & Welcome',
  'Anniversary & Room',
  'Wedding & Ring',
  'Light Decor',
];

export type MotifType =
  | 'balloon-arch'
  | 'baby-clouds'
  | 'fairy-curtain'
  | 'ring-frame'
  | 'light-canopy'
  | 'room-balloons'
  | 'stage-drape'
  | 'pastel-shower';

export interface GalleryPlaceholderItem {
  id: string;
  slotCode: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  subtitle: string;
  image: string;
  alt: string;
  motif: MotifType;
  tone: 'gold' | 'blush' | 'navy';
}

export const GALLERY_PLACEHOLDERS: GalleryPlaceholderItem[] = [
  {
    id: 'g-01',
    slotCode: 'Demo 01',
    title: 'Birthday Balloon Arch Backdrop',
    category: 'Birthday',
    subtitle: 'Demo photo — replace with your actual birthday setup photo',
    image: '/src/assets/images/gallery_birthday_arch_1798105863462.jpg',
    alt: 'Birthday party balloon arch decoration with deep navy curtain, champagne gold, blush pink balloons and warm fairy lights',
    motif: 'balloon-arch',
    tone: 'gold',
  },
  {
    id: 'g-02',
    slotCode: 'Demo 02',
    title: 'Baby Welcome Home Entry',
    category: 'Baby & Welcome',
    subtitle: 'Demo photo — replace with your actual baby welcome photo',
    image: '/src/assets/images/gallery_baby_welcome_1798105863377.jpg',
    alt: 'Home entrance decorated for a baby welcome with soft pink, cream and gold balloons and warm lights',
    motif: 'baby-clouds',
    tone: 'blush',
  },
  {
    id: 'g-03',
    slotCode: 'Demo 03',
    title: 'Romantic Room Surprise Lights',
    category: 'Anniversary & Room',
    subtitle: 'Demo photo — replace with your actual room surprise photo',
    image: '/src/assets/images/pk_events_room_surprise_1798105624622.jpg',
    alt: 'Romantic bedroom surprise setup with navy wall, fairy string lights, blush-gold balloons and rose petals',
    motif: 'room-balloons',
    tone: 'blush',
  },
  {
    id: 'g-04',
    slotCode: 'Demo 04',
    title: 'Wedding Stage & Fairy Curtain',
    category: 'Wedding & Ring',
    subtitle: 'Demo photo — replace with your actual wedding stage photo',
    image: '/src/assets/images/gallery_wedding_stage_1798105864075.jpg',
    alt: 'Wedding reception stage decorated with navy backdrop, blush and ivory drapes, fairy-light curtain and brass lanterns',
    motif: 'stage-drape',
    tone: 'gold',
  },
  {
    id: 'g-05',
    slotCode: 'Demo 05',
    title: 'Ring Ceremony Photo Backdrop',
    category: 'Wedding & Ring',
    subtitle: 'Demo photo — replace with your actual engagement stage photo',
    image: '/src/assets/images/gallery_ring_ceremony_1798105863925.jpg',
    alt: 'Circular gold ring ceremony backdrop with blush, ivory and champagne gold balloons against deep navy velvet',
    motif: 'ring-frame',
    tone: 'gold',
  },
  {
    id: 'g-06',
    slotCode: 'Demo 06',
    title: 'House & Lawn Light Canopy',
    category: 'Light Decor',
    subtitle: 'Demo photo — replace with your actual light decoration photo',
    image: '/src/assets/images/pk_events_light_decor_1798105622511.jpg',
    alt: 'Outdoor wedding venue illuminated with warm golden fairy-light canopy and brass lanterns under navy sky',
    motif: 'light-canopy',
    tone: 'navy',
  },
  {
    id: 'g-07',
    slotCode: 'Demo 07',
    title: 'Baby Shower Pastel Corner',
    category: 'Baby & Welcome',
    subtitle: 'Demo photo — replace with your actual baby shower photo',
    image: '/src/assets/images/gallery_baby_shower_1798105865727.jpg',
    alt: 'Pastel baby shower living room corner with arched panel, blush pink and gold balloons and warm fairy lights',
    motif: 'pastel-shower',
    tone: 'blush',
  },
  {
    id: 'g-08',
    slotCode: 'Demo 08',
    title: 'Anniversary Wall & String Lights',
    category: 'Anniversary & Room',
    subtitle: 'Demo photo — replace with your actual anniversary decor photo',
    image: '/src/assets/images/gallery_anniversary_wall_1798105864896.jpg',
    alt: 'Intimate terrace anniversary setup with cascading warm fairy-light curtain, gold and blush balloons and candlelit table',
    motif: 'fairy-curtain',
    tone: 'gold',
  },
];

export interface PackageTier {
  id: 'basic' | 'standard' | 'premium';
  name: string;
  tagline: string;
  priceLabel: string;
  recommended?: boolean;
  includes: string[];
  note: string;
}

export const PACKAGES: PackageTier[] = [
  {
    id: 'basic',
    name: 'Basic',
    tagline: 'Simple and neat styling for home celebrations',
    priceLabel: 'Price on request',
    includes: [
      'Selected color balloon bunch & wall styling',
      'Basic welcome/event backdrop arrangement',
      'Warm fairy-light highlight strip',
      'Local Ratlam setup & finishing',
    ],
    note: 'Well suited for intimate room surprises, simple birthdays, or baby welcomes.',
  },
  {
    id: 'standard',
    name: 'Standard',
    tagline: 'Balanced balloon arch and warm lighting theme',
    priceLabel: 'Price on request',
    recommended: true,
    includes: [
      'Custom organic balloon arch or ring backdrop',
      'Warm LED curtain / fairy-light layering',
      'Theme-matched color palette (pastel, gold, blush, or navy)',
      'Photo-ready corner styling',
    ],
    note: 'Popular option for birthday parties, anniversaries, baby showers, and family gatherings.',
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Grand weddings, engagements, and full venue lighting',
    priceLabel: 'Price on request',
    includes: [
      'Custom stage backdrop, entrance decor & layered balloons',
      'Full warm light canopy & venue facade illumination',
      'Multi-zone event planning & coordination',
      'Personalized theme consultation for your event date',
    ],
    note: 'Tailor-made for weddings, ring ceremonies, receptions, and larger celebrations.',
  },
];

export interface WhyItem {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_US: WhyItem[] = [
  {
    number: '01',
    title: 'Custom Theme & Color Match',
    description:
      'Balloon colors and lighting tones are tailored to match your venue, outfits, and occasion mood.',
  },
  {
    number: '02',
    title: '24 Hours Booking Availability',
    description:
      'Whether it is a last-minute surprise or a late-night setup, we are reachable by call and WhatsApp in Ratlam.',
  },
  {
    number: '03',
    title: 'Clean Finishing & Neat Setup',
    description:
      'Every balloon arch, cable, and fairy curtain is safely installed with clean finishing so your photos look great.',
  },
  {
    number: '04',
    title: 'Clear "Price on Request" Quotes',
    description:
      'No hidden charges — share your space and design idea to receive a direct custom quote on WhatsApp.',
  },
];

export interface BookingStep {
  step: string;
  title: string;
  description: string;
}

export const BOOKING_STEPS: BookingStep[] = [
  {
    step: '01',
    title: 'Enquiry',
    description: 'Call or WhatsApp with your event date, venue, and occasion details.',
  },
  {
    step: '02',
    title: 'Theme select',
    description: 'Choose your preferred color palette, balloon design, and lighting style.',
  },
  {
    step: '03',
    title: 'Confirm',
    description: 'Review your quote and timing to confirm your booking slot.',
  },
  {
    step: '04',
    title: 'Decoration',
    description: 'On-time setup and clean finishing for a stress-free celebration.',
  },
];

export interface FeaturedServicePillar {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  enquireValue: string;
}

export const FEATURED_SERVICE_PILLARS: FeaturedServicePillar[] = [
  {
    number: '01',
    title: 'Balloon Decoration',
    description:
      'Custom balloon arches and backdrops for Birthdays, Baby Welcomes, Baby Showers, Anniversaries, and Room Surprises.',
    image: '/src/assets/images/gallery_birthday_arch_1798105863462.jpg',
    alt: 'Balloon decoration arch with champagne gold and blush pink balloons',
    enquireValue: 'Birthday',
  },
  {
    number: '02',
    title: 'Wedding & Ring Ceremony',
    description:
      'Complete planning and styling for wedding stages, engagement ring backdrops, drapery, and family functions.',
    image: '/src/assets/images/gallery_wedding_stage_1798105864075.jpg',
    alt: 'Wedding stage setup with blush and ivory drapes and warm fairy lights',
    enquireValue: 'Wedding',
  },
  {
    number: '03',
    title: 'Light Decoration',
    description:
      'Warm fairy-light canopies, curtain lights, home facade illumination, and festive venue lighting.',
    image: '/src/assets/images/pk_events_light_decor_1798105622511.jpg',
    alt: 'Outdoor venue lit with golden fairy-light canopy and brass lanterns',
    enquireValue: 'Light Decoration',
  },
];

export interface WhyCircleItem {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const WHY_CIRCLES: WhyCircleItem[] = [
  {
    title: 'Custom Theme Design',
    description:
      'Colors, balloons, and drapery customized to fit your venue and personal celebration style.',
    image: '/src/assets/images/gallery_ring_ceremony_1798105863925.jpg',
    alt: 'Custom gold circular ring backdrop with blush balloons',
  },
  {
    title: 'On-Time Neat Setup',
    description:
      'Clean finishing, safe wiring, and timely execution so you can enjoy every moment stress-free.',
    image: '/src/assets/images/gallery_baby_shower_1798105865727.jpg',
    alt: 'Neat indoor baby shower balloon and arch setup',
  },
  {
    title: 'Open 24 Hours Support',
    description:
      'Available across Ratlam on call and WhatsApp for last-minute surprises and late-night enquiries.',
    image: '/src/assets/images/pk_events_room_surprise_1798105624622.jpg',
    alt: 'Romantic bedroom surprise lighting and balloons',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do I confirm a booking?',
    answer:
      'Send your event date, venue, and occasion details on WhatsApp or call us. Once your theme is finalized, we confirm your quote and booking slot.',
  },
  {
    id: 'faq-2',
    question: 'How is decoration pricing calculated?',
    answer:
      'Every event varies by venue size, theme, and customization. That is why all packages are listed as "Price on request" with direct quotes shared on WhatsApp.',
  },
  {
    id: 'faq-3',
    question: 'Can I request a custom balloon color theme?',
    answer:
      'Yes! For Birthdays, Baby Welcomes, Baby Showers, Anniversaries, Weddings, or Ring Ceremonies, we style decorations around your preferred colors and reference photos.',
  },
  {
    id: 'faq-4',
    question: 'Are late-night room surprises and 24-hour bookings available?',
    answer:
      'Yes, P.K Events is open 24 hours in Ratlam. Reach out on WhatsApp or call anytime to check availability for your date.',
  },
];
