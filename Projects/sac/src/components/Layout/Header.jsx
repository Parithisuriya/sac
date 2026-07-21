import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaPhoneAlt, FaInstagram, FaWhatsapp, FaEnvelope, FaTimes } from "react-icons/fa";
import { MdMenu, MdHome, MdCollections, MdContacts } from "react-icons/md";
import { RiAncientGateFill } from "react-icons/ri";
import { FaAccessibleIcon } from "react-icons/fa";
import logo from '../../assets/logo-transparent.png';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    document.body.style.overflow = isMobileMenuOpen ? 'auto' : 'hidden';
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = 'auto';
  };

  const navItems = [
    { name: 'Home', icon: <MdHome className="mr-3 text-gold-300" />, href: '/' },
    { name: 'Statues', icon: <RiAncientGateFill className="mr-3 text-gold-300" />, href: '/statues' },
    { name: 'Process', icon: <FaAccessibleIcon className="mr-3 text-gold-300" />, href: '/process' },
    { name: 'Gallery', icon: <MdCollections className="mr-3 text-gold-300" />, href: '/gallery' },
    { name: 'Contact', icon: <MdContacts className="mr-3 text-gold-300" />, href: '/contact' }
  ];

  return (
    <>
      <header className="sticky top-0 z-50">
        {/* Top Contact Bar */}
        <div className="relative bg-ink/95 backdrop-blur">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-2 flex justify-between items-center text-[11px] uppercase tracking-widest text-ivory/60">
            <div className="flex items-center space-x-5 md:space-x-8">
              <a
                href="tel:+919994753323"
                className="flex items-center gap-2 py-1.5 md:py-0 hover:text-gold-200 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded"
              >
                <FaPhoneAlt className="text-gold-300 text-[10px]" />
                <span>+91 99947 53323</span>
              </a>
              <a
                href="mailto:sriannaicrafts@gmail.com"
                className="hidden md:flex items-center gap-2 hover:text-gold-200 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded"
              >
                <FaEnvelope className="text-gold-300 text-[10px]" />
                <span className="lowercase tracking-wider">sriannaicrafts@gmail.com</span>
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <a
                href="https://www.instagram.com/sriannaicrafts"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 -my-2.5 -mx-1 md:p-0 md:m-0 text-gold-300/80 hover:text-gold-200 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded"
              >
                <FaInstagram />
              </a>
              <a
                href="https://wa.me/919994753323"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2.5 -my-2.5 -mx-1 md:p-0 md:m-0 text-gold-300/80 hover:text-gold-200 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>
          <span className="hairline absolute bottom-0 left-0 w-full" aria-hidden="true" />
        </div>

        {/* Main Nav */}
        <div
          className={`transition-all duration-500 ${
            scrolled
              ? 'bg-ink/90 backdrop-blur-xl shadow-2xl border-b border-gold-300/10'
              : 'bg-gradient-to-b from-ink via-ink/80 to-ink/60 border-b border-transparent'
          }`}
        >
          <nav className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded"
            >
              <img
                src={logo}
                alt="Sri Annai Crafts"
                className="h-11 w-11 transition-transform duration-500 group-hover:scale-105"
              />
              <span className="hidden sm:flex flex-col leading-tight">
                <span className="font-serif text-xl md:text-2xl font-semibold text-champagne tracking-wide">
                  Sri Annai Crafts
                </span>
                <span className="text-[9px] uppercase tracking-[0.35em] text-gold-300/70 mt-0.5">
                  Panchaloha Atelier &bull; Est. 1892
                </span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-9">
              {navItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`group relative uppercase text-xs tracking-[0.25em] font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded pb-1.5 ${
                      isActive ? 'text-gold-200' : 'text-ivory/70 hover:text-gold-200'
                    }`}
                  >
                    {item.name}
                    <span
                      className={`absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-gold-300 to-transparent origin-center transition-transform duration-500 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden text-2xl text-champagne hover:text-gold-200 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded p-2.5 -m-1.5"
            >
              {isMobileMenuOpen ? <FaTimes /> : <MdMenu />}
            </button>
          </nav>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-ink/95 backdrop-blur-xl border-t border-gold-300/10 shadow-2xl max-h-[calc(100svh-6.5rem)] overflow-y-auto">
            <div className="px-6 pt-8 pb-4 space-y-1">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-300/60 pb-5 text-center">
                &#10022; Navigation &#10022;
              </p>
              {navItems.map((item, index) => {
                const isActive = location.pathname === item.href;
                return (
                  <div key={item.name}>
                    <Link
                      to={item.href}
                      onClick={closeMobileMenu}
                      className={`flex items-center min-h-[52px] px-4 py-4 uppercase text-xs tracking-[0.25em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded-lg ${
                        isActive
                          ? 'text-gold-200 bg-gold-300/5'
                          : 'text-ivory/70 hover:text-gold-200 hover:bg-gold-300/5'
                      }`}
                    >
                      {item.icon} {item.name}
                      {isActive && (
                        <span className="ml-auto text-gold-300/70 text-sm" aria-hidden="true">&#10022;</span>
                      )}
                    </Link>
                    {index < navItems.length - 1 && (
                      <span className="hairline w-full opacity-40" aria-hidden="true" />
                    )}
                  </div>
                );
              })}
            </div>
            <div className="px-6 pb-8">
              <span className="hairline w-full block" aria-hidden="true" />
              <div className="pt-6 text-center space-y-3">
                <a
                  href="tel:+919994753323"
                  className="block py-1.5 font-serif text-lg text-champagne hover:text-gold-200 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded"
                >
                  +91 99947 53323
                </a>
                <a
                  href="mailto:sriannaicrafts@gmail.com"
                  className="block py-1.5 text-xs tracking-wider text-ivory/60 break-all hover:text-gold-200 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded"
                >
                  sriannaicrafts@gmail.com
                </a>
                <div className="flex justify-center gap-5 pt-1">
                  <a
                    href="https://wa.me/919994753323"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="flex items-center justify-center w-11 h-11 rounded-full border border-gold-300/20 text-gold-300 hover:bg-gold-300/10 hover:border-gold-300/40 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                  >
                    <FaWhatsapp className="text-lg" />
                  </a>
                  <a
                    href="https://www.instagram.com/sriannaicrafts"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex items-center justify-center w-11 h-11 rounded-full border border-gold-300/20 text-gold-300 hover:bg-gold-300/10 hover:border-gold-300/40 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                  >
                    <FaInstagram className="text-lg" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
