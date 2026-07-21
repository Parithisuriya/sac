import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCheck, FaShippingFast, FaHandHoldingHeart, FaAward, FaOm, FaGem, FaPrayingHands } from 'react-icons/fa';
import { GiGoldBar, GiTempleGate } from 'react-icons/gi';
import Header from '../../components/Layout/Header';
import Footer from '../../components/Layout/Footer';

const BeginSpiritualJourney = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const benefits = [
    {
      icon: <FaGem className="text-lg" />,
      title: 'Complimentary Agama Consultation',
      description: 'Our sthapathis guide you on deity selection, proportions, and placement according to your temple tradition.',
    },
    {
      icon: <FaShippingFast className="text-lg" />,
      title: 'Worldwide Sacred Delivery',
      description: 'Custom crated, insured shipping to temples and homes across 25+ countries with tamper-proof packaging.',
    },
    {
      icon: <FaHandHoldingHeart className="text-lg" />,
      title: 'Prana Pratishta Coordination',
      description: 'Optional Vedic consecration support with your temple acharya for the auspicious installation of your vigraha.',
    },
    {
      icon: <FaAward className="text-lg" />,
      title: 'Generational Craftsmanship Guarantee',
      description: 'Every Panchaloha idol carries our 130-year family legacy — backed by alloy certification and lifetime support.',
    },
  ];

  const journeySteps = [
    { step: '01', title: 'Share Your Vision', desc: 'Tell us the deity, size, material, and setting — home shrine or temple sanctum.' },
    { step: '02', title: 'Design & Agama Review', desc: 'Our sthapathi prepares canonical drawings aligned with your tradition.' },
    { step: '03', title: 'Sacred Crafting', desc: 'Your vigraha is cast, chiselled, and adorned over 8–16 weeks of masterful work.' },
    { step: '04', title: 'Consecration & Delivery', desc: 'Quality-inspected, optionally consecrated, and delivered to your doorstep.' },
  ];

  return (
    <div className="min-h-screen bg-ink text-ivory overflow-x-clip">
      <Header />

      {/* ===== Hero ===== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cocoa via-ink to-ink" aria-hidden="true" />
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 h-96 w-[42rem] max-w-full rounded-full bg-gold-500/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-28 text-center">
          <div className="animate-fade-up">
            <FaOm className="mx-auto mb-6 md:mb-8 text-4xl md:text-5xl text-gold-300/70 animate-float" aria-hidden="true" />
            <p className="flex items-center justify-center gap-3 md:gap-4 text-[10px] md:text-[11px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-gold-300 mb-6">
              <span className="hairline w-10 max-md:!hidden" aria-hidden="true" />
              <span aria-hidden="true">&#10022;</span>
              Bespoke Commissions
              <span aria-hidden="true">&#10022;</span>
              <span className="hairline w-10 max-md:!hidden" aria-hidden="true" />
            </p>
            <h1 className="font-serif font-medium text-4xl md:text-5xl lg:text-6xl leading-tight text-ivory mb-6">
              Begin Your <span className="italic text-gold-gradient">Sacred</span> Journey
            </h1>
            <span className="hairline w-16 mx-auto mb-8" aria-hidden="true" />
            <p className="text-ivory/65 leading-relaxed max-w-2xl mx-auto font-light text-base md:text-lg">
              From the first whispered prayer to the moment your Panchaloha vigraha graces your altar —
              we walk beside you through every auspicious step of bringing divinity into your sacred space.
            </p>
          </div>
        </div>
      </section>

      {/* ===== What to Expect — numbered flow ===== */}
      <section className="relative bg-cocoa py-14 md:py-28">
        <span className="hairline absolute top-0 left-0 w-full" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10 md:mb-16">
            <p className="flex items-center justify-center gap-3 md:gap-4 text-[10px] md:text-[11px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-gold-300 mb-5">
              <span className="hairline w-10 max-md:!hidden" aria-hidden="true" />
              &#10022; What to Expect &#10022;
              <span className="hairline w-10 max-md:!hidden" aria-hidden="true" />
            </p>
            <h2 className="font-serif font-medium text-3xl md:text-5xl leading-tight text-ivory mb-5">
              Four Steps to <span className="italic text-gold-gradient">Divinity</span>
            </h2>
            <span className="hairline w-16 mx-auto" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {journeySteps.map((item) => (
              <div key={item.step} className="luxe-card relative bg-mahogany/40 p-6 md:p-8 group">
                {/* thin corner accents */}
                <span
                  className="absolute top-3 left-3 h-4 w-4 border-t border-l border-gold-300/30 rounded-tl transition-colors duration-500 group-hover:border-gold-300/60"
                  aria-hidden="true"
                />
                <span
                  className="absolute bottom-3 right-3 h-4 w-4 border-b border-r border-gold-300/30 rounded-br transition-colors duration-500 group-hover:border-gold-300/60"
                  aria-hidden="true"
                />
                <p className="font-serif italic text-4xl text-gold-gradient mb-5">{item.step}.</p>
                <h3 className="font-serif text-xl font-semibold text-champagne mb-3 tracking-wide">
                  {item.title}
                </h3>
                <span className="hairline w-10 mb-4" aria-hidden="true" />
                <p className="text-ivory/65 text-sm leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Benefits + Form ===== */}
      <section className="relative py-14 md:py-28">
        <span className="hairline absolute top-0 left-0 w-full" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-stretch">
            {/* Benefits */}
            <div className="luxe-card rounded-3xl bg-mahogany/30 p-6 md:p-10">
              <div className="flex items-center gap-4 mb-4">
                <span className="flex items-center justify-center w-12 h-12 flex-shrink-0 rounded-full border border-gold-300/20 bg-gold-300/5">
                  <GiTempleGate className="text-2xl text-gold-300" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.4em] text-gold-300 mb-1">&#10022; The Atelier Promise</p>
                  <h3 className="font-serif text-2xl md:text-3xl font-medium text-ivory">
                    What <span className="italic text-gold-gradient">Awaits</span> You
                  </h3>
                </div>
              </div>
              <span className="hairline w-16 mb-8" aria-hidden="true" />

              <div className="space-y-6 md:space-y-7">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="group flex items-start gap-4 md:gap-5">
                    <span className="mt-1 flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-full border border-gold-300/20 bg-gold-300/5 text-gold-300 transition-all duration-500 group-hover:border-gold-300/50 group-hover:bg-gold-300/10">
                      {benefit.icon}
                    </span>
                    <div>
                      <h4 className="font-serif text-lg font-semibold text-champagne tracking-wide mb-1">
                        {benefit.title}
                      </h4>
                      <p className="text-ivory/65 text-sm leading-relaxed font-light">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 pt-6 relative">
                <span className="hairline absolute top-0 left-0 w-full" aria-hidden="true" />
                <div className="flex items-center gap-3 text-champagne/80 text-sm font-light">
                  <GiGoldBar className="text-xl text-gold-300 flex-shrink-0" aria-hidden="true" />
                  <span>Panchaloha &middot; Brass &middot; Copper &middot; Bronze &mdash; all sizes from 6&quot; to 12 feet</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="luxe-card rounded-3xl bg-mahogany/30 p-6 md:p-10 flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <span className="flex items-center justify-center w-12 h-12 flex-shrink-0 rounded-full border border-gold-300/20 bg-gold-300/5">
                  <FaPrayingHands className="text-xl text-gold-300" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.4em] text-gold-300 mb-1">&#10022; Private Concierge</p>
                  <h3 className="font-serif text-2xl md:text-3xl font-medium text-ivory">
                    Start Your <span className="italic text-gold-gradient">Journey</span>
                  </h3>
                </div>
              </div>
              <span className="hairline w-16 mb-8" aria-hidden="true" />

              {submitted ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center py-12 animate-fade-up">
                  <span className="flex items-center justify-center w-20 h-20 rounded-full border border-gold-300/30 bg-gold-300/10 mb-6">
                    <FaCheck className="text-3xl text-gold-300" aria-hidden="true" />
                  </span>
                  <h4 className="font-serif text-2xl font-semibold text-champagne mb-3">
                    Namaskaram &mdash; Thank You!
                  </h4>
                  <p className="text-ivory/65 font-light leading-relaxed max-w-sm">
                    Our sthapathi will contact you shortly to begin your sacred commission journey.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[11px] uppercase tracking-[0.25em] text-gold-300/80 mb-3"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-ink/60 border border-gold-300/15 rounded-xl px-5 py-4 text-base text-ivory placeholder-ivory/40 font-light transition-all duration-300 focus:outline-none focus:border-gold-300/40 focus-visible:ring-2 focus-visible:ring-gold-300/60"
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="interest"
                      className="block text-[11px] uppercase tracking-[0.25em] text-gold-300/80 mb-3"
                    >
                      I am seeking
                    </label>
                    <select
                      id="interest"
                      className="w-full bg-ink/60 border border-gold-300/15 rounded-xl px-5 py-4 text-base text-ivory font-light transition-all duration-300 focus:outline-none focus:border-gold-300/40 focus-visible:ring-2 focus-visible:ring-gold-300/60"
                    >
                      <option value="">Select...</option>
                      <option value="home-altar">Home Altar Vigraha</option>
                      <option value="temple-commission">Temple Commission</option>
                      <option value="consultation">Consultation Only</option>
                    </select>
                  </div>

                  <div className="pt-2 mt-auto">
                    <button
                      type="submit"
                      className="w-full rounded-full uppercase text-xs tracking-[0.25em] font-semibold bg-gradient-to-r from-gold-200 via-gold-300 to-gold-500 text-ink px-8 py-4 transition-all duration-300 hover:brightness-110 hover:shadow-[0_18px_44px_-14px_rgba(212,166,72,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                    >
                      Receive Guidance
                    </button>
                    <p className="text-xs text-ivory/60 text-center font-light tracking-wide mt-4">
                      We respect your privacy. No spam, ever.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Closing CTA band ===== */}
      <section className="relative bg-cocoa py-14 md:py-28 overflow-hidden">
        <span className="hairline absolute top-0 left-0 w-full" aria-hidden="true" />
        <div
          className="absolute -bottom-40 left-1/2 -translate-x-1/2 h-80 w-[36rem] max-w-full rounded-full bg-gold-500/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <p className="flex items-center justify-center gap-3 md:gap-4 text-[10px] md:text-[11px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-gold-300 mb-6">
            <span className="hairline w-10 max-md:!hidden" aria-hidden="true" />
            &#10022; The Next Step &#10022;
            <span className="hairline w-10 max-md:!hidden" aria-hidden="true" />
          </p>
          <h2 className="font-serif font-medium text-3xl md:text-5xl leading-tight text-ivory mb-5">
            Ready to Explore <span className="italic text-gold-gradient">Further</span>?
          </h2>
          <span className="hairline w-16 mx-auto mb-10" aria-hidden="true" />
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-6 justify-center items-center">
            <Link
              to="/contact"
              className="inline-block w-full sm:w-auto text-center rounded-full uppercase text-xs tracking-[0.25em] font-semibold bg-gradient-to-r from-gold-200 via-gold-300 to-gold-500 text-ink px-8 py-4 transition-all duration-300 hover:brightness-110 hover:shadow-[0_18px_44px_-14px_rgba(212,166,72,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
            >
              Start a Commission
            </Link>
            <Link
              to="/process"
              className="inline-block w-full sm:w-auto text-center rounded-full uppercase text-xs tracking-[0.25em] font-semibold border border-gold-300/30 text-champagne px-8 py-4 backdrop-blur transition-all duration-300 hover:bg-gold-300/10 hover:border-gold-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
            >
              Learn Our Process
            </Link>
          </div>
          <p className="text-[10px] uppercase tracking-[0.25em] md:tracking-[0.35em] text-gold-300/60 mt-10 md:mt-12">
            &#10022; Crafted with devotion since 1892 &#10022;
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BeginSpiritualJourney;
