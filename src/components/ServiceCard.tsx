import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ServiceItem } from '../data/servicesData';
import { formatInr } from '../data/servicesData';
import { SafeImage } from './SafeImage';

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const bookingUrl = `/contact?service=${encodeURIComponent(service.name)}#booking`;

  return (
    <article className="group bg-white rounded-xl overflow-hidden border border-[#80665B]/12 shadow-[0_8px_24px_-12px_rgba(45,34,30,0.08)] hover:shadow-[0_16px_36px_-12px_rgba(45,34,30,0.14)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
      {/* 4:3 Image Frame */}
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5DDE1]/30">
        <SafeImage
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        {/* Quiet unboxed metadata (Zero-Pill Rule) */}
        <div className="flex items-center gap-2 text-xs text-[#80665B] tracking-wide mb-2">
          <span>{service.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{service.duration}</span>
        </div>

        <h3 className="font-serif text-xl font-semibold text-[#2D221E] leading-snug mb-2">
          {service.name}
        </h3>

        <p className="text-sm text-[#5C473E] leading-relaxed mb-6 flex-1">
          {service.description}
        </p>

        {/* Bottom Price & Action Bar */}
        <div className="pt-4 border-t border-[#80665B]/12 flex items-center justify-between gap-4">
          <div>
            <span className="text-lg font-semibold text-[#2D221E] tabular-nums">
              {formatInr(service.priceInr)}
            </span>
            {service.priceNote && (
              <span className="text-xs text-[#80665B] ml-1.5">{service.priceNote}</span>
            )}
          </div>

          <Link
            to={bookingUrl}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium tracking-[0.06em] uppercase bg-[#FFF9F3] text-[#2D221E] border border-[#C5A46D] rounded-sm hover:bg-[#C5A46D] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
          >
            <span>Book Now</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
