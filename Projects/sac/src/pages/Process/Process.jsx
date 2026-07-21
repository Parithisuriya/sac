import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaOm, FaGem, FaFire, FaHammer, FaPrayingHands, FaWeightHanging, FaPaintBrush, FaArrowRight, FaWhatsapp } from 'react-icons/fa';
import { GiGoldBar, GiStoneCrafting } from 'react-icons/gi';
import { MdOutlineWorkspacePremium } from 'react-icons/md';
import Header from '../../components/Layout/Header';
import Footer from '../../components/Layout/Footer';

const Process = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      icon: <FaPrayingHands className="text-2xl" />,
      title: 'Sacred Consultation & Agama Study',
      subtitle: 'Where devotion meets design',
      description: 'Every masterpiece begins with reverence. Our master sthapathis study the Agama Shastras and Silpa Sastras alongside the devotee or temple committee to determine the exact deity form, proportions (tala measurements), mudras, and ornaments prescribed for the specific kshetra.',
      detail: 'We consult temple acharyas, review architectural drawings, and select auspicious muhurtams before a single tool touches metal or wax.',
    },
    {
      icon: <GiGoldBar className="text-2xl" />,
      title: 'Panchaloha Alloy Preparation',
      subtitle: 'Five metals, one divine essence',
      description: 'Authentic Panchaloha — gold, silver, copper, zinc, and iron — is weighed in sacred proportions passed down through five generations. For brass and copper sheet works, we source virgin metal of temple-grade purity from trusted foundries in Swamimalai and Kanchipuram.',
      detail: 'Each alloy batch is melted during Brahma Muhurtam, accompanied by Vedic chanting to invoke divine presence into the molten metal.',
    },
    {
      icon: <FaHammer className="text-2xl" />,
      title: 'Lost-Wax Modelling (Maduchchishtam)',
      subtitle: 'Breathing life into beeswax',
      description: 'Using the ancient Maduchchishtam technique, our artisans sculpt the deity in pure beeswax — every curl of hair, fold of garment, and curve of the hasta mudra rendered with anatomical precision according to canonical iconography.',
      detail: 'For large temple vigrahas (3 to 12 feet), we create sectional wax models assembled with masterful accuracy before the moulding stage.',
    },
    {
      icon: <GiStoneCrafting className="text-2xl" />,
      title: 'Mould Creation & Investment Casting',
      subtitle: 'Preserving every sacred detail',
      description: 'The wax model is encased in a multi-layered clay and rice-husk mould (specially prepared with organic binders). During the firing process, the wax melts away — leaving a perfect negative cavity for the molten Panchaloha to flow into.',
      detail: 'Our foundry maintains separate furnaces for Panchaloha idols, brass sheet embossing, and copper repoussé work to prevent cross-contamination of alloys.',
    },
    {
      icon: <FaFire className="text-2xl" />,
      title: 'Auspicious Pouring (Abhisheka Patham)',
      subtitle: 'The moment of divine birth',
      description: 'Molten metal is poured at precisely calculated temperatures during nakshatra-aligned muhurtams. The sthapathi performs a brief homam before the pour, inviting the deity to enter the metal form — a ritual unchanged since the Chola dynasty.',
      detail: 'For copper sheet temple doors and brass kavasam panels, we employ both casting and traditional hand-hammered repoussé techniques.',
    },
    {
      icon: <FaWeightHanging className="text-2xl" />,
      title: 'De-shouldering & Chiselling (Todai)',
      subtitle: 'Revealing the divine countenance',
      description: 'Once cooled, the clay shell is broken away. Master craftsmen then chisel, file, and refine every surface — opening the eyes (netra unmeshana), defining musculature, and correcting any casting imperfections by hand.',
      detail: 'This stage alone can require 200–400 hours for a medium-sized idol, and several months for grand temple installations.',
    },
    {
      icon: <FaPaintBrush className="text-2xl" />,
      title: 'Finishing, Patina & Ornamentation',
      subtitle: 'Adorning the divine form',
      description: 'Hand-polishing with traditional stone tools brings forth the characteristic Panchaloha lustre. We apply natural patinas, gold leaf (gold plating), silver inlay, and semi-precious stone settings (kemp, ruby, emerald) as per the order specifications.',
      detail: 'Brass and copper sheet works receive intricate embossing, engraving, and antique finishing for temple doors, prabhavalis, and vahanams.',
    },
    {
      icon: <FaGem className="text-2xl" />,
      title: 'Consecration & Sacred Delivery',
      subtitle: 'From our atelier to your altar',
      description: 'Every completed vigraha undergoes a final quality inspection against Agama standards. We offer optional Vedic prana pratishta coordination with your temple priest, and deliver worldwide with custom crating designed for sacred idols.',
      detail: 'Our packaging includes silken cloth wrapping, sandalwood padding, and tamper-proof crating — because a deity deserves nothing less.',
    },
  ];

  return (
    <div className="min-h-screen bg-ink text-ivory overflow-x-clip">
      <Header />

      {/* ===== Hero ===== */}
      <section className="relative py-14 md:py-28 px-6 overflow-hidden">
        {/* Ambient glow + ornament */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,150,47,0.08),transparent_60%)]"
          aria-hidden="true"
        />
        <div className="absolute -top-10 -left-10 opacity-[0.05] pointer-events-none" aria-hidden="true">
          <FaOm className="text-[10rem] md:text-[22rem] text-gold-300 animate-float" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center animate-fade-up">
          <div className="inline-flex items-center gap-3 rounded-full border border-gold-300/20 bg-gold-300/5 px-4 md:px-6 py-2.5 mb-8 md:mb-10 backdrop-blur">
            <MdOutlineWorkspacePremium className="text-gold-300" aria-hidden="true" />
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.3em] text-gold-200/90">
              Since 1892 &middot; Fifth Generation Artisans
            </span>
          </div>

          <div className="flex items-center justify-center gap-3 md:gap-4 mb-6">
            <span className="hairline w-6 md:w-10" aria-hidden="true" />
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] md:tracking-[0.4em] text-gold-300">
              &#10022; The Sacred Process &#10022;
            </span>
            <span className="hairline w-6 md:w-10" aria-hidden="true" />
          </div>

          <h1 className="font-serif font-semibold text-3xl sm:text-4xl md:text-6xl leading-[1.08] text-ivory mb-8">
            The Sacred Art of
            <br />
            <span className="italic text-gold-gradient">Panchaloha</span> Craftsmanship
          </h1>

          <span className="hairline w-16 mx-auto mb-8" aria-hidden="true" />

          <p className="text-ivory/65 text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto">
            From the first Vedic consultation to the final consecration — witness the centuries-old
            lost-wax tradition that transforms sacred metal into living divinity for temples and homes
            across the world.
          </p>
        </div>
      </section>

      {/* ===== Timeline: Eight Sacred Stages ===== */}
      <section className="py-14 md:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-12 md:mb-24">
            <div className="flex items-center justify-center gap-3 md:gap-4 mb-5">
              <span className="hairline w-6 md:w-10" aria-hidden="true" />
              <span className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] md:tracking-[0.4em] text-gold-300">
                &#10022; Lineage of Swamimalai &#10022;
              </span>
              <span className="hairline w-6 md:w-10" aria-hidden="true" />
            </div>
            <h2 className="font-serif font-semibold text-3xl sm:text-4xl md:text-5xl leading-tight text-ivory mb-6">
              Eight Sacred Stages of <span className="italic text-gold-gradient">Creation</span>
            </h2>
            <span className="hairline w-16 mx-auto mb-6" aria-hidden="true" />
            <p className="text-ivory/65 font-light leading-relaxed max-w-2xl mx-auto">
              Each idol passes through the hands of master sthapathis across eight meticulously
              observed stages — a lineage of knowledge preserved from the great bronze workshops of
              Swamimalai.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative max-w-5xl mx-auto">
            {/* Vertical hairline spine */}
            <div
              className="absolute top-2 bottom-2 left-4 md:left-1/2 md:-translate-x-1/2 w-px bg-gradient-to-b from-transparent via-gold-300/30 to-transparent"
              aria-hidden="true"
            />

            <ol className="space-y-12 md:space-y-20">
              {steps.map((step, index) => {
                const isActive = activeStep === index;
                const isLeft = index % 2 === 0;
                const number = `${String(index + 1).padStart(2, '0')}.`;
                return (
                  <li key={index} className="relative md:grid md:grid-cols-2 md:gap-x-16">
                    {/* Gold node marker */}
                    <button
                      type="button"
                      onClick={() => setActiveStep(index)}
                      aria-label={`Stage ${index + 1} of ${steps.length}: ${step.title}`}
                      aria-pressed={isActive}
                      className={`absolute left-4 md:left-1/2 -translate-x-1/2 top-9 z-10 h-4 w-4 rounded-full border transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 before:content-[''] before:absolute before:-inset-3.5 md:before:inset-0 ${
                        isActive
                          ? 'bg-gold-300 border-gold-200 shadow-[0_0_18px_rgba(223,188,107,0.6)] scale-110'
                          : 'bg-ink border-gold-300/50 hover:border-gold-300 hover:bg-gold-300/20'
                      }`}
                    >
                      <span
                        className={`absolute inset-0 m-auto h-1.5 w-1.5 rounded-full transition-colors duration-500 ${
                          isActive ? 'bg-ink' : 'bg-gold-300/40'
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {/* Connector hairline from spine to card (desktop) */}
                    <span
                      className={`hidden md:block absolute top-11 w-8 h-px bg-gradient-to-r ${
                        isLeft
                          ? 'right-1/2 mr-2 from-transparent to-gold-300/40'
                          : 'left-1/2 ml-2 from-gold-300/40 to-transparent'
                      }`}
                      aria-hidden="true"
                    />

                    {/* Stage card */}
                    <div
                      className={`pl-10 sm:pl-12 md:pl-0 ${
                        isLeft ? 'md:col-start-1 md:pr-10' : 'md:col-start-2 md:pl-10'
                      }`}
                    >
                      <article
                        onClick={() => setActiveStep(index)}
                        className={`luxe-card cursor-pointer p-5 sm:p-7 md:p-9 rounded-3xl ${
                          isActive ? 'border-gold-300/30 shadow-[0_24px_60px_-20px_rgba(212,166,72,0.25)]' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4 mb-5 md:mb-6">
                          <span
                            className="font-serif italic text-4xl md:text-5xl leading-none text-gold-gradient select-none"
                            aria-hidden="true"
                          >
                            {number}
                          </span>
                          <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full border border-gold-300/25 bg-gold-300/5 text-gold-300">
                            {step.icon}
                          </span>
                        </div>

                        <p className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-gold-300/80 mb-3">
                          Stage {index + 1} of {steps.length}
                        </p>
                        <h3 className="font-serif font-semibold text-xl sm:text-2xl md:text-3xl text-ivory leading-tight mb-1">
                          {step.title}
                        </h3>
                        <p className="font-serif italic text-champagne/80 text-base md:text-lg mb-5">
                          {step.subtitle}
                        </p>

                        <span className="hairline w-16 mb-5" aria-hidden="true" />

                        <p className="text-ivory/65 font-light leading-relaxed mb-6">
                          {step.description}
                        </p>

                        <div className="relative rounded-xl bg-mahogany/60 border border-gold-300/10 p-4 pl-5 sm:p-5 sm:pl-6">
                          <span
                            className="absolute left-0 top-4 bottom-4 w-px bg-gradient-to-b from-transparent via-gold-300/60 to-transparent"
                            aria-hidden="true"
                          />
                          <p className="text-champagne/80 italic text-sm leading-relaxed">
                            <span className="text-gold-300 not-italic mr-2" aria-hidden="true">&#10022;</span>
                            {step.detail}
                          </p>
                        </div>
                      </article>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* ===== CTA Band ===== */}
      <section className="relative bg-cocoa py-14 md:py-28 px-6 overflow-hidden">
        <span className="hairline absolute top-0 left-0 w-full" aria-hidden="true" />
        <span className="hairline absolute bottom-0 left-0 w-full" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,150,47,0.07),transparent_65%)]"
          aria-hidden="true"
        />
        <div className="absolute -bottom-16 -right-10 opacity-[0.05] pointer-events-none" aria-hidden="true">
          <FaOm className="text-[10rem] md:text-[18rem] text-gold-300" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 md:gap-4 mb-6">
            <span className="hairline w-6 md:w-10" aria-hidden="true" />
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] md:tracking-[0.4em] text-gold-300">
              &#10022; Begin the Journey &#10022;
            </span>
            <span className="hairline w-6 md:w-10" aria-hidden="true" />
          </div>

          <h2 className="font-serif font-semibold text-3xl sm:text-4xl md:text-5xl leading-tight text-ivory mb-6 max-w-3xl mx-auto">
            Commission Your <span className="italic text-gold-gradient">Divine</span> Masterpiece
          </h2>

          <span className="hairline w-16 mx-auto mb-8" aria-hidden="true" />

          <p className="text-ivory/65 font-light leading-relaxed max-w-2xl mx-auto mb-10 md:mb-12">
            Share your vision with our fifth-generation sthapathis — from a single home altar murti
            to a complete temple installation, every commission begins with a sacred conversation.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-gold-200 via-gold-300 to-gold-500 text-ink px-8 py-4 text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-300 hover:brightness-110 hover:shadow-[0_18px_45px_-12px_rgba(212,166,72,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
            >
              Begin Your Commission
              <FaArrowRight className="text-sm" aria-hidden="true" />
            </Link>
            <a
              href="https://wa.me/919994753323"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full border border-gold-300/30 text-champagne px-8 py-4 text-xs uppercase tracking-[0.25em] font-semibold backdrop-blur transition-all duration-300 hover:bg-gold-300/10 hover:border-gold-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
            >
              <FaWhatsapp className="text-base text-gold-300" aria-hidden="true" />
              Speak with the Atelier
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Process;
