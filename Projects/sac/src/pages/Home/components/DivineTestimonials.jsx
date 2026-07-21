import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const DivineTestimonials = ({ testimonials }) => {
  return (
    <section className="bg-ink py-14 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.3em] text-gold-300 md:mb-6 md:gap-4 md:text-[11px] md:tracking-[0.4em]">
            <span className="hairline w-6 md:w-10" aria-hidden="true" />
            <span>&#10022; Client Stories &#10022;</span>
            <span className="hairline w-6 md:w-10" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl font-medium leading-tight text-ivory sm:text-4xl md:text-5xl">
            Families choose us for <span className="italic text-gold-gradient">presence</span>, craftsmanship, and peace.
          </h2>
          <div className="mt-6 flex justify-center">
            <span className="hairline w-16" aria-hidden="true" />
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ivory/65 md:mt-6 md:text-base">
            The experience of welcoming a sacred piece into the home is as meaningful as the piece itself.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:mt-16 md:gap-7 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              key={index}
              className="luxe-card relative flex flex-col rounded-3xl p-6 md:p-8"
            >
              {/* Large gold quote mark */}
              <FaQuoteLeft
                className="absolute right-6 top-6 text-3xl md:right-8 md:top-8 md:text-4xl text-gold-300/15"
                aria-hidden="true"
              />

              {/* Star rating */}
              <div className="flex items-center gap-1.5" aria-label={`Rated ${testimonial.rating} out of 5 stars`}>
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`text-sm ${i < testimonial.rating ? 'text-gold-300' : 'text-ivory/15'}`}
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Serif pull-quote */}
              <blockquote className="mt-6 flex-1">
                <p className="font-serif text-lg md:text-xl italic leading-relaxed text-ivory/90">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
              </blockquote>

              <span className="hairline mt-6 w-12" aria-hidden="true" />

              <div className="mt-6 flex items-center gap-4">
                <img
                  src={testimonial.statueImage}
                  alt={testimonial.statueName}
                  className="h-14 w-14 rounded-full border border-gold-300/30 object-cover"
                />
                <div>
                  <h3 className="font-serif text-lg font-medium text-champagne">{testimonial.name}</h3>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-ivory/60">{testimonial.location}</p>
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
