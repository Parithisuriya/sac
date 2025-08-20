import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';

const DivineTestimonials = ({ testimonials }) => {
  return (
    <section className="py-16 px-6 bg-gradient-to-b from-black to-[#0f0500]">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl font-serif font-bold text-amber-300 text-center mb-12">
          Divine Experiences
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-gradient-to-br from-amber-900/10 to-amber-800/10 p-8 rounded-xl border border-amber-800/30 hover:border-amber-500/50 transition-all duration-500"
            >
              <div className="relative">
                <FaQuoteLeft className="text-amber-500/30 text-3xl absolute -top-4 -left-2" />
                <p className="text-amber-200 italic mb-6 pl-6">
                  {testimonial.text}
                </p>
                <FaQuoteRight className="text-amber-500/30 text-3xl absolute -bottom-8 -right-2" />
              </div>
              <div className="flex items-center mt-8">
                <div className="w-12 h-12 rounded-full bg-amber-700/30 flex items-center justify-center mr-4">
                  <span className="text-amber-300 text-xl">{testimonial.initials}</span>
                </div>
                <div>
                  <h4 className="text-amber-300 font-medium">{testimonial.name}</h4>
                  <p className="text-amber-400/80 text-sm">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DivineTestimonials;