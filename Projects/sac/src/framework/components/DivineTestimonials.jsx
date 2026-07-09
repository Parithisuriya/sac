import { FaQuoteLeft, FaQuoteRight, FaStar } from 'react-icons/fa';

const DivineTestimonials = ({ testimonials }) => {
  return (
    <section className="px-6 py-24 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-300/80">
            Client Stories
          </p>
          <h2 className="font-serif text-3xl text-amber-50 sm:text-4xl">
            Families choose us for presence, craftsmanship, and peace.
          </h2>
          <p className="mt-4 text-lg leading-8 text-amber-50/70">
            The experience of welcoming a sacred piece into the home is as meaningful as the piece itself.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              key={index}
              className="rounded-[1.5rem] border border-white/10 bg-[#100703]/90 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
            >
              <div className="flex items-center gap-1 text-amber-300">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className={i < testimonial.rating ? 'text-amber-300' : 'text-white/20'} />
                ))}
              </div>

              <div className="mt-5 rounded-[1.25rem] border border-white/10 bg-black/20 p-4">
                <FaQuoteLeft className="mb-3 text-amber-200/60" />
                <p className="text-sm leading-7 text-amber-50/80">“{testimonial.text}”</p>
                <FaQuoteRight className="ml-auto mt-3 text-amber-200/60" />
              </div>

              <div className="mt-6 flex items-center gap-4">
                <img
                  src={testimonial.statueImage}
                  alt={testimonial.statueName}
                  className="h-14 w-14 rounded-full border border-amber-300/30 object-cover"
                />
                <div>
                  <h3 className="font-semibold text-amber-50">{testimonial.name}</h3>
                  <p className="text-sm text-amber-200/70">{testimonial.location}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DivineTestimonials;