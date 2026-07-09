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
    <section className="relative px-6 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-300/80">
            Curated Collection
          </p>
          <h2 className="font-serif text-3xl text-white sm:text-4xl">
            A gallery of sacred forms, sculpted to last generations.
          </h2>
          <p className="mt-4 text-lg leading-8 text-amber-50/70">
            Discover statues that balance spiritual symbolism, artisanal detail, and an elevated presence for your home or sanctum.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => (
            <article
              key={index}
              className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#100703]/90 shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060301]/90 via-transparent to-transparent" />
                <div className="absolute left-4 top-4 rounded-full border border-amber-300/30 bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.25em] text-amber-200 backdrop-blur-md">
                  {item.category}
                </div>
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="font-serif text-xl text-amber-50">{item.title}</h3>
                  <button
                    onClick={() => openModal(index)}
                    className="rounded-full border border-amber-300/30 bg-amber-400/10 p-2 text-amber-200 transition hover:bg-amber-400/20"
                    aria-label={`Preview ${item.title}`}
                  >
                    <FaSearchPlus />
                  </button>
                </div>
                <p className="text-sm font-medium text-amber-300">{item.material}</p>
                <p className="mt-3 text-sm leading-7 text-amber-50/70">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#060301]/95 px-4 py-6">
            <button
              onClick={closeModal}
              className="absolute right-6 top-6 text-3xl text-amber-200 transition hover:text-white"
              aria-label="Close preview"
            >
              ×
            </button>

            <div className="relative w-full max-w-4xl">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-h-[80vh] w-full rounded-[1.5rem] border border-white/10 object-contain"
              />

              <button
                onClick={() => navigate('prev')}
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/50 p-3 text-amber-100 transition hover:bg-black/80"
              >
                <FaChevronLeft />
              </button>
              <button
                onClick={() => navigate('next')}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/50 p-3 text-amber-100 transition hover:bg-black/80"
              >
                <FaChevronRight />
              </button>

              <div className="mt-4 rounded-[1.25rem] border border-white/10 bg-[#100703]/90 p-6 text-center">
                <h3 className="font-serif text-2xl text-amber-50">{selectedImage.title}</h3>
                <p className="mt-2 text-amber-300">{selectedImage.material}</p>
                <p className="mt-3 text-sm leading-7 text-amber-50/75">{selectedImage.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DivineGallery;