import MainLayout from '../framework/components/MainLayout';
import HeroSection from '../framework/components/HeroSection';
import DivineGallery from '../framework/components/DivineGallery';
import CraftsmanshipProcess from '../framework/components/CraftsmanshipProcess';
import DivineTestimonials from '../framework/components/DivineTestimonials';
import galleryItems from '../data/gallery.json';
import testimonials from '../data/testimonials.json';
import SocialIcons from '../framework/components/SocialIcon';

const HomePage = () => {
  return (
    <MainLayout>
      <div className="min-h-screen bg-[#060301] text-amber-50">
        <HeroSection />

        <div className="relative">
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-[#060301]/20 to-[#060301]" />
          <DivineGallery items={galleryItems} />
          <CraftsmanshipProcess />
          <DivineTestimonials testimonials={testimonials} />
        </div>
      </div>

      <SocialIcons />
    </MainLayout>
  );
};

export default HomePage;