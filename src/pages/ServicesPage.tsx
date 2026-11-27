import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';
import { ServiceCard } from '../components/ServiceCard';
import {
  SERVICE_CATEGORIES,
  SERVICES_LIST,
  SPECIAL_OFFERS,
  BRIDAL_PACKAGES,
  formatInr,
  type ServiceCategory,
} from '../data/servicesData';

export function ServicesPage() {
  usePageMeta(
    'Services & Bridal Packages | XYZ BEAUTY SALON',
    'Explore our luxury service catalog including haircuts, balayage coloring, hair spa, keratin treatment, facials, bridal & party makeup, manicure, nail art, and waxing.'
  );

  const [selectedCategory, setSelectedCategory] = useState<'All' | ServiceCategory>('All');

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'All') {
      return SERVICES_LIST;
    }
    return SERVICES_LIST.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      {/* 1. Editorial Page Header */}
      <section className="pt-16 pb-12 bg-[#FFF9F3] border-b border-[#80665B]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-3">
              Treatment Catalog · Prices in INR
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-medium text-[#2D221E] leading-[1.1] mb-4">
              Bespoke Beauty &amp; Grooming Services
            </h1>
            <p className="text-base text-[#5C473E] leading-relaxed">
              Every service includes an individualized diagnostic consultation, clean botanical formulations, and transparent upfront pricing.
            </p>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter treatments by category"
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 text-xs font-medium tracking-wide rounded-sm border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] ${
                selectedCategory === 'All'
                  ? 'bg-[#2D221E] text-[#FFF9F3] border-[#2D221E]'
                  : 'bg-white text-[#5C473E] border-[#80665B]/20 hover:border-[#C5A46D] hover:text-[#2D221E]'
              }`}
            >
              All Categories ({SERVICES_LIST.length})
            </button>

            {SERVICE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-medium tracking-wide rounded-sm border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D] ${
                    isActive
                      ? 'bg-[#2D221E] text-[#FFF9F3] border-[#2D221E]'
                      : 'bg-white text-[#5C473E] border-[#80665B]/20 hover:border-[#C5A46D] hover:text-[#2D221E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Service Catalog Grid */}
      <section className="py-16 lg:py-20 bg-[#FFF9F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#2D221E]">
              {selectedCategory === 'All' ? 'Complete Service Menu' : selectedCategory}
            </h2>
            <span className="text-xs text-[#80665B] tabular-nums">
              Showing {filteredServices.length} {filteredServices.length === 1 ? 'treatment' : 'treatments'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Special Offers Section */}
      <section className="py-16 lg:py-20 bg-[#F5DDE1]/40 border-y border-[#80665B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="max-w-xl mb-10">
              <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-2">
                Seasonal Curations
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D221E]">
                Special Salon Offers
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {SPECIAL_OFFERS.map((offer, idx) => (
              <Reveal key={offer.id} delay={idx * 0.06}>
                <article className="bg-white rounded-xl p-7 border border-[#C5A46D]/35 flex flex-col h-full">
                  <p className="text-xs text-[#80665B] tracking-wide mb-2">
                    {offer.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#2D221E] mb-3">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-[#5C473E] leading-relaxed mb-6 flex-1">
                    {offer.description}
                  </p>

                  <div className="pt-4 border-t border-[#80665B]/12 flex items-end justify-between gap-4">
                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-xl font-semibold text-[#2D221E] tabular-nums">
                          {formatInr(offer.offerPriceInr)}
                        </span>
                        <span className="text-sm text-[#80665B] line-through tabular-nums">
                          {formatInr(offer.regularPriceInr)}
                        </span>
                      </div>
                      <p className="text-xs text-[#80665B] mt-0.5">{offer.validity}</p>
                    </div>

                    <Link
                      to={`/contact?service=${encodeURIComponent(offer.serviceNameForBooking)}#booking`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium tracking-[0.06em] uppercase bg-[#C5A46D] text-white rounded-sm hover:bg-[#B29159] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Book Offer</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Bridal Packages Section */}
      <section id="bridal" className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-3">
                Atelier Bridal Residency
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D221E] mb-3">
                Bespoke Bridal Packages
              </h2>
              <p className="text-sm sm:text-base text-[#5C473E] leading-relaxed">
                Thoughtfully structured pre-bridal skin prep, couture hair &amp; makeup artistry, and private suite hospitality for serene wedding mornings.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {BRIDAL_PACKAGES.map((pkg, idx) => (
              <Reveal key={pkg.id} delay={idx * 0.07}>
                <article className="bg-[#FFF9F3] rounded-xl overflow-hidden border border-[#80665B]/15 flex flex-col h-full">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5DDE1]/30">
                    <SafeImage
                      src={pkg.image}
                      alt={pkg.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <p className="text-xs text-[#80665B] tracking-wide mb-1">
                      {pkg.subtitle} · {pkg.idealFor}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#2D221E] mb-4">
                      {pkg.name}
                    </h3>

                    <ul className="space-y-2.5 mb-7 flex-1">
                      {pkg.inclusions.map((inc, itemIdx) => (
                        <li
                          key={itemIdx}
                          className="flex items-start gap-2.5 text-sm text-[#5C473E]"
                        >
                          <Check
                            className="w-4 h-4 text-[#C5A46D] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-5 border-t border-[#80665B]/12 flex items-center justify-between gap-4">
                      <div>
                        <span className="text-xs text-[#80665B] block">Package Total</span>
                        <span className="text-xl font-semibold text-[#2D221E] tabular-nums">
                          {formatInr(pkg.priceInr)}
                        </span>
                      </div>

                      <Link
                        to={`/contact?service=${encodeURIComponent(pkg.name)}#booking`}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-medium tracking-[0.08em] uppercase bg-[#2D221E] text-[#FFF9F3] rounded-sm hover:bg-[#C5A46D] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Book Bridal Trial</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
