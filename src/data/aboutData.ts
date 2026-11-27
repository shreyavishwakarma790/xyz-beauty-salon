export interface ExpertProfile {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  bio: string;
  image: string;
}

export interface CoreValue {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export const ABOUT_STORY = {
  eyebrow: 'Established 2018 · Khar West, Mumbai',
  headline: 'About XYZ Beauty Salon',
  intro:
    'Born from a desire to replace rushed salon appointments with unhurried artistry, XYZ Beauty Salon is an intimate sanctuary where modern hair architecture, luminous bridal makeup, and clinical-botanical skincare converge.',
  paragraphs: [
    'When we opened our doors in 2018, we envisioned a space bathed in warm natural light, calm travertine stone, and unhurried conversation. Rather than treating beauty as an assembly line, every appointment begins with a quiet one-on-one diagnostic consultation.',
    'From ammonia-free dimensional colour and formaldehyde-free keratin care to rose-quartz lymphatic facials and heirloom bridal artistry, our studio pairs international formulations with gentle, mindful Indian hospitality.',
  ],
  mission: {
    title: 'Our Mission',
    body: 'To craft deeply personalized hair, skin, and bridal experiences using clean, high-performance formulations and unhurried master craftsmanship—so every guest leaves feeling authentically radiant and restored.',
  },
  vision: {
    title: 'Our Vision',
    body: 'To set the benchmark for mindful luxury beauty in India: a sanctuary celebrated for transparent ingredient standards, hospital-grade hygiene, and timeless editorial elegance.',
  },
  philosophy: {
    title: 'Our Philosophy & Commitment to Beauty',
    quote:
      'True elegance never masks who you are—it illuminates healthy hair, luminous skin, and quiet self-assurance.',
    body: 'We believe beauty rituals should nurture long-term hair and skin vitality rather than offer quick compromises. Every brush, steamer, and serum in our studio is chosen to respect your natural texture, tone, and barrier health.',
  },
};

export const EXPERTS_TEAM: ExpertProfile[] = [
  {
    id: 'ananya-deshmukh',
    name: 'Ananya Deshmukh',
    role: 'Creative Director & Master Hairstylist',
    experience: '12 Years Experience · London & Mumbai',
    specialty: 'Architectural Cuts & Dimensional Balayage',
    bio: 'Trained at Vidal Sassoon London, Ananya specializes in bespoke dry-cut shaping and sunlit caramel colour transitions tailored for Indian hair textures.',
    image: '/src/assets/images/expert_director_hair_1795781998041.jpg',
  },
  {
    id: 'meera-kapoor',
    name: 'Meera Kapoor',
    role: 'Lead Bridal Makeup Artist',
    experience: '10 Years Experience · Editorial & Bridal',
    specialty: 'Luminous Skin-First Bridal Artistry',
    bio: 'Renowned for weightless, sweat-resistant HD finishes that honour natural bone structure, Meera has styled over 450 brides across destination and heritage weddings.',
    image: '/src/assets/images/expert_bridal_artist_1795781998020.jpg',
  },
  {
    id: 'elena-vaz',
    name: 'Elena Vaz',
    role: 'Senior Holistic Skin Specialist',
    experience: '9 Years Experience · Clinical Aesthetics',
    specialty: 'Sculpting Gua Sha & Barrier Therapy',
    bio: 'Combining European lymphatic massage with gentle dermatological actives, Elena curates restorative facial programmes for sensitive, bridal, and fatigued skin.',
    image: '/src/assets/images/expert_skin_specialist_1795781999793.jpg',
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    id: 'quality',
    number: '01',
    title: 'Quality',
    description:
      'We partner exclusively with certified ammonia-free colour houses, botanical serums, and dermatologically tested luxury formulations.',
  },
  {
    id: 'hygiene',
    number: '02',
    title: 'Hygiene',
    description:
      'Medical-grade autoclave sterilization for every metallic tool, single-use disposables for nail and waxing suites, and fresh linen per guest.',
  },
  {
    id: 'care',
    number: '03',
    title: 'Care',
    description:
      'Each visit begins with an unhurried scalp, skin, or undertone consultation—never a rushed template or generic upsell.',
  },
  {
    id: 'trust',
    number: '04',
    title: 'Trust',
    description:
      'Transparent INR pricing discussed upfront prior to treatment, honest hair-health guidance, and dedicated artist continuity.',
  },
  {
    id: 'excellence',
    number: '05',
    title: 'Excellence',
    description:
      'Continuous masterclasses in Paris, London, and Seoul ensure our techniques remain effortlessly contemporary yet timeless.',
  },
];

export const INTERIOR_GALLERY: GalleryPhoto[] = [
  {
    id: 'main-styling-atelier',
    title: 'The Styling Atelier',
    caption: 'Sunlit travertine stations with arched champagne-brass mirrors',
    image: '/src/assets/images/hero_salon_luxury_1795781993525.jpg',
  },
  {
    id: 'private-spa-suite',
    title: 'Private Facial Sanctuary',
    caption: 'Candlelit linen suite designed for quiet skin restoration',
    image: '/src/assets/images/about_salon_atelier_1795781993691.jpg',
  },
  {
    id: 'botanical-apothecary',
    title: 'Botanical Apothecary Bar',
    caption: 'Freshly blended essential oils, keratin elixirs, and herbal infusions',
    image: '/src/assets/images/service_botanical_spa_1795781996610.jpg',
  },
  {
    id: 'nail-lounge',
    title: 'The Nail & Brow Lounge',
    caption: 'Curated sheer blush polishes and delicate gold-leaf artistry',
    image: '/src/assets/images/service_nails_manicure_1795781997072.jpg',
  },
];
