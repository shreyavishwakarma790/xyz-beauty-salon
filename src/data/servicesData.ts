export const SERVICE_CATEGORIES = [
  'Haircut & Hairstyling',
  'Hair Coloring',
  'Hair Spa',
  'Keratin Treatment',
  'Facial & Skincare',
  'Bridal Makeup',
  'Party Makeup',
  'Manicure & Pedicure',
  'Nail Art',
  'Waxing & Threading',
] as const;

export type ServiceCategory = (typeof SERVICE_CATEGORIES)[number];

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  name: string;
  description: string;
  priceInr: number;
  priceNote?: string;
  duration: string;
  image: string;
  featuredOnHome?: boolean;
}

export interface SpecialOffer {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  offerPriceInr: number;
  regularPriceInr: number;
  validity: string;
  serviceNameForBooking: string;
}

export interface BridalPackage {
  id: string;
  name: string;
  subtitle: string;
  priceInr: number;
  idealFor: string;
  inclusions: string[];
  image: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'signature-haircut-blowdry',
    category: 'Haircut & Hairstyling',
    name: 'Signature Precision Cut & Blow-Dry',
    description:
      'Face-framing consultation, detoxifying scalp cleanse, bespoke architectural cut, and voluminous round-brush finish.',
    priceInr: 1800,
    duration: '60 mins',
    image: '/src/assets/images/service_hair_styling_1795781993997.jpg',
    featuredOnHome: true,
  },
  {
    id: 'editorial-waves-styling',
    category: 'Haircut & Hairstyling',
    name: 'Editorial Blowout & Soft Waves',
    description:
      'Silky thermal-protected blowout sculpted into effortless brushed waves or sleek glass-hair polish for special occasions.',
    priceInr: 1400,
    duration: '45 mins',
    image: '/src/assets/images/service_hair_styling_1795781993997.jpg',
  },
  {
    id: 'dimensional-balayage',
    category: 'Hair Coloring',
    name: 'Dimensional Honey & Caramel Balayage',
    description:
      'Hand-painted sun-lit ribbons customized to your skin undertone, finished with bond-building gloss and restorative mask.',
    priceInr: 6500,
    priceNote: 'onwards',
    duration: '180 mins',
    image: '/src/assets/images/service_hair_coloring_1795781994291.jpg',
    featuredOnHome: false,
  },
  {
    id: 'ammonia-free-global-color',
    category: 'Hair Coloring',
    name: 'Luminous Global Colour & Gloss',
    description:
      'Rich ammonia-free cream colour delivering uniform vibrancy, grey coverage, and mirror-like cuticle reflection.',
    priceInr: 4200,
    priceNote: 'onwards',
    duration: '120 mins',
    image: '/src/assets/images/service_hair_coloring_1795781994291.jpg',
  },
  {
    id: 'botanical-scalp-hair-spa',
    category: 'Hair Spa',
    name: 'Botanical Argan & Rosemary Hair Spa',
    description:
      'Warm herbal oil infusion, acupressure cranial massage, ultrasonic mist hydration, and deep protein-lipid repair.',
    priceInr: 2200,
    duration: '60 mins',
    image: '/src/assets/images/service_botanical_spa_1795781996610.jpg',
  },
  {
    id: 'keratin-silk-infusion',
    category: 'Keratin Treatment',
    name: 'Formaldehyde-Free Keratin Silk Infusion',
    description:
      'Humidity-shielding smoothing ritual that tames frizz for up to 16 weeks while preserving natural body and softness.',
    priceInr: 7500,
    priceNote: 'onwards',
    duration: '150 mins',
    image: '/src/assets/images/service_hair_styling_1795781993997.jpg',
  },
  {
    id: 'rose-quartz-glow-facial',
    category: 'Facial & Skincare',
    name: 'Rose Quartz Sculpting & Radiance Facial',
    description:
      'Double botanical cleanse, gentle lactic resurfacing, lymphatic gua sha drainage, and LED collagen illumination.',
    priceInr: 3600,
    duration: '75 mins',
    image: '/src/assets/images/service_facial_skincare_1795781995283.jpg',
    featuredOnHome: true,
  },
  {
    id: 'hydra-barrier-therapy',
    category: 'Facial & Skincare',
    name: 'Ceramide Hydra-Calm Skin Therapy',
    description:
      'Intensive moisture barrier restoration with hyaluronic cryo-infusion and calming oat-chamomile velvet mask.',
    priceInr: 3200,
    duration: '60 mins',
    image: '/src/assets/images/service_facial_skincare_1795781995283.jpg',
  },
  {
    id: 'royal-hd-bridal-makeup',
    category: 'Bridal Makeup',
    name: 'Signature Couture HD Bridal Makeup',
    description:
      'Sweat-resistant airbrush or HD skin finish, custom lash layering, traditional hairstyling, and saree or dupatta draping.',
    priceInr: 24000,
    duration: '210 mins',
    image: '/src/assets/images/service_bridal_makeup_1795781995776.jpg',
    featuredOnHome: true,
  },
  {
    id: 'soft-glam-party-makeup',
    category: 'Party Makeup',
    name: 'Evening Soft-Glam & Reception Look',
    description:
      'Luminous sculpted complexion, bronzed or rose-gold eyes, long-wear satin lip, and sleek chignon or textured waves.',
    priceInr: 6500,
    duration: '90 mins',
    image: '/src/assets/images/service_party_makeup_1795781996088.jpg',
  },
  {
    id: 'champagne-rose-mani-pedi',
    category: 'Manicure & Pedicure',
    name: 'Champagne Rose Spa Manicure & Pedicure',
    description:
      'Warm rosewater soak, precision cuticle care, fine sugar polish, shea butter reflexology massage, and sheer gel colour.',
    priceInr: 2400,
    duration: '75 mins',
    image: '/src/assets/images/service_nails_manicure_1795781997072.jpg',
    featuredOnHome: true,
  },
  {
    id: 'bespoke-minimalist-nail-art',
    category: 'Nail Art',
    name: 'Bespoke Gold Leaf & French Nail Art',
    description:
      'Soft-gel overlays adorned with hand-placed 24k gold leaf accents, micro-French tips, or pearl chrome glazing.',
    priceInr: 1950,
    duration: '60 mins',
    image: '/src/assets/images/service_nails_manicure_1795781997072.jpg',
  },
  {
    id: 'chocolate-silk-waxing-threading',
    category: 'Waxing & Threading',
    name: 'Rica Velvet Waxing & Brow Architecture',
    description:
      'Low-temperature Italian liposoluble wax for sensitive skin paired with organic cotton brow mapping and soothing aloe mist.',
    priceInr: 1250,
    duration: '45 mins',
    image: '/src/assets/images/service_botanical_spa_1795781996610.jpg',
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'weekday-glow-ritual',
    title: 'Midweek Radiance Ritual',
    subtitle: 'Tuesday – Thursday · 10:00 AM – 4:00 PM',
    description:
      'Combine our Rose Quartz Sculpting Facial with the Botanical Argan Hair Spa and complimentary round-brush blow-dry.',
    offerPriceInr: 4600,
    regularPriceInr: 5800,
    validity: 'Valid on weekday studio bookings',
    serviceNameForBooking: 'Midweek Radiance Ritual (Facial + Hair Spa)',
  },
  {
    id: 'luxe-hand-foot-duo',
    title: 'Champagne Nail & Brow Edit',
    subtitle: 'Signature Spa Pairing',
    description:
      'Enjoy a Champagne Rose Spa Manicure & Pedicure paired with precision organic brow architecture and soothing rose mist.',
    offerPriceInr: 2550,
    regularPriceInr: 3150,
    validity: 'Includes complimentary gel soak-off',
    serviceNameForBooking: 'Champagne Nail & Brow Edit',
  },
  {
    id: 'silk-hair-renewal',
    title: 'Frizz-Free Silk Renewal',
    subtitle: 'Seasonal Hair Care Package',
    description:
      'Formaldehyde-Free Keratin Silk Infusion paired with a precision trim and travel-size sulfate-free home care serum.',
    offerPriceInr: 7900,
    regularPriceInr: 9300,
    validity: 'Complimentary aftercare mini included',
    serviceNameForBooking: 'Frizz-Free Silk Renewal (Keratin + Trim)',
  },
];

export const BRIDAL_PACKAGES: BridalPackage[] = [
  {
    id: 'intimate-trousseau',
    name: 'The Intimate Trousseau',
    subtitle: 'Pre-Wedding Glow & Ceremony Edit',
    priceInr: 32000,
    idealFor: 'Civil Ceremonies & Intimate Celebrations',
    image: '/src/assets/images/service_party_makeup_1795781996088.jpg',
    inclusions: [
      '1 Couture HD Bridal Makeup & Hairstyling session',
      '1 Rose Quartz Sculpting Facial (5 days prior)',
      'Champagne Rose Spa Manicure & Pedicure',
      'Custom saree or veil pinning & fresh floral hair placement',
    ],
  },
  {
    id: 'royal-heritage-bride',
    name: 'The Heritage Bride',
    subtitle: 'Complete Two-Function Bridal Experience',
    priceInr: 54000,
    idealFor: 'Sangeet / Cocktail & Main Wedding Ceremony',
    image: '/src/assets/images/service_bridal_makeup_1795781995776.jpg',
    inclusions: [
      '2 Signature Makeup & Hair Looks (Sangeet + Wedding)',
      'Complimentary 90-minute Bridal Look Trial at the studio',
      'Botanical Hair Spa & Bespoke Gold Leaf Nail Art',
      'Rica Velvet Full-Body Waxing & Brow Architecture',
    ],
  },
  {
    id: 'atelier-couture-suite',
    name: 'The Atelier Couture Suite',
    subtitle: 'Full 3-Event Luxury Bridal Residency',
    priceInr: 78000,
    idealFor: 'Mehendi, Sangeet, Wedding & Reception',
    image: '/src/assets/images/about_salon_atelier_1795781993691.jpg',
    inclusions: [
      '3 Bespoke Bridal Looks with Senior Lead Artist Meera Kapoor',
      'Two 75-minute Pre-Bridal Radiance Facials & Keratin Gloss',
      'Private Bridal Suite access with refreshments for 2 guests',
      'Touch-up vanity kit and full family styling coordination',
    ],
  },
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
