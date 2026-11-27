export interface SalonConfig {
  brandName: string;
  tagline: string;
  phoneDisplay: string;
  phoneHref: string;
  /** International digits only without '+' for WhatsApp click-to-chat links (e.g., 919820456789) */
  whatsappNumber: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  cityStatePin: string;
  fullAddress: string;
  openingHours: {
    days: string;
    hours: string;
  }[];
  /** Google Maps embed iframe src — update coordinates or query string to relocate pin */
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
  socialLinks: {
    instagram: string;
    instagramHandle: string;
    facebook: string;
    pinterest: string;
    youtube: string;
  };
}

export const SALON_CONFIG: SalonConfig = {
  brandName: 'XYZ BEAUTY SALON',
  tagline: 'Bespoke Hair, Bridal Artistry & Holistic Skin Studio',
  phoneDisplay: '+91 98204 56789',
  phoneHref: 'tel:+919820456789',
  whatsappNumber: '919820456789',
  email: 'appointments@xyzbeautysalon.in',
  addressLine1: 'Suite 204, Aurelia Chambers, 14th Road',
  addressLine2: 'Khar West',
  cityStatePin: 'Mumbai, Maharashtra 400052',
  fullAddress: 'Suite 204, Aurelia Chambers, 14th Road, Khar West, Mumbai 400052',
  openingHours: [
    { days: 'Tuesday – Saturday', hours: '10:00 AM – 8:30 PM' },
    { days: 'Sunday', hours: '10:30 AM – 7:00 PM' },
    { days: 'Monday', hours: 'Closed for Studio Reset' },
  ],
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=14th+Road+Khar+West+Mumbai+400052&t=&z=15&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=14th+Road+Khar+West+Mumbai+400052',
  socialLinks: {
    instagram: 'https://instagram.com',
    instagramHandle: '@xyzbeautysalon',
    facebook: 'https://facebook.com',
    pinterest: 'https://pinterest.com',
    youtube: 'https://youtube.com',
  },
};

export function buildWhatsAppUrl(serviceName?: string, customerName?: string, date?: string, time?: string): string {
  const parts: string[] = [
    `Hello ${SALON_CONFIG.brandName}, I would like to book an appointment.`,
  ];

  if (serviceName) {
    parts.push(`Service: ${serviceName}`);
  }
  if (customerName) {
    parts.push(`Name: ${customerName}`);
  }
  if (date) {
    parts.push(`Preferred Date: ${date}`);
  }
  if (time) {
    parts.push(`Preferred Time: ${time}`);
  }

  const message = encodeURIComponent(parts.join('\n'));
  return `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${message}`;
}
