import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { SafeImage } from '../components/SafeImage';
import { Reveal } from '../components/Reveal';
import {
  ABOUT_STORY,
  EXPERTS_TEAM,
  CORE_VALUES,
  INTERIOR_GALLERY,
} from '../data/aboutData';

export function AboutPage() {
  usePageMeta(
    'About Us | XYZ BEAUTY SALON',
    'Learn about XYZ Beauty Salon’s story, mission, values, and master beauty experts dedicated to hair artistry, bridal makeup, and holistic skincare.'
  );

  return (
    <div>
      {/* 1. Hero Banner */}
      <section className="relative min-h-[54vh] flex items-center overflow-hidden bg-[#2D221E]">
        <div className="absolute inset-0">
          <SafeImage
            src="/src/assets/images/about_salon_atelier_1795781993691.jpg"
            alt="Serene private spa suite at XYZ Beauty Salon"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#2D221E]/85 via-[#2D221E]/55 to-[#2D221E]/35"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 py-20">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.18em] uppercase text-[#F5DDE1] font-medium mb-3">
              {ABOUT_STORY.eyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#FFF9F3] leading-tight mb-4">
              {ABOUT_STORY.headline}
            </h1>
            <div className="w-16 h-[1.5px] bg-[#C5A46D]" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* 2. Brand Story & Introduction */}
      <section className="py-20 lg:py-24 bg-[#FFF9F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-3">
                  Our Heritage
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D221E] leading-snug mb-6">
                  {ABOUT_STORY.intro}
                </h2>
                <div className="space-y-4 text-base text-[#5C473E] leading-relaxed">
                  {ABOUT_STORY.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.1}>
                <div className="aspect-[16/10] rounded-xl overflow-hidden shadow-[0_14px_34px_-14px_rgba(45,34,30,0.16)]">
                  <SafeImage
                    src="/src/assets/images/hero_salon_luxury_1795781993525.jpg"
                    alt="Main styling floor inside XYZ Beauty Salon"
                    className="w-full h-full object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>

          {/* 3. Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-16">
            <Reveal>
              <div className="bg-white rounded-xl p-8 sm:p-10 border border-[#80665B]/12 h-full">
                <div className="w-10 h-[1.5px] bg-[#C5A46D] mb-5" aria-hidden="true" />
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#2D221E] mb-3">
                  {ABOUT_STORY.mission.title}
                </h3>
                <p className="text-sm sm:text-base text-[#5C473E] leading-relaxed">
                  {ABOUT_STORY.mission.body}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="bg-white rounded-xl p-8 sm:p-10 border border-[#80665B]/12 h-full">
                <div className="w-10 h-[1.5px] bg-[#C5A46D] mb-5" aria-hidden="true" />
                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#2D221E] mb-3">
                  {ABOUT_STORY.vision.title}
                </h3>
                <p className="text-sm sm:text-base text-[#5C473E] leading-relaxed">
                  {ABOUT_STORY.vision.body}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Philosophy & Commitment to Beauty */}
      <section className="py-16 lg:py-20 bg-[#F5DDE1]/45 border-y border-[#80665B]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <Reveal>
            <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-4">
              {ABOUT_STORY.philosophy.title}
            </p>
            <blockquote className="font-serif text-2xl sm:text-3xl lg:text-4xl italic font-normal text-[#2D221E] leading-snug mb-6">
              “{ABOUT_STORY.philosophy.quote}”
            </blockquote>
            <p className="text-sm sm:text-base text-[#5C473E] leading-relaxed max-w-2xl mx-auto">
              {ABOUT_STORY.philosophy.body}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 5. Meet Our Experts */}
      <section className="py-20 lg:py-24 bg-[#FFF9F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="max-w-xl mb-12">
              <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-3">
                Leadership &amp; Artistry
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D221E]">
                Meet Our Experts
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {EXPERTS_TEAM.map((expert, idx) => (
              <Reveal key={expert.id} delay={idx * 0.07}>
                <article className="bg-white rounded-xl overflow-hidden border border-[#80665B]/12 shadow-[0_8px_24px_-12px_rgba(45,34,30,0.08)] flex flex-col h-full">
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#F5DDE1]/30">
                    <SafeImage
                      src={expert.image}
                      alt={`${expert.name} — ${expert.role}`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs text-[#80665B] tracking-wide mb-1.5">
                      {expert.experience}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-[#2D221E]">
                      {expert.name}
                    </h3>
                    <p className="text-sm font-medium text-[#C5A46D] mb-3">{expert.role}</p>
                    <p className="text-sm text-[#5C473E] leading-relaxed mb-4 flex-1">
                      {expert.bio}
                    </p>
                    <div className="pt-3 border-t border-[#80665B]/10 text-xs text-[#2D221E]">
                      <span className="text-[#80665B]">Specialty:</span> {expert.specialty}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our 5 Values */}
      <section className="py-20 lg:py-24 bg-white border-y border-[#80665B]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="max-w-xl mb-12">
              <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-3">
                Guided Principles
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D221E]">
                Our Core Values
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.id} delay={idx * 0.05}>
                <div className="bg-[#FFF9F3] rounded-xl p-6 border border-[#80665B]/12 h-full flex flex-col">
                  <span className="font-serif text-2xl font-semibold text-[#C5A46D] mb-3 tabular-nums">
                    {val.number}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-[#2D221E] mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#5C473E] leading-relaxed">{val.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Salon Interior Photo Gallery */}
      <section className="py-20 lg:py-24 bg-[#FFF9F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="max-w-xl mb-12">
              <p className="text-xs tracking-[0.18em] uppercase text-[#80665B] font-medium mb-3">
                The Space
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#2D221E]">
                Salon Interior Gallery
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {INTERIOR_GALLERY.map((photo, idx) => (
              <Reveal key={photo.id} delay={idx * 0.06}>
                <figure className="bg-white rounded-xl overflow-hidden border border-[#80665B]/12">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#F5DDE1]/30">
                    <SafeImage
                      src={photo.image}
                      alt={photo.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="font-serif text-xl font-semibold text-[#2D221E]">
                      {photo.title}
                    </span>
                    <span className="text-xs text-[#80665B]">{photo.caption}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CTA Section */}
      <section className="py-20 bg-[#2D221E] text-[#FFF9F3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <Reveal>
            <div className="w-14 h-[1.5px] bg-[#C5A46D] mx-auto mb-6" aria-hidden="true" />
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#FFF9F3] mb-4">
              Experience the Beauty Difference
            </h2>
            <p className="text-base text-[#FFF9F3]/80 max-w-xl mx-auto mb-9 leading-relaxed">
              Step into our calm Khar West sanctuary for a personal hair, skin, or bridal consultation tailored exclusively to you.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact#booking"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-xs sm:text-sm font-medium tracking-[0.08em] uppercase bg-[#C5A46D] text-white rounded-sm hover:bg-[#B29159] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Book Your Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center px-7 py-3.5 text-xs sm:text-sm font-medium tracking-[0.08em] uppercase border border-[#FFF9F3]/40 text-[#FFF9F3] rounded-sm hover:bg-[#FFF9F3] hover:text-[#2D221E] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
