import { useState } from 'react';
import {
  FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp,
  FaInstagram, FaClock, FaOm, FaCheck
} from 'react-icons/fa';
import { MdOutlineWorkspacePremium } from 'react-icons/md';
import Header from '../framework/Header';
import Footer from '../framework/Footer';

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
      icon: <FaPhoneAlt className="text-xl" />,
      title: 'Call Us Directly',
      primary: '+91 99947 53323',
      secondary: 'Mon – Sun, 8 AM – 8 PM IST',
      href: 'tel:+919994753323',
    },
    {
      icon: <FaEnvelope className="text-xl" />,
      title: 'Email Our Atelier',
      primary: 'sriannaicrafts@gmail.com',
      secondary: 'We respond within 24 hours',
      href: 'mailto:sriannaicrafts@gmail.com',
    },
    {
      icon: <FaMapMarkerAlt className="text-xl" />,
      title: 'Visit Our Workshop',
      primary: 'Kanchipuram, Tamil Nadu',
      secondary: '631502 — Temple City of a Thousand Shrines',
      href: null,
    },
    {
      icon: <FaClock className="text-xl" />,
      title: 'Commission Timeline',
      primary: '8 – 16 Weeks Standard',
      secondary: 'Large temple orders: 4 – 8 months',
      href: null,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0500] via-[#1a0a03] to-black text-amber-50">
      <Header />

      {/* Hero */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#3e1d0d]/30 to-transparent" />
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <FaOm className="text-4xl text-[rgb(253_230_138_/_0.6)] mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[rgb(253_230_138_/_0.9)] mb-4">
            Begin Your Sacred Commission
          </h1>
          <p className="text-xl text-white/75 max-w-2xl mx-auto font-light">
            Whether you envision a home-shrine Panchaloha idol or a grand temple moolavar —
            our sthapathis are ready to bring your devotion into enduring metal form.
          </p>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-gradient-to-br from-[#1a0a03] to-[#0f0500] p-8 rounded-2xl border border-[rgb(253_230_138_/_0.15)]">
                <div className="flex items-center gap-3 mb-6">
                  <MdOutlineWorkspacePremium className="text-3xl text-amber-400" />
                  <h2 className="text-2xl font-serif text-[rgb(253_230_138_/_0.8)]">Divine Connection</h2>
                </div>
                <p className="text-white/70 leading-relaxed mb-8">
                  Reach out for a complimentary design consultation. Share your deity preference,
                  intended size, and temple or home setting — and we will guide you through every
                  sacred step of the commission process.
                </p>

                <div className="space-y-5">
                  {contactInfo.map((info) => (
                    <div key={info.title} className="flex items-start gap-4 group">
                      <div className="p-3 bg-amber-900/30 rounded-xl text-[rgb(253_230_138_/_0.7)] group-hover:bg-amber-800/40 transition-colors flex-shrink-0">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-amber-500/70 text-xs uppercase tracking-widest">{info.title}</p>
                        {info.href ? (
                          <a href={info.href} className="text-white font-medium hover:text-amber-200 transition-colors">
                            {info.primary}
                          </a>
                        ) : (
                          <p className="text-white font-medium">{info.primary}</p>
                        )}
                        <p className="text-white/50 text-sm">{info.secondary}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4 mt-8 pt-6 border-t border-amber-900/30">
                  <a
                    href="https://wa.me/919994753323"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-green-800/40 hover:bg-green-700/50 text-green-300 px-5 py-3 rounded-xl transition-colors border border-green-700/30"
                  >
                    <FaWhatsapp className="text-xl" /> WhatsApp
                  </a>
                  <a
                    href="https://www.instagram.com/sriannaicrafts/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-pink-900/30 hover:bg-pink-800/40 text-pink-300 px-5 py-3 rounded-xl transition-colors border border-pink-800/30"
                  >
                    <FaInstagram className="text-xl" /> Instagram
                  </a>
                </div>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: '130+', sub: 'Years Heritage' },
                  { label: '500+', sub: 'Installations' },
                ].map((badge) => (
                  <div key={badge.label} className="bg-[#0f0500] p-5 rounded-xl border border-amber-900/30 text-center">
                    <p className="text-2xl font-serif font-bold text-[rgb(253_230_138_/_0.9)]">{badge.label}</p>
                    <p className="text-amber-500/70 text-xs mt-1">{badge.sub}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-gradient-to-br from-[#1a0a03] to-[#0f0500] p-8 md:p-10 rounded-2xl border border-[rgb(253_230_138_/_0.15)]">
                <h2 className="text-2xl font-serif text-[rgb(253_230_138_/_0.8)] mb-2">Commission Enquiry Form</h2>
                <p className="text-white/60 text-sm mb-8">
                  Fill in the details below and our master sthapathi will respond with a personalised consultation.
                </p>

                {submitted ? (
                  <div className="text-center py-16">
                    <div className="w-16 h-16 bg-amber-900/40 rounded-full flex items-center justify-center mx-auto mb-6">
                      <FaCheck className="text-3xl text-[rgb(253_230_138_/_0.8)]" />
                    </div>
                    <h3 className="text-2xl font-serif text-[rgb(253_230_138_/_0.8)] mb-3">Namaskaram — Message Received</h3>
                    <p className="text-white/70 max-w-md mx-auto">
                      Our team will review your sacred commission request and reach out within 24 hours
                      with next steps and a complimentary design consultation.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Your Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Full name"
                          className="w-full bg-[#3e1d0d] border border-amber-800/40 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[rgb(253_230_138_/_0.4)] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full bg-[#3e1d0d] border border-amber-800/40 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[rgb(253_230_138_/_0.4)] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/70 text-sm mb-2">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full bg-[#3e1d0d] border border-amber-800/40 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[rgb(253_230_138_/_0.4)] transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Service Required *</label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          required
                          className="w-full bg-[#3e1d0d] border border-amber-800/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[rgb(253_230_138_/_0.4)] transition-colors"
                        >
                          <option value="">Select a service</option>
                          {services.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Preferred Deity</label>
                        <input
                          type="text"
                          name="deity"
                          value={formData.deity}
                          onChange={handleChange}
                          placeholder="e.g. Ganesha, Perumal, Murugan"
                          className="w-full bg-[#3e1d0d] border border-amber-800/40 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[rgb(253_230_138_/_0.4)] transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/70 text-sm mb-2">Approximate Size</label>
                      <select
                        name="size"
                        value={formData.size}
                        onChange={handleChange}
                        className="w-full bg-[#3e1d0d] border border-amber-800/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[rgb(253_230_138_/_0.4)] transition-colors"
                      >
                        <option value="">Select size range</option>
                        <option value="6-12">6 – 12 inches (Home Altar)</option>
                        <option value="1-3ft">1 – 3 feet (Mandir / Small Temple)</option>
                        <option value="3-6ft">3 – 6 feet (Medium Temple)</option>
                        <option value="6-12ft">6 – 12+ feet (Grand Moolavar)</option>
                        <option value="custom">Custom / Not Sure</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-white/70 text-sm mb-2">Your Vision & Requirements</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Describe your vision — deity form, material preference (Panchaloha, brass, copper), intended setting, and any specific Agama tradition to follow..."
                        className="w-full bg-[#3e1d0d] border border-amber-800/40 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-[rgb(253_230_138_/_0.4)] transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[rgb(253_230_138_/_0.85)] hover:bg-[rgb(253_230_138)] text-[#0f0500] font-medium py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] text-lg"
                    >
                      Submit Sacred Commission Request
                    </button>

                    <p className="text-white/40 text-xs text-center">
                      By submitting, you agree to be contacted regarding your commission. We never share your details.
                    </p>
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
