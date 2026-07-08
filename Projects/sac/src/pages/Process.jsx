import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaOm, FaGem, FaFire, FaHammer, FaPrayingHands,
  FaWeightHanging, FaPaintBrush, FaCheckCircle, FaArrowRight
} from 'react-icons/fa';
import { GiGoldBar, GiStoneCrafting, GiTempleGate } from 'react-icons/gi';
import { MdOutlineWorkspacePremium } from 'react-icons/md';
import Header from '../framework/Header';
import Footer from '../framework/Footer';

const Process = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      icon: <FaPrayingHands className="text-3xl" />,
      title: 'Sacred Consultation & Agama Study',
      subtitle: 'Where devotion meets design',
      description:
        'Every masterpiece begins with reverence. Our master sthapathis study the Agama Shastras and Silpa Sastras alongside the devotee or temple committee to determine the exact deity form, proportions (tala measurements), mudras, and ornaments prescribed for the specific kshetra.',
      detail: 'We consult temple acharyas, review architectural drawings, and select auspicious muhurtams before a single tool touches metal or wax.',
    },
    {
      icon: <GiGoldBar className="text-3xl" />,
      title: 'Panchaloha Alloy Preparation',
      subtitle: 'Five metals, one divine essence',
      description:
        'Authentic Panchaloha — gold, silver, copper, zinc, and iron — is weighed in sacred proportions passed down through five generations. For brass and copper sheet works, we source virgin metal of temple-grade purity from trusted foundries in Swamimalai and Kanchipuram.',
      detail: 'Each alloy batch is melted during Brahma Muhurtam, accompanied by Vedic chanting to invoke divine presence into the molten metal.',
    },
    {
      icon: <FaHammer className="text-3xl" />,
      title: 'Lost-Wax Modelling (Maduchchishtam)',
      subtitle: 'Breathing life into beeswax',
      description:
        'Using the ancient Maduchchishtam technique, our artisans sculpt the deity in pure beeswax — every curl of hair, fold of garment, and curve of the hasta mudra rendered with anatomical precision according to canonical iconography.',
      detail: 'For large temple vigrahas (3 to 12 feet), we create sectional wax models assembled with masterful accuracy before the moulding stage.',
    },
    {
      icon: <GiStoneCrafting className="text-3xl" />,
      title: 'Mould Creation & Investment Casting',
      subtitle: 'Preserving every sacred detail',
      description:
        'The wax model is encased in a multi-layered clay and rice-husk mould (specially prepared with organic binders). During the firing process, the wax melts away — leaving a perfect negative cavity for the molten Panchaloha to flow into.',
      detail: 'Our foundry maintains separate furnaces for Panchaloha idols, brass sheet embossing, and copper repoussé work to prevent cross-contamination of alloys.',
    },
    {
      icon: <FaFire className="text-3xl" />,
      title: 'Auspicious Pouring (Abhisheka Patham)',
      subtitle: 'The moment of divine birth',
      description:
        'Molten metal is poured at precisely calculated temperatures during nakshatra-aligned muhurtams. The sthapathi performs a brief homam before the pour, inviting the deity to enter the metal form — a ritual unchanged since the Chola dynasty.',
      detail: 'For copper sheet temple doors and brass kavasam panels, we employ both casting and traditional hand-hammered repoussé techniques.',
    },
    {
      icon: <FaWeightHanging className="text-3xl" />,
      title: 'De-shouldering & Chiselling (Todai)',
      subtitle: 'Revealing the divine countenance',
      description:
        'Once cooled, the clay shell is broken away. Master craftsmen then chisel, file, and refine every surface — opening the eyes (netra unmeshana), defining musculature, and correcting any casting imperfections by hand.',
      detail: 'This stage alone can require 200–400 hours for a medium-sized idol, and several months for grand temple installations.',
    },
    {
      icon: <FaPaintBrush className="text-3xl" />,
      title: 'Finishing, Patina & Ornamentation',
      subtitle: 'Adorning the divine form',
      description:
        'Hand-polishing with traditional stone tools brings forth the characteristic Panchaloha lustre. We apply natural patinas, gold leaf (gold plating), silver inlay, and semi-precious stone settings (kemp, ruby, emerald) as per the order specifications.',
      detail: 'Brass and copper sheet works receive intricate embossing, engraving, and antique finishing for temple doors, prabhavalis, and vahanams.',
    },
    {
      icon: <FaGem className="text-3xl" />,
      title: 'Consecration & Sacred Delivery',
      subtitle: 'From our atelier to your altar',
      description:
        'Every completed vigraha undergoes a final quality inspection against Agama standards. We offer optional Vedic prana pratishta coordination with your temple priest, and deliver worldwide with custom crating designed for sacred idols.',
      detail: 'Our packaging includes silken cloth wrapping, sandalwood padding, and tamper-proof crating — because a deity deserves nothing less.',
    },
  ];

  const materials = [
    {
      name: 'Panchaloha',
      icon: '🪔',
      description: 'The five-metal alloy revered in South Indian temple tradition. Ideal for moolavar and utsavar vigrahas of all sizes.',
    },
    {
      name: 'Brass (Arakku)',
      icon: '✨',
      description: 'Premium brass for kavasams, prabhavalis, deepams, and sheet-metal temple embellishments with gold-polish finish.',
    },
    {
      name: 'Copper (Sembu)',
      icon: '🔶',
      description: 'Sacred copper for temple kalasams, kodimaram finials, sheet roofing panels, and hand-hammered repoussé artwork.',
    },
    {
      name: 'Bronze (Vellodu)',
      icon: '🏛️',
      description: 'Classic bronze for Nataraja, Murugan, and Chola-style reproductions with museum-grade patina.',
    },
  ];

  const guarantees = [
    'Agama-compliant proportions on every idol',
    'Certificate of alloy composition provided',
    'Free design consultation for custom orders',
    'Worldwide insured shipping with custom crating',
    'Post-installation support and maintenance guidance',
    'Optional prana pratishta coordination',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0500] via-[#1a0a03] to-black text-amber-50">
      <Header />

      {/* Hero */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#3e1d0d]/40 to-transparent" />
        <div className="absolute top-10 left-10 opacity-10">
          <FaOm className="text-[200px] text-amber-400" />
        </div>
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-amber-900/30 border border-amber-700/40 rounded-full px-5 py-2 mb-8">
            <MdOutlineWorkspacePremium className="text-amber-400" />
            <span className="text-amber-300/90 text-sm tracking-widest uppercase">Since 1892 · Fifth Generation Artisans</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-[rgb(253_230_138_/_0.9)] mb-6 leading-tight">
            The Sacred Art of<br />Panchaloha Craftsmanship
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto font-light leading-relaxed">
            From the first Vedic consultation to the final consecration — witness the centuries-old
            lost-wax tradition that transforms sacred metal into living divinity for temples and homes across the world.
          </p>
        </div>
      </section>

      {/* Interactive Process Steps */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[rgb(253_230_138_/_0.8)] mb-4">
              Eight Sacred Stages of Creation
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              Each idol passes through the hands of master sthapathis across eight meticulously observed stages —
              a lineage of knowledge preserved from the great bronze workshops of Swamimalai.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Step Navigation */}
            <div className="lg:col-span-4 space-y-2">
              {steps.map((step, index) => (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 ${
                    activeStep === index
                      ? 'bg-[#3e1d0d] border-[rgb(253_230_138_/_0.5)] shadow-lg shadow-amber-900/20'
                      : 'bg-[#0f0500]/60 border-amber-900/30 hover:border-amber-700/50'
                  }`}
                >
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                    activeStep === index ? 'bg-amber-500 text-[#0f0500]' : 'bg-amber-900/40 text-amber-400'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <p className={`font-medium text-sm ${activeStep === index ? 'text-amber-200' : 'text-white/70'}`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-amber-500/70 mt-0.5">{step.subtitle}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Active Step Detail */}
            <div className="lg:col-span-8">
              <div className="bg-gradient-to-br from-[#1a0a03] to-[#0f0500] p-8 md:p-12 rounded-2xl border border-[rgb(253_230_138_/_0.2)] h-full">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-amber-900/30 rounded-full text-[rgb(253_230_138_/_0.8)]">
                    {steps[activeStep].icon}
                  </div>
                  <div>
                    <p className="text-amber-500/80 text-sm tracking-widest uppercase">Stage {activeStep + 1} of 8</p>
                    <h3 className="text-2xl md:text-3xl font-serif text-[rgb(253_230_138_/_0.9)]">
                      {steps[activeStep].title}
                    </h3>
                  </div>
                </div>
                <p className="text-white/85 text-lg leading-relaxed mb-6">
                  {steps[activeStep].description}
                </p>
                <div className="bg-[#3e1d0d]/50 border border-amber-800/30 rounded-xl p-5">
                  <p className="text-amber-200/80 italic leading-relaxed">
                    {steps[activeStep].detail}
                  </p>
                </div>
                <div className="flex gap-3 mt-8">
                  <button
                    onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                    disabled={activeStep === 0}
                    className="px-5 py-2 rounded-lg border border-amber-700/40 text-amber-300 disabled:opacity-30 hover:bg-amber-900/30 transition-colors"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                    disabled={activeStep === steps.length - 1}
                    className="px-5 py-2 rounded-lg bg-amber-700/60 text-amber-100 disabled:opacity-30 hover:bg-amber-600/60 transition-colors flex items-center gap-2"
                  >
                    Next Stage <FaArrowRight className="text-sm" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Materials */}
      <section className="py-16 px-6 bg-gradient-to-b from-transparent via-[#1a0a03]/50 to-transparent">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-[rgb(253_230_138_/_0.8)] mb-4">
              Sacred Metals We Master
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto">
              From grand temple moolavar vigrahas to intricate brass kavasams — we work exclusively
              with metals consecrated for divine purpose.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {materials.map((mat) => (
              <div
                key={mat.name}
                className="bg-[#0f0500] p-6 rounded-2xl border border-amber-900/30 hover:border-[rgb(253_230_138_/_0.3)] transition-all duration-500 hover:scale-105 group"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{mat.icon}</div>
                <h3 className="text-xl font-serif text-[rgb(253_230_138_/_0.8)] mb-3">{mat.name}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{mat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Size Range */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-gradient-to-r from-[#3e1d0d] to-[#1a0a03] rounded-2xl p-8 md:p-12 border border-[rgb(253_230_138_/_0.2)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div>
                <GiTempleGate className="text-5xl text-[rgb(253_230_138_/_0.7)] mb-6" />
                <h2 className="text-3xl font-serif font-bold text-[rgb(253_230_138_/_0.8)] mb-4">
                  Every Scale, Every Sanctum
                </h2>
                <p className="text-white/80 leading-relaxed mb-6">
                  Whether you seek a 6-inch utsava vigraha for your home shrine or a towering
                  12-foot Panchaloha moolavar for a newly consecrated temple — our sthapathis
                  scale their craft without compromising a single tala measurement.
                </p>
                <ul className="space-y-3">
                  {['6" – 12" — Home altar & personal devotion', '1 – 3 feet — Mandir & community temples', '3 – 6 feet — Medium temple installations', '6 – 12+ feet — Grand moolavar vigrahas'].map((size) => (
                    <li key={size} className="flex items-center gap-3 text-white/80">
                      <FaCheckCircle className="text-amber-400 flex-shrink-0" />
                      {size}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: '130+', sub: 'Years of Legacy' },
                  { label: '500+', sub: 'Temple Installations' },
                  { label: '40+', sub: 'Master Artisans' },
                  { label: '25+', sub: 'Countries Served' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-[#0f0500]/60 p-6 rounded-xl border border-amber-800/30 text-center">
                    <p className="text-3xl font-serif font-bold text-[rgb(253_230_138_/_0.9)]">{stat.label}</p>
                    <p className="text-amber-400/70 text-sm mt-1">{stat.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Guarantees */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-serif font-bold text-[rgb(253_230_138_/_0.8)] mb-8">
            Our Sacred Promise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            {guarantees.map((item) => (
              <div key={item} className="flex items-start gap-3 bg-[#0f0500]/60 p-4 rounded-xl border border-amber-900/20">
                <FaCheckCircle className="text-amber-400 mt-0.5 flex-shrink-0" />
                <span className="text-white/80">{item}</span>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[rgb(253_230_138_/_0.85)] hover:bg-[rgb(253_230_138)] text-[#0f0500] font-medium px-8 py-4 rounded-full transition-all duration-300 hover:scale-105"
            >
              Commission Your Sacred Idol <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Process;
