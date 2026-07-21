import MainLayout from '../../components/Layout/MainLayout';
import HeroSection from './components/HeroSection';
import DivineGallery from './components/DivineGallery';
import CraftsmanshipProcess from './components/CraftsmanshipProcess';
import DivineTestimonials from './components/DivineTestimonials';
import galleryItems from '../../data/galleryData';
import testimonials from '../../data/testimonials.json';
import SocialIcons from './components/SocialIcon';

const SectionSeparator = () => (
  <div className="flex items-center justify-center gap-4 bg-ink py-2" aria-hidden="true">
    <span className="hairline w-24 sm:w-40" />
    <span className="text-xs text-gold-300/70">&#10022;</span>
    <span className="hairline w-24 sm:w-40" />
  </div>
);

const HomePage = () => {
  return (
    <MainLayout>
      <div className="min-h-screen bg-ink text-ivory">
        <HeroSection />

        <div className="relative">
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-ink/20 to-ink" />
          <DivineGallery items={galleryItems} />
          <SectionSeparator />
          <CraftsmanshipProcess />
          <SectionSeparator />
          <DivineTestimonials testimonials={testimonials} />
        </div>
      </div>

      <SocialIcons />
    </MainLayout>
  );
};

export default HomePage;
