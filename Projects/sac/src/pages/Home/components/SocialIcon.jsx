import React, { useState, useEffect } from 'react';
import { FaQuestion, FaPhone, FaEnvelope, FaInstagram, FaWhatsapp, FaFacebook, FaTimes } from 'react-icons/fa';

const contactLinks = [
  {
    href: 'tel:+919994753323',
    label: 'Call Us',
    icon: <FaPhone />,
    external: false,
  },
  {
    href: 'mailto:sriannaicrafts@gmail.com',
    label: 'Send Email',
    icon: <FaEnvelope />,
    external: false,
  },
  {
    href: 'https://www.instagram.com/sriannaicrafts',
    label: 'Instagram',
    icon: <FaInstagram />,
    external: true,
  },
  {
    href: 'https://wa.me/919994753323',
    label: 'WhatsApp',
    icon: <FaWhatsapp />,
    external: true,
  },
  {
    href: 'https://www.facebook.com/sriannaicrafts',
    label: 'Facebook',
    icon: <FaFacebook />,
    external: true,
  },
];

const SocialIcon = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 200) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastScrollY = window.scrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 flex flex-col items-end transition-all duration-500 ease-in-out ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-32 opacity-0'
      }`}
    >
      {isOpen && (
        <div className="mb-4 w-64 max-h-[70svh] overflow-y-auto md:max-h-none md:overflow-visible animate-fade-up rounded-3xl border border-gold-300/20 bg-cocoa/95 p-5 shadow-[0_24px_60px_-20px_rgba(212,166,72,0.25)] backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between pb-3 relative">
            <h3 className="font-serif text-lg font-medium text-champagne">
              <span className="mr-2 text-sm text-gold-300" aria-hidden="true">&#10022;</span>
              How can we help?
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              className="flex h-11 w-11 items-center justify-center md:h-auto md:w-auto text-ivory/50 transition-colors duration-300 hover:text-gold-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded p-1"
              aria-label="Close contact menu"
            >
              <FaTimes />
            </button>
            <span className="hairline absolute bottom-0 left-0 w-full" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-2">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="group flex items-center gap-3 rounded-2xl border border-transparent p-3 text-ivory/80 transition-all duration-300 hover:border-gold-300/30 hover:bg-gold-300/5 hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-300/25 bg-gold-300/10 text-gold-300 transition-all duration-300 group-hover:border-gold-300/50 group-hover:bg-gold-300/20">
                  {link.icon}
                </span>
                <span className="text-xs uppercase tracking-[0.2em]">{link.label}</span>
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close contact options' : 'Open contact options'}
        aria-expanded={isOpen}
        className="flex h-14 w-14 md:h-14 md:w-14 items-center justify-center rounded-full border border-gold-200/60 bg-gradient-to-br from-gold-200 via-gold-300 to-gold-500 text-xl md:text-2xl text-ink shadow-[0_18px_45px_-12px_rgba(212,166,72,0.45)] transition-all duration-300 hover:scale-110 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
      >
        {isOpen ? <FaTimes /> : <FaQuestion />}
      </button>
    </div>
  );
};

export default SocialIcon;
