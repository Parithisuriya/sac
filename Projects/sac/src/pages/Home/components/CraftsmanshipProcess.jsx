import { FaGem, FaFire, FaHammer, FaArrowRight } from 'react-icons/fa';
import { GiGoldBar } from 'react-icons/gi';
import { Link } from 'react-router-dom';

const CraftsmanshipProcess = () => {
  const steps = [
    {
      icon: <GiGoldBar />,
      stage: 'The Alloy',
      title: 'Material Selection',
      description: 'Finest Panchaloha metals are chosen with sacred proportion and ritual intent.',
      number: '01.',
    },
    {
      icon: <FaHammer />,
      stage: 'The Form',
      title: 'Wax Sculpting',
      description: 'The divine form is shaped in beeswax using inherited tools and steady hands.',
      number: '02.',
    },
    {
      icon: <FaFire />,
      stage: 'The Fire',
      title: 'Metal Casting',
      description: 'Molten metal is poured during auspicious moments to preserve sanctity and strength.',
      number: '03.',
    },
    {
      icon: <FaGem />,
      stage: 'The Radiance',
      title: 'Final Polishing',
      description: 'A meticulous polishing ritual reveals the brilliance of the completed icon.',
      number: '04.',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-cocoa py-14 md:py-28">
      {/* Atmosphere: candlelit glow + atelier watermark */}
      <div
        className="pointer-events-none absolute -top-28 left-1/2 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-gold-500/[0.07] blur-3xl"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -right-8 top-1/2 hidden -translate-y-1/2 select-none font-serif text-[17rem] italic leading-none text-gold-300/[0.04] md:block"
        aria-hidden="true"
      >
        &#2384;
      </span>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.3em] text-gold-300 md:mb-6 md:gap-4 md:text-[11px] md:tracking-[0.4em]">
            <span className="hairline w-6 md:w-10" aria-hidden="true" />
            <span>&#10022; Sacred Craftsmanship &#10022;</span>
            <span className="hairline w-6 md:w-10" aria-hidden="true" />
          </div>
          <h2 className="font-serif text-3xl font-medium leading-tight text-ivory sm:text-4xl md:text-5xl">
            A disciplined process shaped by <span className="italic text-gold-gradient">devotion</span> and detail.
          </h2>
          <div className="mt-6 flex justify-center">
            <span className="hairline w-16" aria-hidden="true" />
          </div>
          <p className="mt-4 font-serif text-base italic text-champagne/75 md:text-lg">
            Four rites, one divine intention.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ivory/65 md:mt-5 md:text-base">
            Our craftsmanship tradition is grounded in ritual, precision, and an uncompromising commitment to beauty.
          </p>
        </div>

        {/* The four rites, threaded on a gold spine */}
        <div className="relative mt-10 md:mt-16">
          {/* Connecting hairline across the row (desktop) */}
          {/* <div className="absolute inset-x-0 top-10 hidden lg:block" aria-hidden="true">
            <span className="hairline w-full" />
          </div> */}

          <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, index) => (
              <div
                key={index}
                className="group relative flex flex-col items-center text-center lg:items-start lg:text-left"
              >
                {/* Icon medallion seated on the spine */}
                {/* <div className="relative z-10 mb-5 md:mb-6">
                  <span
                    className="absolute -inset-1.5 animate-[spin_18s_linear_infinite] rounded-full border border-dashed border-gold-300/30 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold-300/25 bg-gradient-to-b from-mahogany to-cocoa text-2xl text-gold-300 shadow-[inset_0_1px_0_rgba(245,231,198,0.08)] transition-all duration-500 group-hover:border-gold-300/60 group-hover:text-gold-200 group-hover:shadow-[0_0_45px_-10px_rgba(212,166,72,0.5)] md:h-20 md:w-20 md:text-3xl">
                    {step.icon}
                  </div>
                </div> */}

                <div className="luxe-card relative w-full rounded-2xl p-6 md:p-7">
                  {/* Thin corner brackets */}
                  <span
                    className="pointer-events-none absolute left-3 top-3 h-5 w-5 rounded-tl border-l border-t border-gold-300/25 transition-colors duration-500 group-hover:border-gold-300/60"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 rounded-br border-b border-r border-gold-300/25 transition-colors duration-500 group-hover:border-gold-300/60"
                    aria-hidden="true"
                  />

                  {/* Ghost serif numeral */}
                  <span
                    className="pointer-events-none absolute right-4 top-2 select-none font-serif text-5xl italic leading-none text-gold-300/[0.12] md:text-6xl"
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>

                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold-300/80">
                    &#10022; {step.stage}
                  </p>
                  <h3 className="mt-3 font-serif text-xl font-medium text-ivory transition-colors duration-500 group-hover:text-champagne">
                    {step.title}
                  </h3>
                  <span className="hairline mt-3 w-12" aria-hidden="true" />
                  <p className="mt-3 text-sm leading-relaxed text-ivory/65">{step.description}</p>
                </div>

                {/* Vertical hairline connector on mobile */}
                {index < steps.length - 1 && (
                  <span
                    className="mt-8 h-8 w-px bg-gradient-to-b from-gold-300/40 to-transparent sm:hidden"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Editorial CTA into the full process */}
        <div className="mt-10 text-center md:mt-14">
          <Link
            to="/process"
            className="group/link inline-flex items-center gap-3 rounded-full border border-gold-300/20 px-6 py-3.5 text-[11px] uppercase tracking-[0.3em] text-champagne transition-all duration-300 hover:border-gold-300/45 hover:bg-gold-300/5 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
          >
            Witness the Full Sacred Process
            <FaArrowRight className="text-[10px] transition-transform duration-300 group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CraftsmanshipProcess;
