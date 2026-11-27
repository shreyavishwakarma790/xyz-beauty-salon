import { Link } from 'react-router-dom';
import { ArrowRight, Star, Instagram, MessageCircle } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';
import { ServiceCard } from '../components/ServiceCard';
import { SERVICES_LIST } from '../data/servicesData';
import { WHY_CHOOSE_US, TESTIMONIALS, INSTAGRAM_GALLERY } from '../data/homeData';
import { SALON_CONFIG, buildWhatsAppUrl } from '../data/salonConfig';

export function HomePage() {
  usePageMeta(
    'XYZ BEAUTY SALON | Luxury Hair, Bridal Makeup & Skincare Studio',
    'Discover your beauty and embrace your elegance at XYZ BEAUTY SALON. Bespoke hairstyling, bridal makeup, holistic facials, keratin treatments, and luxury nail care.'
  );

  const featuredServices = SERVICES_LIST.filter((s) => s.featuredOnHome).slice(0, 4);

  return (
    <div>
      {/* 1. Full-Screen Luxury Hero Section */}
      <section className="relative min-h-[calc(100vh-72px)] flex items-center overflow-hidden bg-[#2D221E]">
        <div className="absolute inset-0">
          <SafeImage
            src="/src/assets/images/hero_salon_luxury_1795781993525.jpg"
            alt="XYZ Beauty Salon sunlit luxury interior with arched champagne mirrors and bouclé styling chairs"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#2D221E]/85 via-[#2D221E]/58 to-[#2D221E]/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
          <div className="max-w-2xl">
            <div className="w-14 h-[1.5px] bg-[#C5A46D] mb-6" aria-hidden="true" />
            <p className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#F5DDE1] font-medium mb-4">
              {SALON_CONFIG.brandName} · Khar West, Mumbai
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[60px] font-medium leading-[1.08] text-[#FFF9F3] mb-6">
              Discover Your Beauty, Embrace Your Elegance.
            </h1>
            <p className="text-base sm:text-lg text-[#FFF9F3]/85 leading-relaxed max-w-xl mb-9">
              Experience luxury beauty treatments and personalized care with our professional beauty experts.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-medium tracking-[0.08em] uppercase bg-[#C5A46D] text-white rounded-sm hover:bg-[#B29159] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF9F3]"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact#booking"
                className="inline-flex items-center justify-center px-7 py-3.5 text-xs sm:text-sm font-medium tracking-[0.08em] uppercase bg-[#FFF9F3]/12 text-[#FFF9F3] border border-[#FFF9F3]/45 backdrop-blur-sm rounded-sm hover:bg-[#FFF9F3] hover:text-[#2D221E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Services */}
      <section className="py-20 lg:py-24 bg-[#FFF9F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-xl">
                <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-3">
                  Curated Menu
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D221E] leading-tight">
                  Signature Treatments Crafted Around You
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#2D221E] border-b border-[#C5A46D] pb-1 hover:text-[#80665B] transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <span>View Full Service Menu</span>
                <ArrowRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {featuredServices.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.06}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us */}
      <section className="py-20 lg:py-24 bg-[#F5DDE1]/35 border-y border-[#80665B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <Reveal className="h-full">
                <div className="h-full min-h-[340px] rounded-xl overflow-hidden shadow-[0_14px_34px_-14px_rgba(45,34,30,0.16)]">
                  <SafeImage
                    src="/src/assets/images/about_salon_atelier_1795781993691.jpg"
                    alt="Private facial and spa suite at XYZ Beauty Salon"
                    className="w-full h-full object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <Reveal>
                <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-3">
                  The XYZ Standard
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D221E] mb-8">
                  Why Discerning Guests Choose Our Sanctuary
                </h2>
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {WHY_CHOOSE_US.map((item, idx) => (
                  <Reveal key={item.id} delay={idx * 0.05}>
                    <div className="bg-white/90 rounded-lg p-6 border border-[#80665B]/12 h-full">
                      <span className="font-serif text-xl font-semibold text-[#C5A46D] block mb-2 tabular-nums">
                        {item.number}.
                      </span>
                      <h3 className="font-serif text-xl font-semibold text-[#2D221E] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#5C473E] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Customer Testimonials */}
      <section className="py-20 lg:py-24 bg-[#FFF9F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="max-w-xl mb-12">
              <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-3">
                Client Reflections
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D221E]">
                Words From Guests Who Trust Us
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <blockquote className="bg-white rounded-xl p-7 border border-[#80665B]/12 shadow-[0_8px_24px_-14px_rgba(45,34,30,0.08)] flex flex-col h-full">
                  <div className="flex items-center gap-1 mb-4" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-4 h-4 fill-[#C5A46D] text-[#C5A46D]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-[#2D221E] leading-relaxed mb-6 flex-1">
                    “{item.quote}”
                  </p>
                  <footer className="pt-4 border-t border-[#80665B]/12">
                    <div className="font-serif text-lg font-semibold text-[#2D221E]">
                      {item.name}
                    </div>
                    <div className="text-xs text-[#80665B] mt-0.5">
                      {item.context} · {item.service}
                    </div>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Instagram Gallery */}
      <section className="py-20 lg:py-24 bg-white border-t border-[#80665B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-2">
                  Studio Journal
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D221E]">
                  Inside {SALON_CONFIG.socialLinks.instagramHandle}
                </h2>
              </div>
              <div className="flex items-center gap-4">
                <a
                  href={SALON_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium tracking-[0.08em] uppercase border border-[#C5A46D] text-[#2D221E] rounded-sm hover:bg-[#C5A46D] hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span>Follow on Instagram</span>
                </a>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {INSTAGRAM_GALLERY.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 0.04}>
                <a
                  href={SALON_CONFIG.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-square rounded-lg overflow-hidden bg-[#FFF9F3] block"
                >
                  <SafeImage
                    src={post.image}
                    alt={post.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-[#2D221E]/0 group-hover:bg-[#2D221E]/45 transition-colors duration-200 flex items-end p-3">
                    <span className="text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 line-clamp-2">
                      {post.caption}
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Subtle Direct Reservation Strip */}
          <Reveal>
            <div className="mt-14 rounded-xl bg-[#FFF9F3] border border-[#C5A46D]/30 p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#2D221E] mb-1">
                  Ready for your personal consultation?
                </h3>
                <p className="text-sm text-[#5C473E]">
                  Reserve online in under a minute or message our concierge directly on WhatsApp.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-medium tracking-[0.08em] uppercase border border-[#80665B]/35 text-[#2D221E] rounded-sm hover:border-[#2D221E] transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>WhatsApp Concierge</span>
                </a>
                <Link
                  to="/contact#booking"
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.08em] uppercase bg-[#C5A46D] text-white rounded-sm hover:bg-[#B29159] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Book Appointment</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
