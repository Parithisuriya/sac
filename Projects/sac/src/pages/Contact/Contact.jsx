import { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaInstagram, FaClock, FaOm, FaCheck } from 'react-icons/fa';
import { MdOutlineWorkspacePremium } from 'react-icons/md';
import Header from '../../components/Layout/Header';
import Footer from '../../components/Layout/Footer';

const inputClasses =
  'w-full bg-white/[0.04] border border-gold-300/15 rounded-xl px-4 py-3.5 text-base text-ivory placeholder-ivory/30 transition-all duration-300 focus:outline-none focus:border-gold-300/50 focus-visible:ring-2 focus-visible:ring-gold-300/60';

const labelClasses = 'block text-[11px] uppercase tracking-[0.25em] text-gold-300/80 mb-2.5';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    deity: '',
    size: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const services = [
    'Panchaloha Idol (Custom Size)',
    'Brass Kavasam & Alankaram',
    'Copper Sheet Temple Work',
    'Bronze Statue Commission',
    'Temple Door & Panel Design',
    'Restoration & Refinishing',
    'General Enquiry',
  ];

  const contactInfo = [
    {
      icon: <FaPhoneAlt className="text-lg" />,
      title: 'Call Us Directly',
      primary: '+91 99947 53323',
      secondary: 'Mon – Sun, 9 AM – 8 PM IST',
      href: 'tel:+919994753323',
    },
    {
      icon: <FaEnvelope className="text-lg" />,
      title: 'Email Our Atelier',
      primary: 'sriannaicrafts@gmail.com',
      secondary: 'We respond within 24 hours',
      href: 'mailto:sriannaicrafts@gmail.com',
    },
    {
      icon: <FaMapMarkerAlt className="text-lg" />,
      title: 'Visit Our Workshop',
      primary: 'Kanchipuram, Tamil Nadu',
      secondary: '631502 — Temple City of a Thousand Shrines',
      href: null,
    },
    {
      icon: <FaClock className="text-lg" />,
      title: 'Commission Timeline',
      primary: '8 – 16 Weeks Standard',
      secondary: 'Large temple orders: 4 – 8 months',
      href: null,
    },
  ];

  return (
    <div className="min-h-screen bg-ink text-ivory overflow-x-clip">
      <Header />

      {/* Hero */}
      <section className="relative py-14 sm:py-16 md:py-28 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cocoa via-ink/60 to-ink" aria-hidden="true" />
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[36rem] h-[36rem] rounded-full bg-gold-500/10 blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center animate-fade-up">
          <FaOm className="text-3xl md:text-4xl text-gold-300/70 mx-auto mb-6 md:mb-8 animate-float" aria-hidden="true" />
          <div className="flex items-center justify-center gap-3 md:gap-4 mb-6">
            <span className="hairline w-6 md:w-10" aria-hidden="true" />
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] md:tracking-[0.4em] text-gold-300 whitespace-nowrap">
              &#10022; Private Commissions &#10022;
            </span>
            <span className="hairline w-6 md:w-10" aria-hidden="true" />
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-ivory leading-tight mb-6">
            Begin Your <span className="italic text-gold-gradient">Sacred</span> Commission
          </h1>
          <span className="hairline w-16 mx-auto block mb-6" aria-hidden="true" />
          <p className="text-ivory/65 leading-relaxed max-w-2xl mx-auto font-light text-base md:text-lg">
            Whether you envision a home-shrine Panchaloha idol or a grand temple moolavar —
            our sthapathis are ready to bring your devotion into enduring metal form.
          </p>
        </div>
      </section>

      <section className="px-6 pb-14 sm:pb-16 md:pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">

            {/* Left — editorial invitation + contact cards */}
            <div className="lg:col-span-2 space-y-6 md:space-y-8 animate-fade-up">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <MdOutlineWorkspacePremium className="text-2xl text-gold-300" aria-hidden="true" />
                  <span className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] md:tracking-[0.4em] text-gold-300">Divine Connection</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium text-ivory leading-tight mb-4">
                  An Invitation to the <span className="italic text-gold-gradient">Atelier</span>
                </h2>
                <span className="hairline w-16 block mb-5" aria-hidden="true" />
                <p className="text-sm md:text-base text-ivory/65 leading-relaxed max-w-2xl font-light">
                  Reach out for a complimentary design consultation. Share your deity preference,
                  intended size, and temple or home setting — and we will guide you through every
                  sacred step of the commission process.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <div key={info.title} className="luxe-card group p-5 flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl border border-gold-300/20 bg-gold-300/5 flex items-center justify-center text-gold-300 transition-colors duration-500 group-hover:bg-gold-300/10 group-hover:border-gold-300/40">
                      {info.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-gold-300/70 mb-1">{info.title}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-ivory font-medium break-all hover:text-gold-200 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded"
                        >
                          {info.primary}
                        </a>
                      ) : (
                        <p className="text-ivory font-medium">{info.primary}</p>
                      )}
                      <p className="text-ivory/60 text-sm mt-0.5">{info.secondary}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div className="pt-2">
                <span className="hairline w-full block mb-6 opacity-60" aria-hidden="true" />
                <div className="flex flex-wrap gap-3 md:gap-4">
                  <a
                    href="https://wa.me/919994753323"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 sm:flex-none items-center justify-center gap-2.5 rounded-full border border-gold-300/30 text-champagne px-5 md:px-6 py-3.5 md:py-3 text-xs uppercase tracking-[0.2em] md:tracking-[0.25em] backdrop-blur hover:bg-gold-300/10 hover:border-gold-300/50 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                  >
                    <FaWhatsapp className="text-base text-gold-300" aria-hidden="true" /> WhatsApp
                  </a>
                  <a
                    href="https://www.instagram.com/sriannaicrafts/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 sm:flex-none items-center justify-center gap-2.5 rounded-full border border-gold-300/30 text-champagne px-5 md:px-6 py-3.5 md:py-3 text-xs uppercase tracking-[0.2em] md:tracking-[0.25em] backdrop-blur hover:bg-gold-300/10 hover:border-gold-300/50 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                  >
                    <FaInstagram className="text-base text-gold-300" aria-hidden="true" /> Instagram
                  </a>
                </div>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: '130+', sub: 'Years Heritage' },
                  { label: '500+', sub: 'Installations' },
                ].map((badge) => (
                  <div key={badge.label} className="luxe-card p-6 text-center">
                    <p className="font-serif text-3xl font-semibold text-gold-gradient">{badge.label}</p>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold-300/70 mt-2">{badge.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — form in dark glass card */}
            <div className="lg:col-span-3 animate-fade-up">
              <div className="relative rounded-3xl border border-gold-300/15 bg-gradient-to-b from-white/[0.04] to-transparent backdrop-blur p-5 sm:p-6 md:p-12 overflow-hidden">
                {/* Corner accents */}
                <span
                  className="absolute top-2.5 left-2.5 md:top-5 md:left-5 w-8 h-8 border-t border-l border-gold-300/30 rounded-tl-lg pointer-events-none"
                  aria-hidden="true"
                />
                <span
                  className="absolute bottom-2.5 right-2.5 md:bottom-5 md:right-5 w-8 h-8 border-b border-r border-gold-300/30 rounded-br-lg pointer-events-none"
                  aria-hidden="true"
                />

                <p className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] md:tracking-[0.4em] text-gold-300 mb-3">&#10022; Enquiry</p>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-medium text-ivory leading-tight mb-3">
                  Commission <span className="italic text-gold-gradient">Enquiry</span> Form
                </h2>
                <span className="hairline w-16 block mb-4" aria-hidden="true" />
                <p className="text-ivory/60 text-sm leading-relaxed mb-8 md:mb-10 max-w-2xl">
                  Fill in the details below and our master sthapathi will respond with a personalised consultation.
                </p>

                {submitted ? (
                  <div className="text-center py-10 md:py-16 animate-fade-up">
                    <div className="w-20 h-20 rounded-full border border-gold-300/40 bg-gold-300/10 flex items-center justify-center mx-auto mb-6 md:mb-8 shadow-[0_0_50px_-10px_rgba(212,166,72,0.4)]">
                      <FaCheck className="text-3xl text-gold-300" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-2xl md:text-3xl font-medium text-ivory mb-4">
                      Namaskaram — Message <span className="italic text-gold-gradient">Received</span>
                    </h3>
                    <span className="hairline w-16 mx-auto block mb-5" aria-hidden="true" />
                    <p className="text-ivory/65 leading-relaxed max-w-md mx-auto">
                      Our team will review your sacred commission request and reach out within 24 hours
                      with next steps and a complimentary design consultation.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                      <div>
                        <label className={labelClasses}>Your Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Full name"
                          className={inputClasses}
                        />
                      </div>
                      <div>
                        <label className={labelClasses}>Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          placeholder="+91 XXXXX XXXXX"
                          className={inputClasses}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClasses}>Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className={inputClasses}
                      />
                    </div>

                    <div>
                      <label className={labelClasses}>Service Interest *</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className={`${inputClasses} appearance-none bg-ink/60 cursor-pointer`}
                      >
                        <option value="" className="bg-ink text-ivory">Select a service…</option>
                        {services.map((s) => (
                          <option key={s} value={s} className="bg-ink text-ivory">{s}</option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                      <div>
                        <label className={labelClasses}>Deity or Item</label>
                        <input
                          type="text"
                          name="deity"
                          value={formData.deity}
                          onChange={handleChange}
                          placeholder="e.g., Lord Ganesha, Shiva Lingam"
                          className={inputClasses}
                        />
                      </div>
                      <div>
                        <label className={labelClasses}>Preferred Size</label>
                        <input
                          type="text"
                          name="size"
                          value={formData.size}
                          onChange={handleChange}
                          placeholder="e.g., 18 inches, 2 feet"
                          className={inputClasses}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClasses}>Message or Notes</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your vision…"
                        rows={4}
                        className={`${inputClasses} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full uppercase text-xs tracking-[0.25em] font-semibold bg-gradient-to-r from-gold-200 via-gold-300 to-gold-500 text-ink px-8 py-4 transition-all duration-300 hover:brightness-110 hover:shadow-[0_18px_45px_-12px_rgba(212,166,72,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                    >
                      Submit Enquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
