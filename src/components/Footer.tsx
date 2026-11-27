import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { SALON_CONFIG, buildWhatsAppUrl } from '../data/salonConfig';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#2D221E] text-[#FFF9F3] border-t border-[#C5A46D]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-block font-serif text-2xl font-semibold tracking-[0.06em] text-[#FFF9F3]"
            >
              {SALON_CONFIG.brandName}
            </Link>
            <p className="text-sm leading-relaxed text-[#FFF9F3]/75 max-w-xs">
              {SALON_CONFIG.tagline}. Thoughtfully crafted treatments in a calm, sunlit sanctuary.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={SALON_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full border border-[#C5A46D]/35 flex items-center justify-center text-[#FFF9F3]/85 hover:bg-[#C5A46D] hover:text-[#2D221E] hover:border-[#C5A46D] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SALON_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full border border-[#C5A46D]/35 flex items-center justify-center text-[#FFF9F3]/85 hover:bg-[#C5A46D] hover:text-[#2D221E] hover:border-[#C5A46D] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={SALON_CONFIG.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full border border-[#C5A46D]/35 flex items-center justify-center text-[#FFF9F3]/85 hover:bg-[#C5A46D] hover:text-[#2D221E] hover:border-[#C5A46D] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Chat"
                className="w-10 h-10 rounded-full border border-[#C5A46D]/35 flex items-center justify-center text-[#FFF9F3]/85 hover:bg-[#C5A46D] hover:text-[#2D221E] hover:border-[#C5A46D] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#F5DDE1] mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#FFF9F3]/80">
              <li>
                <Link to="/" className="hover:text-[#C5A46D] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C5A46D] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#C5A46D] transition-colors">
                  Services &amp; Menu
                </Link>
              </li>
              <li>
                <Link to="/services#bridal" className="hover:text-[#C5A46D] transition-colors">
                  Bridal Packages
                </Link>
              </li>
              <li>
                <Link to="/contact#booking" className="hover:text-[#C5A46D] transition-colors">
                  Book Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#F5DDE1] mb-4">Visit &amp; Contact</h3>
            <ul className="space-y-3 text-sm text-[#FFF9F3]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {SALON_CONFIG.addressLine1}, {SALON_CONFIG.addressLine2}, {SALON_CONFIG.cityStatePin}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A46D] shrink-0" aria-hidden="true" />
                <a href={SALON_CONFIG.phoneHref} className="hover:text-[#C5A46D] transition-colors tabular-nums">
                  {SALON_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A46D] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SALON_CONFIG.email}`}
                  className="hover:text-[#C5A46D] transition-colors break-all"
                >
                  {SALON_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours Column */}
          <div>
            <h3 className="font-serif text-lg font-medium text-[#F5DDE1] mb-4">Studio Hours</h3>
            <ul className="space-y-2.5 text-sm text-[#FFF9F3]/80">
              {SALON_CONFIG.openingHours.map((slot) => (
                <li key={slot.days} className="flex flex-col">
                  <span className="text-[#FFF9F3] font-medium">{slot.days}</span>
                  <span className="text-[#FFF9F3]/70 tabular-nums">{slot.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#FFF9F3]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFF9F3]/60">
          <p>
            © {currentYear} {SALON_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/services" className="hover:text-[#FFF9F3] transition-colors">
              Treatment Menu
            </Link>
            <Link to="/contact" className="hover:text-[#FFF9F3] transition-colors">
              Salon Etiquette &amp; Booking
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
