import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaSearchPlus, FaChevronLeft, FaChevronRight, FaTimes, FaFilter } from 'react-icons/fa';
import Header from '../../components/Layout/Header';
import Footer from '../../components/Layout/Footer';
import galleryItems from '../../data/galleryData';

const categories = [
  { id: 'all', label: 'All Creations' },
  { id: 'panchaloha', label: 'Panchaloha Idols' },
  { id: 'brass', label: 'Brass Works' },
  { id: 'copper', label: 'Copper Sheet Designs' },
  { id: 'bronze', label: 'Bronze Statues' },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = galleryItems.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.material.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const openLightbox = (index) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);

  const navigateLightbox = (direction) => {
    if (selectedIndex === null) return;
    const newIndex =
      direction === 'prev'
        ? (selectedIndex - 1 + filteredItems.length) % filteredItems.length
        : (selectedIndex + 1) % filteredItems.length;
    setSelectedIndex(newIndex);
  };

  return (
    <div className="min-h-screen bg-ink text-ivory overflow-x-clip">
      <Header />

      {/* ── Editorial Hero ───────────────────────────────── */}
      <section className="relative overflow-hidden bg-cocoa">
        <div
          className="absolute inset-0 opacity-[0.35] bg-gradient-to-b from-mahogany via-cocoa to-ink"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[42rem] rounded-full bg-gold-500/10 blur-3xl" aria-hidden="true" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-14 md:py-28 text-center">
          <div className="animate-fade-up">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="hairline w-10" aria-hidden="true" />
              <span className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-gold-300">
                &#10022; The Exhibition &#10022;
              </span>
              <span className="hairline w-10" aria-hidden="true" />
            </div>

            <h1 className="font-serif font-medium text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-ivory">
              Gallery of <span className="italic text-gold-gradient">Divine</span> Masterpieces
            </h1>

            <span className="hairline w-16 mx-auto mt-8 block" aria-hidden="true" />

            <p className="max-w-2xl mx-auto mt-6 text-ivory/65 leading-relaxed font-light">
              Explore our portfolio of Panchaloha vigrahas, brass kavasams, copper repouss&eacute; panels,
              and temple installations &mdash; each piece a testament to five generations of sacred artistry.
            </p>
          </div>
        </div>

        <span className="hairline absolute bottom-0 left-0 w-full" aria-hidden="true" />
      </section>

      {/* ── Filters ──────────────────────────────────────── */}
      <section className="px-6 pt-12 md:pt-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between rounded-3xl border border-gold-300/10 bg-gradient-to-b from-white/[0.04] to-transparent px-5 py-5 md:px-8 md:py-6">
            <div className="flex flex-wrap justify-center gap-2.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-3.5 md:px-5 md:py-2.5 rounded-full text-[11px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 ${
                    activeCategory === cat.id
                      ? 'bg-gradient-to-r from-gold-200 via-gold-300 to-gold-500 text-ink shadow-[0_10px_30px_-12px_rgba(212,166,72,0.5)]'
                      : 'border border-gold-300/25 text-champagne/90 hover:bg-gold-300/10 hover:border-gold-300/40'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <FaFilter className="absolute text-xs -translate-y-1/2 left-4 top-1/2 text-gold-300/60" aria-hidden="true" />
              <input
                type="text"
                placeholder="Search creations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-mahogany/60 border border-gold-300/15 rounded-full pl-10 pr-4 py-2.5 text-base md:text-sm text-ivory placeholder-ivory/40 tracking-wide focus:outline-none focus:border-gold-300/50 focus-visible:ring-2 focus-visible:ring-gold-300/60 transition-colors duration-300"
              />
            </div>
          </div>

          <p className="mt-5 text-center text-[11px] uppercase tracking-[0.2em] md:tracking-[0.3em] text-gold-300/70">
            Showing {filteredItems.length} of {galleryItems.length} sacred creations
          </p>
        </div>
      </section>

      {/* ── Gallery Grid ─────────────────────────────────── */}
      <section className="px-6 py-14 md:py-20">
        <div className="max-w-7xl mx-auto">
          {filteredItems.length === 0 ? (
            <div className="py-16 md:py-24 text-center animate-fade-up">
              <p className="text-3xl text-gold-300/60 mb-4" aria-hidden="true">&#10022;</p>
              <p className="mb-3 font-serif text-2xl md:text-3xl text-ivory">
                No <span className="italic text-gold-gradient">creations</span> found
              </p>
              <p className="text-ivory/65">Try adjusting your filters or search term</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredItems.map((item, index) => (
                <button
                  key={`${item.title}-${index}`}
                  type="button"
                  onClick={() => openLightbox(index)}
                  aria-label={`View ${item.title}`}
                  className="group relative block w-full text-left overflow-hidden rounded-2xl border border-gold-300/10 bg-mahogany transition-all duration-500 hover:border-gold-300/30 hover:-translate-y-1 hover:shadow-[0_24px_60px_-20px_rgba(212,166,72,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                >
                  {/* Image */}
                  <div className="aspect-[3/4] overflow-hidden bg-cocoa">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Permanent vignette */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Hover zoom cue */}
                  <div
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    aria-hidden="true"
                  >
                    <span className="flex items-center justify-center w-14 h-14 rounded-full border border-gold-300/40 bg-ink/60 backdrop-blur text-gold-200">
                      <FaSearchPlus className="text-lg" />
                    </span>
                  </div>

                  {/* Caption plate */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-gold-300">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-medium text-ivory leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-champagne/70 tracking-wide">{item.material}</p>
                  </div>

                  {/* Corner accents */}
                  <span className="absolute top-3 left-3 w-5 h-5 border-t border-l border-gold-300/0 group-hover:border-gold-300/50 rounded-tl transition-colors duration-500" aria-hidden="true" />
                  <span className="absolute top-3 right-3 w-5 h-5 border-t border-r border-gold-300/0 group-hover:border-gold-300/50 rounded-tr transition-colors duration-500" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Bespoke CTA ──────────────────────────────────── */}
      <section className="px-6 pb-16 md:pb-28">
        <div className="relative max-w-3xl mx-auto text-center rounded-3xl border border-gold-300/15 bg-gradient-to-b from-mahogany to-cocoa p-6 sm:p-8 md:p-14 overflow-hidden">
          <div className="pointer-events-none absolute -top-16 left-1/2 -translate-x-1/2 h-40 w-96 rounded-full bg-gold-500/10 blur-3xl" aria-hidden="true" />

          <div className="relative">
            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="hairline w-10 hidden md:block" aria-hidden="true" />
              <span className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] md:tracking-[0.4em] text-gold-300">
                &#10022; Bespoke Commissions &#10022;
              </span>
              <span className="hairline w-10 hidden md:block" aria-hidden="true" />
            </div>

            <h2 className="font-serif font-medium text-3xl md:text-4xl text-ivory leading-tight">
              Envision Something <span className="italic text-gold-gradient">Bespoke</span>?
            </h2>

            <p className="max-w-2xl mx-auto mt-5 mb-8 text-ivory/65 leading-relaxed font-light">
              Every temple has its own tradition. Share your vision and our sthapathis will craft
              a one-of-a-kind vigraha tailored to your Agama lineage and architectural setting.
            </p>

            <Link
              to="/contact"
              className="inline-block w-full sm:w-auto rounded-full bg-gradient-to-r from-gold-200 via-gold-300 to-gold-500 px-8 py-4 text-xs uppercase tracking-[0.25em] font-semibold text-ink transition-all duration-300 hover:brightness-110 hover:shadow-[0_18px_45px_-12px_rgba(212,166,72,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
            >
              Request a Custom Commission
            </Link>
          </div>
        </div>
      </section>

      {/* ── Lightbox ─────────────────────────────────────── */}
      {selectedIndex !== null && filteredItems[selectedIndex] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 backdrop-blur p-4 animate-fade-up"
          role="dialog"
          aria-modal="true"
          aria-label={filteredItems[selectedIndex].title}
        >
          <button
            onClick={closeLightbox}
            aria-label="Close"
            className="absolute top-5 right-5 md:top-8 md:right-8 z-10 flex items-center justify-center w-12 h-12 rounded-full border border-gold-300/25 text-gold-200 hover:bg-gold-300/10 hover:border-gold-300/50 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
          >
            <FaTimes className="text-xl" />
          </button>

          <button
            onClick={() => navigateLightbox('prev')}
            aria-label="Previous"
            className="absolute left-4 bottom-4 top-auto translate-y-0 md:left-8 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-10 flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full border border-gold-300/25 bg-cocoa/70 text-gold-300 backdrop-blur hover:bg-gold-300/10 hover:border-gold-300/50 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
          >
            <FaChevronLeft size={20} />
          </button>

          <button
            onClick={() => navigateLightbox('next')}
            aria-label="Next"
            className="absolute right-4 bottom-4 top-auto translate-y-0 md:right-8 md:top-1/2 md:bottom-auto md:-translate-y-1/2 z-10 flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full border border-gold-300/25 bg-cocoa/70 text-gold-300 backdrop-blur hover:bg-gold-300/10 hover:border-gold-300/50 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
          >
            <FaChevronRight size={20} />
          </button>

          <div className="w-full max-w-4xl max-h-[85svh] overflow-y-auto pb-16 md:max-h-none md:overflow-visible md:pb-0">
            <img
              src={filteredItems[selectedIndex].image}
              alt={filteredItems[selectedIndex].title}
              className="w-full max-h-[52svh] md:max-h-[62vh] object-contain rounded-2xl border border-gold-300/15"
            />

            {/* Serif caption plate */}
            <div className="relative mt-5 rounded-2xl border border-gold-300/15 bg-gradient-to-b from-mahogany to-cocoa p-6 md:p-8 text-center">
              <span className="hairline absolute top-0 left-1/2 -translate-x-1/2 w-40" aria-hidden="true" />

              <span className="text-[10px] uppercase tracking-[0.35em] text-gold-300">
                {filteredItems[selectedIndex].category}
              </span>
              <h3 className="mt-2 font-serif text-2xl md:text-3xl font-medium text-ivory leading-tight">
                {filteredItems[selectedIndex].title}
              </h3>
              <p className="mt-1 text-sm text-champagne/80 tracking-wide">
                {filteredItems[selectedIndex].material}
              </p>
              <p className="max-w-2xl mx-auto mt-4 text-sm leading-relaxed text-ivory/65 font-light">
                {filteredItems[selectedIndex].description}
              </p>
              <p className="mt-5 font-serif italic text-gold-300/80">
                {selectedIndex + 1} <span className="text-gold-300/50">of</span> {filteredItems.length}
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;
