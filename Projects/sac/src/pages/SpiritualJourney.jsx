import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaCheck, FaShippingFast, FaHandHoldingHeart, FaAward,
  FaOm, FaGem, FaPrayingHands
} from 'react-icons/fa';
import { GiGoldBar, GiTempleGate } from 'react-icons/gi';
import Header from '../framework/Header';
import Footer from '../framework/Footer';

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
    <div className="min-h-screen bg-gradient-to-b from-[#0f0500] via-[#1a0a03] to-black text-amber-50">
      <Header />

      {/* Hero */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#3e1d0d]/40 to-transparent" />
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <FaOm className="text-5xl text-[rgb(253_230_138_/_0.5)] mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[rgb(253_230_138_/_0.9)] mb-4">
            Begin Your Sacred Journey
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
            From the first whispered prayer to the moment your Panchaloha vigraha graces your altar —
            we walk beside you through every auspicious step of bringing divinity into your sacred space.
          </p>
        </div>
      </section>

      {/* Journey Steps */}
      <section className="px-6 pb-12">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {journeySteps.map((item) => (
              <div key={item.step} className="bg-[#0f0500]/80 p-6 rounded-2xl border border-amber-900/30 text-center">
                <p className="text-3xl font-serif font-bold text-[rgb(253_230_138_/_0.4)] mb-3">{item.step}</p>
                <h3 className="text-amber-200 font-medium mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-8 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Benefits */}
            <div className="bg-gradient-to-br from-[#1a0a03] to-[#0f0500] p-8 rounded-2xl border border-[rgb(253_230_138_/_0.2)]">
              <div className="flex items-center gap-3 mb-6">
                <GiTempleGate className="text-3xl text-[rgb(253_230_138_/_0.7)]" />
                <h3 className="text-2xl font-serif text-[rgb(253_230_138_/_0.8)]">What Awaits You</h3>
              </div>

              <div className="space-y-5">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-4">
                    <div className="text-[rgb(253_230_138_/_0.8)] mt-1 p-2 bg-amber-900/20 rounded-lg">
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-medium">{benefit.title}</h4>
                      <p className="text-white/60 text-sm leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-amber-900/30">
                <div className="flex items-center gap-3 text-amber-400/80 text-sm">
                  <GiGoldBar className="text-xl" />
                  <span>Panchaloha · Brass · Copper · Bronze — all sizes from 6" to 12 feet</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-gradient-to-br from-[#1a0a03] to-[#0f0500] p-8 rounded-2xl border border-[rgb(253_230_138_/_0.2)]">
              <div className="flex items-center gap-3 mb-6">
                <FaPrayingHands className="text-2xl text-[rgb(253_230_138_/_0.7)]" />
                <h3 className="text-2xl font-serif text-[rgb(253_230_138_/_0.8)]">Start Your Journey</h3>
              </div>

              {submitted ? (
                <div className="text-center py-12">
                  <FaCheck className="text-5xl text-[rgb(253_230_138_/_0.8)] mx-auto mb-4" />
                  <h4 className="text-white text-xl font-medium mb-2">Namaskaram — Thank You!</h4>
                  <p className="text-white/70">
                    Our sthapathi will contact you shortly to begin your sacred commission journey.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="email" className="block text-white/70 text-sm mb-2">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#3e1d0d] border border-[rgb(253_230_138_/_0.2)] rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[rgb(253_230_138_/_0.4)] transition-colors"
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="interest" className="block text-white/70 text-sm mb-2">I am seeking</label>
                    <select
                      id="interest"
                      className="w-full bg-[#3e1d0d] border border-[rgb(253_230_138_/_0.2)] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[rgb(253_230_138_/_0.4)] transition-colors"
                      defaultValue=""
                    >
                      <option value="">Select an option</option>
                      <option value="panchaloha">Panchaloha Idol (Custom)</option>
                      <option value="brass">Brass Kavasam & Alankaram</option>
                      <option value="copper">Copper Sheet Temple Work</option>
                      <option value="statues">Ready-Made Statue Collection</option>
                      <option value="consultation">Agama Design Consultation</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-white/70 text-sm mb-2">Your Sacred Vision</label>
                    <textarea
                      id="message"
                      rows={3}
                      className="w-full bg-[#3e1d0d] border border-[rgb(253_230_138_/_0.2)] rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:border-[rgb(253_230_138_/_0.4)] transition-colors resize-none"
                      placeholder="Share the deity, intended setting, and size you envision..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[rgb(253_230_138_/_0.85)] hover:bg-[rgb(253_230_138)] text-[#0f0500] font-medium py-4 rounded-xl transition-all duration-300 hover:scale-[1.02]"
                  >
                    Begin My Sacred Journey
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Testimonial */}
          <div className="text-center bg-[#0f0500]/60 p-10 rounded-2xl border border-[rgb(253_230_138_/_0.1)]">
            <div className="text-4xl text-[rgb(253_230_138_/_0.6)] mb-4">❝</div>
            <p className="text-white/80 italic text-lg max-w-2xl mx-auto leading-relaxed">
              "When our temple committee commissioned a four-foot Panchaloha Perumal from Sri Annai Crafts,
              the craftsmanship exceeded every Agama standard. The prana pratishta was performed with tears of joy —
              our devotees feel the divine presence every single day."
            </p>
            <div className="mt-6">
              <p className="text-[rgb(253_230_138_/_0.8)] font-medium">Sri R. Venkataraman</p>
              <p className="text-white/50 text-sm">Temple Committee Chairman — Kanchipuram</p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              to="/contact"
              className="text-amber-400/80 hover:text-amber-300 transition-colors text-sm underline underline-offset-4"
            >
              Prefer a detailed commission form? Visit our Contact page →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BeginSpiritualJourney;
