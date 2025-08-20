import { useState } from 'react';
import { FaSearchPlus, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const DivineGallery = ({ items }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openModal = (index) => {
    setSelectedImage(items[index]);
    setCurrentIndex(index);
  };

  const closeModal = () => setSelectedImage(null);

  const navigate = (direction) => {
    let newIndex;
    if (direction === 'prev') {
      newIndex = (currentIndex - 1 + items.length) % items.length;
    } else {
      newIndex = (currentIndex + 1) % items.length;
    }
    setSelectedImage(items[newIndex]);
    setCurrentIndex(newIndex);
  };

  return (
    <section className="py-16 px-6 bg-gradient-to-b from-black to-[#0f0500]">
      <div className="container mx-auto">
        <h2 className="text-3xl font-serif font-bold text-amber-300 text-center mb-12">
          Divine Creations Gallery
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div 
              key={index} 
              className="group relative overflow-hidden rounded-lg shadow-xl cursor-pointer hover:shadow-2xl transition-all duration-500"
              onClick={() => openModal(index)}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <h3 className="text-xl font-serif text-amber-200">{item.title}</h3>
                  <p className="text-amber-300">{item.material}</p>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <FaSearchPlus className="text-4xl text-amber-300 bg-black/50 rounded-full p-2" />
              </div>
            </div>
          ))}
        </div>

        {selectedImage && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <button 
              onClick={closeModal}
              className="absolute top-6 right-6 text-amber-300 text-3xl hover:text-amber-200"
            >
              &times;
            </button>
            
            <div className="relative max-w-4xl w-full">
              <img 
                src={selectedImage.image} 
                alt={selectedImage.title} 
                className="w-full max-h-[80vh] object-contain"
              />
              
              <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
                <button 
                  onClick={() => navigate('prev')}
                  className="bg-black/50 text-amber-300 p-2 rounded-full hover:bg-amber-300 hover:text-black"
                >
                  <FaChevronLeft size={24} />
                </button>
              </div>
              
              <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
                <button 
                  onClick={() => navigate('next')}
                  className="bg-black/50 text-amber-300 p-2 rounded-full hover:bg-amber-300 hover:text-black"
                >
                  <FaChevronRight size={24} />
                </button>
              </div>
              
              <div className="mt-4 text-center text-amber-200">
                <h3 className="text-2xl font-serif">{selectedImage.title}</h3>
                <p className="text-amber-300">{selectedImage.material}</p>
                <p className="mt-2">{selectedImage.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default DivineGallery;