import { useState } from 'react';
import { FaChevronLeft, FaChevronRight, FaSearchPlus } from 'react-icons/fa';

const DivineGallery = ({ items }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (index) => {
    setSelectedImage(items[index]);
    setCurrentIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const navigate = (direction) => {
    const nextIndex =
      direction === 'prev'
        ? (currentIndex - 1 + items.length) % items.length
        : (currentIndex + 1) % items.length;

    setCurrentIndex(nextIndex);
    setSelectedImage(items[nextIndex]);
  };

  return (
    <section className="relative bg-ink py-14 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <div className="mb-10 max-w-3xl md:mb-16">
          <div className="mb-5 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-gold-300 md:mb-6 md:gap-4 md:text-[11px] md:tracking-[0.4em]">
            <span className="hairline w-6 md:w-10" aria-hidden="true" />
            <span>&#10022; Curated Collection &#10022;</span>
            <span className="hairline w-6 md:w-10" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl font-medium leading-tight text-ivory sm:text-4xl md:text-5xl">
            A gallery of <span className="italic text-gold-gradient">sacred</span> forms, sculpted to last generations.
          </h2>
          <span className="hairline mt-6 w-16" aria-hidden="true" />
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ivory/65 md:mt-6 md:text-base">
            Discover statues that balance spiritual symbolism, artisanal detail, and an elevated presence for your home or sanctum.
          </p>
        </div>

        {/* Masonry grid */}
        <div className="columns-1 gap-7 sm:columns-2 xl:columns-3 [column-fill:_balance]">
          {items.map((item, index) => (
            <article
              key={index}
              className="luxe-card group mb-7 break-inside-avoid overflow-hidden rounded-3xl"
            >
              <div className="relative overflow-hidden rounded-t-3xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Dark vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
                {/* Gold inner frame — revealed on hover */}
                <div className="pointer-events-none absolute inset-3 rounded-2xl border border-gold-300/0 transition-all duration-500 group-hover:border-gold-300/40" aria-hidden="true" />
                {/* Category badge */}
                <div className="absolute left-5 top-5 rounded-full border border-gold-300/30 bg-ink/60 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-gold-200 backdrop-blur">
                  {item.category}
                </div>
                {/* Caption reveal */}
                <div className="absolute inset-x-0 bottom-0 p-5 transition-all duration-500 md:translate-y-2 md:p-6 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold-300">
                    &#10022; {item.material}
                  </p>
                </div>
              </div>

              <div className="p-5 md:p-6">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h3 className="font-serif text-xl font-medium text-ivory">{item.title}</h3>
                  <button
                    onClick={() => openModal(index)}
                    className="shrink-0 rounded-full border border-gold-300/30 p-3.5 md:p-2.5 text-gold-300 transition-all duration-300 hover:bg-gold-300/10 hover:border-gold-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                    aria-label={`Preview ${item.title}`}
                  >
                    <FaSearchPlus className="text-sm" />
                  </button>
                </div>
                <p className="text-xs uppercase tracking-[0.15em] text-gold-300/90">{item.material}</p>
                <p className="mt-3 text-sm leading-relaxed text-ivory/65">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 px-4 py-6 backdrop-blur-sm">
            <button
              onClick={closeModal}
              className="absolute right-3 top-3 z-10 p-3 md:right-6 md:top-6 md:p-0 text-3xl text-gold-200 transition-colors duration-300 hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded"
              aria-label="Close preview"
            >
              &times;
            </button>

            <div className="relative w-full max-w-4xl animate-fade-up max-h-[90svh] overflow-y-auto md:max-h-none md:overflow-visible">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-h-[65svh] md:max-h-[80vh] w-full rounded-3xl border border-gold-300/20 object-contain"
              />

              <button
                onClick={() => navigate('prev')}
                className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 rounded-full border border-gold-300/30 bg-ink/70 p-3.5 md:p-3 text-gold-200 backdrop-blur transition-all duration-300 hover:bg-gold-300/10 hover:border-gold-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                aria-label="Previous statue"
              >
                <FaChevronLeft />
              </button>

              <button
                onClick={() => navigate('next')}
                className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 rounded-full border border-gold-300/30 bg-ink/70 p-3.5 md:p-3 text-gold-200 backdrop-blur transition-all duration-300 hover:bg-gold-300/10 hover:border-gold-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                aria-label="Next statue"
              >
                <FaChevronRight />
              </button>

              <div className="mt-5 text-center">
                <h3 className="font-serif text-2xl font-medium text-ivory">{selectedImage.title}</h3>
                <span className="hairline mt-2 w-16" aria-hidden="true" />
                <p className="mt-2 text-xs uppercase tracking-[0.25em] text-gold-300">
                  {selectedImage.material}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DivineGallery;
