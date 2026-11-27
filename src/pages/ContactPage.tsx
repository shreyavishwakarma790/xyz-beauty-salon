import { useState, useEffect, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Instagram,
  Facebook,
  Youtube,
  ExternalLink,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { Reveal } from '../components/Reveal';
import { SALON_CONFIG, buildWhatsAppUrl } from '../data/salonConfig';
import {
  SERVICES_LIST,
  SPECIAL_OFFERS,
  BRIDAL_PACKAGES,
} from '../data/servicesData';

const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '01:30 PM',
  '03:00 PM',
  '04:30 PM',
  '06:00 PM',
  '07:15 PM',
];

interface BookingFormState {
  customerName: string;
  phone: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
}

interface ContactFormState {
  name: string;
  phone: string;
  email: string;
  message: string;
}

export function ContactPage() {
  usePageMeta(
    'Contact & Book Appointment | XYZ BEAUTY SALON',
    'Book your appointment online or via WhatsApp at XYZ Beauty Salon. Find our Khar West Mumbai address, opening hours, phone number, and salon map.'
  );

  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service') ?? '';

  const allBookableServices = [
    ...SERVICES_LIST.map((s) => s.name),
    ...BRIDAL_PACKAGES.map((p) => p.name),
    ...SPECIAL_OFFERS.map((o) => o.serviceNameForBooking),
  ];

  const todayIso = new Date().toISOString().split('T')[0];

  // Appointment Booking Form State
  const [booking, setBooking] = useState<BookingFormState>({
    customerName: '',
    phone: '',
    service: initialServiceParam || allBookableServices[0],
    preferredDate: '',
    preferredTime: '',
  });
  const [bookingErrors, setBookingErrors] = useState<Partial<Record<keyof BookingFormState, string>>>({});
  const [bookingSubmitted, setBookingSubmitted] = useState<BookingFormState | null>(null);

  // Sync URL query param if user navigates to /contact?service=...
  useEffect(() => {
    if (initialServiceParam) {
      setBooking((prev) => ({
        ...prev,
        service: initialServiceParam,
      }));
    }
  }, [initialServiceParam]);

  // Contact Inquiry Form State
  const [contact, setContact] = useState<ContactFormState>({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [contactErrors, setContactErrors] = useState<Partial<Record<keyof ContactFormState, string>>>({});
  const [contactSuccess, setContactSuccess] = useState(false);

  const validatePhone = (value: string): boolean => {
    const digits = value.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15;
  };

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors: Partial<Record<keyof BookingFormState, string>> = {};

    if (!booking.customerName.trim() || booking.customerName.trim().length < 2) {
      errors.customerName = 'Please enter your full name.';
    }
    if (!validatePhone(booking.phone)) {
      errors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!booking.service.trim()) {
      errors.service = 'Please select a service.';
    }
    if (!booking.preferredDate) {
      errors.preferredDate = 'Please select a preferred appointment date.';
    }
    if (!booking.preferredTime) {
      errors.preferredTime = 'Please choose a preferred time slot.';
    }

    setBookingErrors(errors);

    if (Object.keys(errors).length === 0) {
      setBookingSubmitted({ ...booking });
      setBooking({
        customerName: '',
        phone: '',
        service: booking.service,
        preferredDate: '',
        preferredTime: '',
      });
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors: Partial<Record<keyof ContactFormState, string>> = {};

    if (!contact.name.trim() || contact.name.trim().length < 2) {
      errors.name = 'Please enter your name.';
    }
    if (!validatePhone(contact.phone)) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!contact.message.trim() || contact.message.trim().length < 8) {
      errors.message = 'Please enter a brief message (at least 8 characters).';
    }

    setContactErrors(errors);

    if (Object.keys(errors).length === 0) {
      setContactSuccess(true);
      setContact({
        name: '',
        phone: '',
        email: '',
        message: '',
      });
    }
  };

  return (
    <div>
      {/* 1. Page Header */}
      <section className="pt-16 pb-14 bg-[#FFF9F3] border-b border-[#80665B]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-3">
                Concierge &amp; Reservations
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-medium text-[#2D221E] leading-[1.1] mb-4">
                Contact &amp; Book Your Visit
              </h1>
              <p className="text-base text-[#5C473E] leading-relaxed">
                Schedule an appointment online, inquire about bridal dates, or connect instantaneously with our reception desk on WhatsApp.
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(booking.service)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-medium tracking-[0.08em] uppercase bg-[#2D221E] text-[#FFF9F3] rounded-sm hover:bg-[#C5A46D] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <MessageCircle className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
              <span>Book via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Contact Information Cards */}
      <section className="py-12 bg-[#F5DDE1]/30 border-b border-[#80665B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-xl p-6 border border-[#80665B]/12">
              <Phone className="w-5 h-5 text-[#C5A46D] mb-3" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-[#2D221E] mb-1">
                Phone &amp; Concierge
              </h2>
              <a
                href={SALON_CONFIG.phoneHref}
                className="text-sm text-[#5C473E] hover:text-[#2D221E] transition-colors tabular-nums"
              >
                {SALON_CONFIG.phoneDisplay}
              </a>
            </div>

            <div className="bg-white rounded-xl p-6 border border-[#80665B]/12">
              <Mail className="w-5 h-5 text-[#C5A46D] mb-3" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-[#2D221E] mb-1">
                Email Desk
              </h2>
              <a
                href={`mailto:${SALON_CONFIG.email}`}
                className="text-sm text-[#5C473E] hover:text-[#2D221E] transition-colors break-all"
              >
                {SALON_CONFIG.email}
              </a>
            </div>

            <div className="bg-white rounded-xl p-6 border border-[#80665B]/12">
              <MapPin className="w-5 h-5 text-[#C5A46D] mb-3" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-[#2D221E] mb-1">
                Salon Address
              </h2>
              <p className="text-sm text-[#5C473E] leading-relaxed">
                {SALON_CONFIG.addressLine1}, {SALON_CONFIG.addressLine2}, {SALON_CONFIG.cityStatePin}
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 border border-[#80665B]/12">
              <Clock className="w-5 h-5 text-[#C5A46D] mb-3" aria-hidden="true" />
              <h2 className="font-serif text-xl font-semibold text-[#2D221E] mb-1">
                Opening Hours
              </h2>
              <div className="space-y-1 text-xs text-[#5C473E]">
                {SALON_CONFIG.openingHours.map((slot) => (
                  <p key={slot.days} className="tabular-nums">
                    <span className="font-medium text-[#2D221E]">{slot.days}:</span> {slot.hours}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Appointment Booking Form & General Contact Form */}
      <section id="booking" className="py-16 lg:py-24 bg-[#FFF9F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Appointment Booking Form */}
            <div className="lg:col-span-7">
              <Reveal>
                <div className="bg-white rounded-xl p-7 sm:p-10 border border-[#80665B]/15 shadow-[0_10px_30px_-15px_rgba(45,34,30,0.08)]">
                  <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-2">
                    Instant Request
                  </p>
                  <h2 className="font-serif text-3xl font-medium text-[#2D221E] mb-2">
                    Book an Appointment
                  </h2>
                  <p className="text-sm text-[#5C473E] mb-7">
                    Select your preferred treatment, date, and time. Our concierge confirms every booking promptly.
                  </p>

                  {bookingSubmitted && (
                    <div
                      role="status"
                      className="mb-7 rounded-lg bg-[#FFF9F3] border border-[#C5A46D] p-5"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#2D221E] shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="space-y-2 flex-1">
                          <h3 className="font-serif text-xl font-semibold text-[#2D221E]">
                            Appointment Request Received
                          </h3>
                          <p className="text-sm text-[#5C473E]">
                            Thank you, <span className="font-medium text-[#2D221E]">{bookingSubmitted.customerName}</span>. We have registered your request for{' '}
                            <span className="font-medium text-[#2D221E]">{bookingSubmitted.service}</span> on{' '}
                            <span className="tabular-nums font-medium text-[#2D221E]">{bookingSubmitted.preferredDate}</span> at{' '}
                            <span className="tabular-nums font-medium text-[#2D221E]">{bookingSubmitted.preferredTime}</span>.
                          </p>
                          <div className="pt-2">
                            <a
                              href={buildWhatsAppUrl(
                                bookingSubmitted.service,
                                bookingSubmitted.customerName,
                                bookingSubmitted.preferredDate,
                                bookingSubmitted.preferredTime
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-[0.06em] uppercase bg-[#C5A46D] text-white rounded-sm hover:bg-[#B29159] transition-colors"
                            >
                              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Send Confirmation on WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleBookingSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="booking-name"
                          className="block text-xs font-medium tracking-wide uppercase text-[#5C473E] mb-2"
                        >
                          Customer Name *
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          value={booking.customerName}
                          onChange={(e) => {
                            setBooking({ ...booking, customerName: e.target.value });
                            if (bookingErrors.customerName) {
                              setBookingErrors({ ...bookingErrors, customerName: undefined });
                            }
                          }}
                          placeholder="e.g., Ananya Sharma"
                          className="w-full px-4 py-3 text-sm bg-[#FFF9F3] border border-[#80665B]/25 rounded-sm text-[#2D221E] placeholder:text-[#80665B]/60 focus:outline-none focus:border-[#C5A46D]"
                        />
                        {bookingErrors.customerName && (
                          <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{bookingErrors.customerName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-xs font-medium tracking-wide uppercase text-[#5C473E] mb-2"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          value={booking.phone}
                          onChange={(e) => {
                            setBooking({ ...booking, phone: e.target.value });
                            if (bookingErrors.phone) {
                              setBookingErrors({ ...bookingErrors, phone: undefined });
                            }
                          }}
                          placeholder="+91 98204 56789"
                          className="w-full px-4 py-3 text-sm bg-[#FFF9F3] border border-[#80665B]/25 rounded-sm text-[#2D221E] placeholder:text-[#80665B]/60 focus:outline-none focus:border-[#C5A46D] tabular-nums"
                        />
                        {bookingErrors.phone && (
                          <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{bookingErrors.phone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-xs font-medium tracking-wide uppercase text-[#5C473E] mb-2"
                      >
                        Select Service *
                      </label>
                      <select
                        id="booking-service"
                        value={booking.service}
                        onChange={(e) => {
                          setBooking({ ...booking, service: e.target.value });
                          if (bookingErrors.service) {
                            setBookingErrors({ ...bookingErrors, service: undefined });
                          }
                        }}
                        className="w-full px-4 py-3 text-sm bg-[#FFF9F3] border border-[#80665B]/25 rounded-sm text-[#2D221E] focus:outline-none focus:border-[#C5A46D]"
                      >
                        {!allBookableServices.includes(booking.service) && booking.service && (
                          <option value={booking.service}>{booking.service}</option>
                        )}
                        {allBookableServices.map((srv) => (
                          <option key={srv} value={srv}>
                            {srv}
                          </option>
                        ))}
                      </select>
                      {bookingErrors.service && (
                        <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{bookingErrors.service}</span>
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="booking-date"
                          className="block text-xs font-medium tracking-wide uppercase text-[#5C473E] mb-2"
                        >
                          Preferred Date *
                        </label>
                        <input
                          id="booking-date"
                          type="date"
                          min={todayIso}
                          value={booking.preferredDate}
                          onChange={(e) => {
                            setBooking({ ...booking, preferredDate: e.target.value });
                            if (bookingErrors.preferredDate) {
                              setBookingErrors({ ...bookingErrors, preferredDate: undefined });
                            }
                          }}
                          className="w-full px-4 py-3 text-sm bg-[#FFF9F3] border border-[#80665B]/25 rounded-sm text-[#2D221E] focus:outline-none focus:border-[#C5A46D] tabular-nums"
                        />
                        {bookingErrors.preferredDate && (
                          <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{bookingErrors.preferredDate}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="booking-time"
                          className="block text-xs font-medium tracking-wide uppercase text-[#5C473E] mb-2"
                        >
                          Preferred Time *
                        </label>
                        <select
                          id="booking-time"
                          value={booking.preferredTime}
                          onChange={(e) => {
                            setBooking({ ...booking, preferredTime: e.target.value });
                            if (bookingErrors.preferredTime) {
                              setBookingErrors({ ...bookingErrors, preferredTime: undefined });
                            }
                          }}
                          className="w-full px-4 py-3 text-sm bg-[#FFF9F3] border border-[#80665B]/25 rounded-sm text-[#2D221E] focus:outline-none focus:border-[#C5A46D] tabular-nums"
                        >
                          <option value="">Select a time slot</option>
                          {TIME_SLOTS.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                        {bookingErrors.preferredTime && (
                          <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{bookingErrors.preferredTime}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="submit"
                        className="px-7 py-3.5 text-xs sm:text-sm font-medium tracking-[0.08em] uppercase bg-[#C5A46D] text-white rounded-sm hover:bg-[#B29159] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D221E]"
                      >
                        Request Appointment
                      </button>

                      <a
                        href={buildWhatsAppUrl(
                          booking.service,
                          booking.customerName || undefined,
                          booking.preferredDate || undefined,
                          booking.preferredTime || undefined
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-medium tracking-[0.06em] uppercase border border-[#80665B]/30 text-[#2D221E] rounded-sm hover:border-[#2D221E] transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                        <span>WhatsApp Direct</span>
                      </a>
                    </div>
                  </form>
                </div>
              </Reveal>
            </div>

            {/* Right: General Contact Form */}
            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <div className="bg-white rounded-xl p-7 sm:p-9 border border-[#80665B]/15">
                  <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-2">
                    Inquiries
                  </p>
                  <h2 className="font-serif text-3xl font-medium text-[#2D221E] mb-2">
                    Send Us a Message
                  </h2>
                  <p className="text-sm text-[#5C473E] mb-6">
                    Questions about bridal trials, hair colour consultations, or gift vouchers? Write to our studio team.
                  </p>

                  {contactSuccess && (
                    <div
                      role="status"
                      className="mb-6 rounded-lg bg-[#FFF9F3] border border-[#C5A46D] p-4 flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#2D221E] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-[#2D221E]">Message Sent</p>
                        <p className="text-xs text-[#5C473E] mt-0.5">
                          Thank you for writing to {SALON_CONFIG.brandName}. We will reply within one business day.
                        </p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium tracking-wide uppercase text-[#5C473E] mb-1.5"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={contact.name}
                        onChange={(e) => {
                          setContact({ ...contact, name: e.target.value });
                          if (contactErrors.name) {
                            setContactErrors({ ...contactErrors, name: undefined });
                          }
                        }}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 text-sm bg-[#FFF9F3] border border-[#80665B]/25 rounded-sm text-[#2D221E] placeholder:text-[#80665B]/60 focus:outline-none focus:border-[#C5A46D]"
                      />
                      {contactErrors.name && (
                        <p className="mt-1 text-xs text-[#9E2A2B] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{contactErrors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium tracking-wide uppercase text-[#5C473E] mb-1.5"
                      >
                        Phone *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={contact.phone}
                        onChange={(e) => {
                          setContact({ ...contact, phone: e.target.value });
                          if (contactErrors.phone) {
                            setContactErrors({ ...contactErrors, phone: undefined });
                          }
                        }}
                        placeholder="+91 98204 56789"
                        className="w-full px-4 py-3 text-sm bg-[#FFF9F3] border border-[#80665B]/25 rounded-sm text-[#2D221E] placeholder:text-[#80665B]/60 focus:outline-none focus:border-[#C5A46D] tabular-nums"
                      />
                      {contactErrors.phone && (
                        <p className="mt-1 text-xs text-[#9E2A2B] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{contactErrors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium tracking-wide uppercase text-[#5C473E] mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={contact.email}
                        onChange={(e) => {
                          setContact({ ...contact, email: e.target.value });
                          if (contactErrors.email) {
                            setContactErrors({ ...contactErrors, email: undefined });
                          }
                        }}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 text-sm bg-[#FFF9F3] border border-[#80665B]/25 rounded-sm text-[#2D221E] placeholder:text-[#80665B]/60 focus:outline-none focus:border-[#C5A46D]"
                      />
                      {contactErrors.email && (
                        <p className="mt-1 text-xs text-[#9E2A2B] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{contactErrors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium tracking-wide uppercase text-[#5C473E] mb-1.5"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={contact.message}
                        onChange={(e) => {
                          setContact({ ...contact, message: e.target.value });
                          if (contactErrors.message) {
                            setContactErrors({ ...contactErrors, message: undefined });
                          }
                        }}
                        placeholder="Share how our specialists can assist you..."
                        className="w-full px-4 py-3 text-sm bg-[#FFF9F3] border border-[#80665B]/25 rounded-sm text-[#2D221E] placeholder:text-[#80665B]/60 focus:outline-none focus:border-[#C5A46D]"
                      />
                      {contactErrors.message && (
                        <p className="mt-1 text-xs text-[#9E2A2B] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{contactErrors.message}</span>
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full px-6 py-3.5 text-xs sm:text-sm font-medium tracking-[0.08em] uppercase bg-[#2D221E] text-[#FFF9F3] rounded-sm hover:bg-[#C5A46D] transition-colors cursor-pointer"
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Google Maps Embed & Social Media Links */}
      <section className="py-16 lg:py-20 bg-white border-t border-[#80665B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8">
              <div className="rounded-xl overflow-hidden border border-[#80665B]/15 bg-[#FFF9F3] h-[360px] sm:h-[420px]">
                <iframe
                  title={`${SALON_CONFIG.brandName} Location Map`}
                  src={SALON_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-between bg-[#FFF9F3] rounded-xl p-8 border border-[#80665B]/15">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-2">
                  Find Our Studio
                </p>
                <h2 className="font-serif text-3xl font-medium text-[#2D221E] mb-3">
                  Visit {SALON_CONFIG.brandName}
                </h2>
                <p className="text-sm text-[#5C473E] leading-relaxed mb-6">
                  {SALON_CONFIG.fullAddress}. Complimentary valet parking is available at the Aurelia Chambers entrance.
                </p>

                <a
                  href={SALON_CONFIG.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] uppercase text-[#2D221E] border-b border-[#C5A46D] pb-1 hover:text-[#80665B] transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-8 mt-8 border-t border-[#80665B]/15">
                <p className="text-xs tracking-[0.16em] uppercase text-[#80665B] font-medium mb-4">
                  Connect With Us
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={SALON_CONFIG.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white border border-[#80665B]/20 rounded-sm text-[#2D221E] hover:border-[#C5A46D] transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={SALON_CONFIG.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white border border-[#80665B]/20 rounded-sm text-[#2D221E] hover:border-[#C5A46D] transition-colors"
                  >
                    <Facebook className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={SALON_CONFIG.socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-white border border-[#80665B]/20 rounded-sm text-[#2D221E] hover:border-[#C5A46D] transition-colors"
                  >
                    <Youtube className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                    <span>YouTube</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
