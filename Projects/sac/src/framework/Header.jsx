import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaOm, FaPhoneAlt, FaInstagram, FaWhatsapp, FaEnvelope, FaTimes, FaAccessibleIcon } from "react-icons/fa";
import { GiJewelCrown } from "react-icons/gi";
import { MdMenu, MdOutlineWorkspacePremium, MdHome, MdCollections, MdContacts } from "react-icons/md";
import { RiAncientGateFill } from "react-icons/ri";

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
    { name: 'Home', icon: <MdHome className="mr-2" />, href: '/' },
    { name: 'Statues', icon: <RiAncientGateFill className="mr-2" />, href: '/statues' },
    { name: 'Process', icon: <FaAccessibleIcon className="mr-2" />, href: '/process' },
    { name: 'Gallery', icon: <MdCollections className="mr-2" />, href: '/gallery' },
    { name: 'Contact', icon: <MdContacts className="mr-2" />, href: '/contact' }
  ];

  return (
    <>
      <header className={`bg-gradient-to-b from-[#1a0a03] via-[#2a1308] to-[#1a0a03] text-amber-50 shadow-xl sticky top-0 z-50 border-b border-amber-900/30 transition-all duration-300 ${scrolled ? 'py-0' : 'py-0'}`}>
        {/* Top Contact Bar */}
        <div className={`bg-gradient-to-r from-amber-900/80 to-amber-800/80 py-2 px-4 md:px-6 flex justify-between items-center text-xs font-light tracking-wider transition-all duration-300 ${scrolled ? 'opacity-90' : 'opacity-100'}`}>
          <div className="flex items-center space-x-4 md:space-x-6">
            <a 
              href="tel:+919994753323" 
              className="flex items-center hover:text-amber-200 transition-all duration-300 group"
            >
              <FaPhoneAlt className="mr-2 text-amber-300 group-hover:scale-110" /> 
              <span className="hidden sm:inline group-hover:text-amber-200">+91 99947 53323</span>
              <span className="sm:hidden group-hover:text-amber-200">Call Us</span>
            </a>
            <div className="h-4 w-px bg-amber-600/50 hidden sm:block"></div>
            <a 
              href="mailto:sriannaicrafts@gmail.com" 
              className="hover:text-amber-200 transition-all duration-300 group flex items-center"
            >
              <FaEnvelope className="mr-2 text-amber-300 group-hover:scale-110" />
              <span className="hidden md:inline group-hover:text-amber-200">sriannaicrafts@gmail.com</span>
              <span className="md:hidden group-hover:text-amber-200">Email</span>
            </a>
          </div>
          
          <div className="flex space-x-3 md:space-x-5">
            <a 
              href="https://www.instagram.com/sriannaicrafts/" 
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-200 transition-all duration-500 hover:scale-125"
              aria-label="Instagram"
            >
              <FaInstagram className="text-amber-300" />
            </a>
            <a 
              href="https://wa.me/919994753323" 
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-200 transition-all duration-500 hover:scale-125"
              aria-label="WhatsApp"
            >
              <FaWhatsapp className="text-amber-300" />
            </a>
          </div>
        </div>

        {/* Main Header */}
        <div className={`container mx-auto py-3 px-4 md:px-8 flex justify-between items-center transition-all duration-300 ${scrolled ? 'py-2' : 'py-3'}`}>
          {/* Logo with Divine Symbols */}
          <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <GiJewelCrown className={`text-4xl md:text-5xl text-amber-500/90 group-hover:text-amber-400 transition-all duration-500 ${scrolled ? 'scale-90' : 'scale-100'}`} />
              <MdOutlineWorkspacePremium className="absolute -top-1 -right-1 text-xs text-amber-300 animate-pulse" />
            </div>
            <h1 className={`text-2xl md:text-3xl font-serif font-bold bg-gradient-to-r from-amber-400 via-amber-300 to-amber-200 bg-clip-text text-transparent tracking-widest transition-all duration-300 ${scrolled ? 'scale-95' : 'scale-100'}`}>
              Sri Annai Crafts
            </h1>
            <FaOm className={`text-lg md:text-xl text-amber-400 ml-2 group-hover:rotate-12 transition-transform duration-700 ${scrolled ? 'scale-90' : 'scale-100'}`} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <Link 
                key={item.name}
                to={item.href} 
                className={`relative group font-medium transition-all duration-300 flex items-center ${
                  location.pathname === item.href ? 'text-amber-300' : 'text-amber-100/90 hover:text-amber-50'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
                <span className={`absolute left-0 -bottom-1 h-0.5 bg-amber-400 transition-all duration-500 ${
                  location.pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-2xl text-amber-300 focus:outline-none hover:scale-110 transition-transform p-2"
            onClick={toggleMobileMenu}
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <FaTimes /> : <MdMenu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 z-40 bg-black/80 backdrop-blur-sm transition-all duration-500 ease-in-out ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div 
          className={`absolute top-0 right-0 h-full w-4/5 max-w-sm bg-gradient-to-b from-[#1a0a03] to-[#2a1308] shadow-2xl border-l border-amber-900/50 transition-all duration-500 ease-in-out transform ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex flex-col h-full p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center space-x-3">
                <GiJewelCrown className="text-4xl text-amber-500" />
                <h2 className="text-xl font-serif font-bold text-amber-200">Sri Annai Crafts</h2>
              </div>
              <button 
                className="text-2xl text-amber-300 focus:outline-none hover:scale-110 transition-transform p-2"
                onClick={closeMobileMenu}
                aria-label="Close menu"
              >
                <FaTimes />
              </button>
            </div>

            <nav className="flex-1 flex flex-col space-y-6">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center text-lg py-3 px-4 rounded-lg transition-all duration-300 border-l-4 ${
                    location.pathname === item.href 
                      ? 'bg-amber-800/30 text-amber-50 border-amber-400' 
                      : 'bg-amber-900/20 text-amber-100 hover:bg-amber-800/30 hover:text-amber-50 border-amber-500/50'
                  }`}
                  onClick={closeMobileMenu}
                >
                  {item.icon}
                  <span>{item.name}</span>
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-8 border-t border-amber-900/50">
              <div className="flex justify-center space-x-6 mb-6">
                <a 
                  href="https://www.instagram.com/sriannaicrafts/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl text-amber-300 hover:text-amber-200 transition-all duration-500 hover:scale-125"
                  aria-label="Instagram"
                >
                  <FaInstagram />
                </a>
                <a 
                  href="https://wa.me/919994753323" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-2xl text-amber-300 hover:text-amber-200 transition-all duration-500 hover:scale-125"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp />
                </a>
              </div>
              <div className="text-center text-sm text-amber-500/80">
                <p>© {new Date().getFullYear()} Sri Annai Crafts</p>
                <p className="mt-1">Handcrafted with devotion</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;