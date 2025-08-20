import MainLayout from '../framework/components/MainLayout';
import HeroSection from '../framework/components/HeroSection';
import DivineGallery from '../framework/components/DivineGallery';
import CraftsmanshipProcess from '../framework/components/CraftsmanshipProcess';
import DivineTestimonials from '../framework/components/DivineTestimonials';

const HomePage = () => {
  const galleryItems = [
    {
      image: '/images/statue1.jpg',
      title: 'Lord Nataraja',
      material: 'Panchaloha (5 sacred metals)',
      description: '36" tall, 18kg, consecrated in Chidambaram temple'
    },
    // Add more items...
  ];

  const testimonials = [
    {
      text: 'The divine energy from this Nataraja statue transformed our home temple. The craftsmanship is beyond words.',
      initials: 'RK',
      name: 'Rajesh Kumar',
      location: 'Chennai, India'
    },
    // Add more testimonials...
  ];

  return (
    <MainLayout>
      <HeroSection 
        title="Divine Panchaloha Creations" 
        subtitle="Handcrafted sacred statues with Vedic precision since 1892" 
        imageUrl="/images/hero-bg.jpg" 
      />
      
      <DivineGallery items={galleryItems} />
      
      <CraftsmanshipProcess />
      
      <DivineTestimonials testimonials={testimonials} />
    </MainLayout>
  );
};

export default HomePage;