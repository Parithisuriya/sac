import { useEffect, useState } from 'react';
import { FaArrowRight, FaChevronDown, FaOm, FaPrayingHands } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import perumal from '../../../images/perumal.jpg';
import banner from '../../../images/banner.jpeg';
import slide1 from '../../../images/slide1.png';
import slide2 from '../../../images/slide2.png';
import slide3 from '../../../images/slide3.png';


const HeroSection = () => {
  const slides = [
    {
      image: slide1,
      titleLead: 'Divine ',
      titleAccent: 'Panchaloha',
      titleTail: ' Creations',
      subtitle:
        'Timeless sacred statues crafted with heritage techniques, ritual precision, and heirloom-grade finish.',
    },
    {
      image: slide2,
      titleLead: 'Sacred Artistry, ',
      titleAccent: 'Refined',
      titleTail: '',
      subtitle:
        'Every form is sculpted with devotion to bring calm, grandeur, and spiritual presence into your space.',
    },
    {
      image: slide3,
      titleLead: '',
      titleAccent: 'Blessed',
      titleTail: ' Creations for Modern Homes',
      subtitle:
        'Elevated temple aesthetics blended with contemporary elegance for collectors and believers alike.',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [slides.length]);

  const activeSlide = slides[activeIndex];

  return (
    <section className="relative isolate min-h-svh overflow-hidden bg-ink text-ivory md:min-h-screen">
      {/* Cinematic slide imagery with slow zoom + crossfade */}
      <div className="absolute inset-0" aria-hidden="true">
        {slides.map((slide, index) => (
          <img
            key={index}
            src={slide.image}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover brightness-110 contrast-110 saturate-110 transition-opacity duration-[1500ms] ease-in-out ${
              index === activeIndex ? 'opacity-100 animate-slow-zoom' : 'opacity-0'
            }`}
          />
        ))}
        {/* Deep vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/100 via-ink/60 to-ink/30" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(223,188,107,0.12),transparent_40%)]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-svh max-w-7xl flex-col justify-center px-6 py-20 md:min-h-screen md:py-10">
        <div className="max-w-3xl animate-fade-up">
          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-gold-300 md:mb-8 md:gap-4 md:text-[11px] md:tracking-[0.4em]">
            <span className="hairline w-6 md:w-10" aria-hidden="true" />
            <span className="flex items-center gap-3">
              <span aria-hidden="true">&#10022;</span>
              Heritage &bull; Ritual &bull; Craft
              <span aria-hidden="true">&#10022;</span>
            </span>
            <span className="hairline w-6 md:w-10" aria-hidden="true" />
          </div>

          {/* Headline */}
          <h1 className="mb-6 font-serif text-4xl font-medium leading-[1.05] text-ivory sm:text-5xl lg:text-6xl">
            {activeSlide.titleLead}
            <span className="italic text-gold-gradient">{activeSlide.titleAccent}</span>
            {activeSlide.titleTail}
          </h1>

          <span className="hairline mb-6 w-16" aria-hidden="true" />

          <p className="max-w-2xl text-base leading-relaxed text-ivory/65 sm:text-lg">
            {activeSlide.subtitle}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 md:mt-10">
            <Link
              to="/statues"
              className="group inline-flex w-full items-center justify-center gap-3 sm:w-auto rounded-full bg-gradient-to-r from-gold-200 via-gold-300 to-gold-500 px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-ink transition-all duration-300 hover:brightness-110 hover:shadow-[0_18px_45px_-12px_rgba(212,166,72,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
            >
              Discover Collections
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center sm:w-auto rounded-full border border-gold-300/30 px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-champagne backdrop-blur transition-all duration-300 hover:bg-gold-300/10 hover:border-gold-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
            >
              Book a Consultation
            </Link>
          </div>

          {/* Trust chips */}
          <div className="mt-10 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2 md:mt-12 md:flex md:flex-wrap md:gap-4">
            <div className="luxe-card relative px-5 py-4 backdrop-blur">
              <span className="absolute left-2 top-2 h-3 w-3 border-l border-t border-gold-300/40" aria-hidden="true" />
              <div className="mb-1 flex items-center gap-2 font-serif text-lg text-champagne">
                <FaPrayingHands className="text-gold-300" aria-hidden="true" /> Since 1892
              </div>
              <p className="text-ivory/65">Generational craftsmanship</p>
            </div>
            <div className="luxe-card relative px-5 py-4 backdrop-blur">
              <span className="absolute left-2 top-2 h-3 w-3 border-l border-t border-gold-300/40" aria-hidden="true" />
              <div className="mb-1 flex items-center gap-2 font-serif text-lg text-champagne">
                <FaOm className="text-gold-300" aria-hidden="true" /> Temple-grade finish
              </div>
              <p className="text-ivory/65">Authentic sacred detailing</p>
            </div>
          </div>

          {/* Slide indicators — thin gold bars */}
          <div className="mt-10 flex items-center gap-3 md:mt-12" role="tablist" aria-label="Hero slides">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Go to slide ${index + 1}`}
                className="group px-2.5 py-[22px] md:px-0 md:py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded"
              >
                <span
                  className={`block h-px transition-all duration-500 ${
                    index === activeIndex
                      ? 'w-12 bg-gold-300'
                      : 'w-6 bg-gold-300/30 group-hover:bg-gold-300/60'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll-down cue */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2 text-gold-300/70 animate-float" aria-hidden="true">
        <span className="text-[9px] uppercase tracking-[0.4em]">Scroll</span>
        <FaChevronDown className="text-xs" />
      </div>
    </section>
  );
};

export default HeroSection;
