import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaSearchPlus, FaChevronLeft, FaChevronRight, FaTimes, FaFilter } from 'react-icons/fa';
import { MdOutlineCollections } from 'react-icons/md';
import Header from '../framework/Header';
import Footer from '../framework/Footer';
import galleryItems from '../data/gallery.json';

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
    <div className="min-h-screen bg-gradient-to-b from-[#0f0500] via-[#1a0a03] to-black text-amber-50">
      <Header />

      {/* Hero */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#3e1d0d]/30 to-transparent" />
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <MdOutlineCollections className="text-5xl text-[rgb(253_230_138_/_0.7)] mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[rgb(253_230_138_/_0.9)] mb-4">
            Gallery of Divine Masterpieces
          </h1>
          <p className="text-xl text-white/75 max-w-2xl mx-auto font-light">
            Explore our portfolio of Panchaloha vigrahas, brass kavasams, copper repoussé panels,
            and temple installations — each piece a testament to five generations of sacred artistry.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 pb-8">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-[#0f0500]/80 p-4 rounded-2xl border border-amber-900/30">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'bg-[rgb(253_230_138_/_0.85)] text-[#0f0500]'
                      : 'bg-amber-900/30 text-amber-200 hover:bg-amber-800/40 border border-amber-800/30'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64">
              <FaFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500/60 text-sm" />
              <input
                type="text"
                placeholder="Search creations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#3e1d0d] border border-amber-800/40 rounded-full pl-9 pr-4 py-2 text-white placeholder-white/40 focus:outline-none focus:border-[rgb(253_230_138_/_0.4)] text-sm"
              />
            </div>
          </div>
          <p className="text-amber-500/70 text-sm mt-4 text-center">
            Showing {filteredItems.length} of {galleryItems.length} sacred creations
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-6 pb-20">
        <div className="container mx-auto max-w-7xl">
          {filteredItems.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-amber-300 text-xl font-serif mb-2">No creations found</p>
              <p className="text-white/60">Try adjusting your filters or search term</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item, index) => (
                <div
                  key={`${item.title}-${index}`}
                  className="group relative overflow-hidden rounded-2xl cursor-pointer border border-amber-900/30 hover:border-[rgb(253_230_138_/_0.4)] transition-all duration-500 hover:shadow-2xl hover:shadow-amber-900/20 hover:scale-[1.02]"
                  onClick={() => openLightbox(index)}
                >
                  <div className="aspect-[3/4] overflow-hidden bg-[#1a0a03]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0500]/95 via-[#0f0500]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <FaSearchPlus className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl text-[rgb(253_230_138_/_0.8)]" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#0f0500] to-transparent">
                    <span className="text-xs text-amber-500/80 uppercase tracking-widest">{item.category}</span>
                    <h3 className="text-lg font-serif text-[rgb(253_230_138_/_0.9)] leading-tight">{item.title}</h3>
                    <p className="text-amber-400/70 text-sm">{item.material}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-16">
        <div className="container mx-auto max-w-3xl text-center bg-gradient-to-r from-[#3e1d0d] to-[#1a0a03] rounded-2xl p-10 border border-[rgb(253_230_138_/_0.2)]">
          <h2 className="text-2xl font-serif text-[rgb(253_230_138_/_0.8)] mb-4">
            Envision Something Bespoke?
          </h2>
          <p className="text-white/75 mb-6">
            Every temple has its own tradition. Share your vision and our sthapathis will craft
            a one-of-a-kind vigraha tailored to your Agama lineage and architectural setting.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-[rgb(253_230_138_/_0.85)] hover:bg-[rgb(253_230_138)] text-[#0f0500] font-medium px-8 py-3 rounded-full transition-all hover:scale-105"
          >
            Request a Custom Commission
          </Link>
        </div>
      </section>

      {/* Lightbox */}
      {selectedIndex !== null && filteredItems[selectedIndex] && (
        <div className="fixed inset-0 bg-[#0f0500]/97 z-50 flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-[rgb(253_230_138_/_0.8)] text-4xl hover:text-white z-10 transition-colors"
            aria-label="Close"
          >
            <FaTimes />
          </button>

          <button
            onClick={() => navigateLightbox('prev')}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-[#3e1d0d]/80 text-[rgb(253_230_138_/_0.8)] p-3 rounded-full hover:bg-amber-800/60 transition-colors border border-amber-700/40"
            aria-label="Previous"
          >
            <FaChevronLeft size={24} />
          </button>

          <button
            onClick={() => navigateLightbox('next')}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-[#3e1d0d]/80 text-[rgb(253_230_138_/_0.8)] p-3 rounded-full hover:bg-amber-800/60 transition-colors border border-amber-700/40"
            aria-label="Next"
          >
            <FaChevronRight size={24} />
          </button>

          <div className="max-w-4xl w-full">
            <img
              src={filteredItems[selectedIndex].image}
              alt={filteredItems[selectedIndex].title}
              className="w-full max-h-[65vh] object-contain rounded-xl border border-amber-900/40"
            />
            <div className="mt-4 text-center bg-[#1a0a03] p-6 rounded-xl border border-amber-900/30">
              <h3 className="text-2xl font-serif text-[rgb(253_230_138_/_0.9)]">
                {filteredItems[selectedIndex].title}
              </h3>
              <p className="text-amber-400/80 mt-1">{filteredItems[selectedIndex].material}</p>
              <p className="text-white/75 mt-3 max-w-2xl mx-auto leading-relaxed">
                {filteredItems[selectedIndex].description}
              </p>
              <p className="text-amber-600/60 text-sm mt-4">
                {selectedIndex + 1} of {filteredItems.length}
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
