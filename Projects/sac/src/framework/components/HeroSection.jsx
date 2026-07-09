import { useEffect, useState } from 'react';
import { FaArrowRight, FaOm, FaPrayingHands, FaStarOfDavid } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import perumal from '../../images/perumal.jpg';
import banner from '../../images/banner.jpeg';

const HeroSection = () => {
  const slides = [
    {
      image: 'https://viha.online/cdn/shop/products/vishnusivalingam1_1080x.jpg?v=1610863996',
      title: 'Divine Panchaloha Creations',
      subtitle:
        'Timeless sacred statues crafted with heritage techniques, ritual precision, and heirloom-grade finish.',
    },
    {
      image: perumal,
      title: 'Sacred Artistry, Refined',
      subtitle:
        'Every form is sculpted with devotion to bring calm, grandeur, and spiritual presence into your space.',
    },
    {
      image: banner,
      title: 'Blessed Creations for Modern Homes',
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
    <section className="relative isolate overflow-hidden bg-[#060301] text-amber-50">
      <div className="absolute inset-0">
        <img
          src={activeSlide.image}
          alt="Premium sacred sculpture display"
          className="h-full w-full object-cover transition-all duration-700"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(245,197,89,0.18),_transparent_32%),linear-gradient(115deg,_rgba(6,3,1,0.95)_0%,_rgba(15,8,3,0.82)_45%,_rgba(6,3,1,0.95)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(0,0,0,0.82)_0%,_rgba(0,0,0,0.2)_55%,_rgba(0,0,0,0.85)_100%)]" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-amber-400/30 bg-white/10 px-4 py-2 text-sm font-medium uppercase tracking-[0.3em] text-amber-100/90 backdrop-blur-md">
              <FaStarOfDavid className="text-amber-300" />
              Heritage • Ritual • Craft
            </div>

            <h1 className="mb-6 font-serif text-5xl leading-tight sm:text-6xl lg:text-7xl">
              {activeSlide.title}
            </h1>

            <p className="max-w-2xl text-lg leading-8 text-amber-50/80 sm:text-xl">
              {activeSlide.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/statues"
                className="group inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-semibold text-[#140800] transition hover:scale-[1.02] hover:bg-amber-300"
              >
                Discover Collections
                <FaArrowRight className="transition group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-amber-50 backdrop-blur-md transition hover:border-amber-300/50 hover:bg-white/15"
              >
                Book a Consultation
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-4 text-sm text-amber-50/75">
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-md">
                <div className="mb-1 flex items-center gap-2 font-semibold text-amber-200">
                  <FaPrayingHands /> Since 1892
                </div>
                <p>Generational craftsmanship</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 backdrop-blur-md">
                <div className="mb-1 flex items-center gap-2 font-semibold text-amber-200">
                  <FaOm /> Temple-grade finish
                </div>
                <p>Authentic sacred detailing</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-3 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <div className="relative overflow-hidden rounded-[1.5rem]">
              <img
                src={activeSlide.image}
                alt="Featured sacred sculpture"
                className="h-[400px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060301]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/10 bg-black/45 p-4 backdrop-blur-md">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-amber-200">
                  <FaStarOfDavid /> Signature Piece
                </div>
                <h2 className="mt-2 text-xl font-semibold text-amber-50">Temple-ready Panchaloha</h2>
                <p className="mt-1 text-sm text-amber-50/80">
                  Custom consecration, sacred geometry, and heirloom-level finishing in every detail.
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-2.5 rounded-full transition-all ${
                    index === activeIndex ? 'w-8 bg-amber-300' : 'w-2.5 bg-white/40 hover:bg-white/70'
                  }`}
                  aria-label={`Show slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;