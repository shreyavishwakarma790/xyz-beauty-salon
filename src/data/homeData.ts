export interface WhyChooseUsItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  context: string;
  service: string;
  quote: string;
  rating: number;
}

export interface InstagramPost {
  id: string;
  image: string;
  alt: string;
  caption: string;
}

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'master-artists',
    number: '01',
    title: 'Master Stylists & Certified Artists',
    description:
      'Every specialist holds 8+ years of studio experience and completes quarterly international training in hair architecture and skin-first bridal artistry.',
  },
  {
    id: 'clean-luxury',
    number: '02',
    title: 'Botanical & Ammonia-Free Formulations',
    description:
      'Curated European haircare, formaldehyde-free keratin, and clean dermatological skincare tailored to humid Indian climates.',
  },
  {
    id: 'sterile-sanctuary',
    number: '03',
    title: 'Unhurried Hygiene & Private Suites',
    description:
      'Autoclave-sterilized instruments, private bridal and facial suites, and tranquil sunlit interiors designed for genuine restoration.',
  },
  {
    id: 'transparent-care',
    number: '04',
    title: 'Bespoke Consultation & Upfront Pricing',
    description:
      'Every visit begins with a complimentary hair or skin diagnostic and a clear service plan before a single treatment begins.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'riya-malhotra',
    name: 'Riya Malhotra',
    context: 'Heritage Bride · December Wedding',
    service: 'Signature Couture HD Bridal Makeup',
    quote:
      'Before my trial, I worried bridal makeup would feel heavy after 10 hours. Meera created a luminous, weightless finish that photographed effortlessly from my morning pheras right through midnight.',
    rating: 5,
  },
  {
    id: 'kavya-nair',
    name: 'Kavya Nair',
    context: 'Creative Director · Regular Guest',
    service: 'Dimensional Caramel Balayage & Cut',
    quote:
      'After years of dry ends from harsh salon bleach, Ananya transformed my hair with ammonia-free caramel ribbons and a precision cut that still holds its shape two months later.',
    rating: 5,
  },
  {
    id: 'sanya-chawla',
    name: 'Sanya Chawla',
    context: 'Architect · Monthly Skin Rituals',
    service: 'Rose Quartz Sculpting & Radiance Facial',
    quote:
      'My skin used to flare up before every major event. Three monthly gua sha facials with Elena calmed my redness completely and gave my complexion a lasting, makeup-optional glow.',
    rating: 5,
  },
];

export const INSTAGRAM_GALLERY: InstagramPost[] = [
  {
    id: 'ig-1',
    image: '/src/assets/images/service_bridal_makeup_1795781995776.jpg',
    alt: 'Luminous South Asian bridal makeup look with soft champagne gold shimmer',
    caption: 'Golden hour bridal radiance',
  },
  {
    id: 'ig-2',
    image: '/src/assets/images/service_hair_coloring_1795781994291.jpg',
    alt: 'Hand-painted honey caramel balayage waves in natural window light',
    caption: 'Sun-lit honey caramel ribbons',
  },
  {
    id: 'ig-3',
    image: '/src/assets/images/service_nails_manicure_1795781997072.jpg',
    alt: 'Sheer blush pink almond manicure with champagne gold leaf accent',
    caption: 'Sheer blush & 24k gold leaf',
  },
  {
    id: 'ig-4',
    image: '/src/assets/images/service_facial_skincare_1795781995283.jpg',
    alt: 'Rose quartz gua sha facial sculpting ritual in private treatment suite',
    caption: 'Rose quartz lymphatic ritual',
  },
  {
    id: 'ig-5',
    image: '/src/assets/images/service_party_makeup_1795781996088.jpg',
    alt: 'Evening soft glam makeup with sleek chignon updo and sculpted skin',
    caption: 'Evening reception soft glam',
  },
  {
    id: 'ig-6',
    image: '/src/assets/images/hero_salon_luxury_1795781993525.jpg',
    alt: 'XYZ Beauty Salon interior with arched champagne mirrors and peonies',
    caption: 'Morning light inside our Khar studio',
  },
];
