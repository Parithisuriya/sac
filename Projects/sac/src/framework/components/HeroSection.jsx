import { FaArrowDown } from 'react-icons/fa';

const HeroSection = ({ title, subtitle, imageUrl }) => {
  return (
    <section className="relative h-screen flex items-center justify-center bg-cover bg-center" 
            style={{ backgroundImage: `url('https://viha.online/cdn/shop/products/vishnusivalingam1_1080x.jpg?v=1610863996')` }}>
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-amber-200 mb-6 animate-fadeIn">
          {title}
        </h1>
        <p className="text-xl text-amber-100 mb-8 animate-fadeIn delay-100">
          {subtitle}
        </p>
        <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 animate-fadeIn delay-200">
          Explore Our Craft
        </button>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <FaArrowDown className="text-amber-300 text-2xl" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;