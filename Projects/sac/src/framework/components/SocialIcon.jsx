import React, { useState, useEffect } from 'react';
import { FaQuestion, FaPhone, FaEnvelope, FaInstagram, FaWhatsapp, FaFacebook, FaTimes } from 'react-icons/fa';

const SocialIcons = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Hide widget when scrolling down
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
    <div className={`
      fixed bottom-6 right-6 z-50 flex flex-col items-end
      transition-all duration-500 ease-in-out
      ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-32 opacity-0'}
    `}>
      
      {/* Expanded Options */}
      {isOpen && (
        <div className="
          bg-gradient-to-br from-gray-900 to-black
          rounded-2xl shadow-2xl p-4 mb-4
          border border-gray-700
          flex flex-col gap-4
          animate-fade-in-up
        ">
          {/* Header */}
          <div className="flex justify-between items-center pb-2 border-b border-gray-700">
            <h3 className="text-white font-semibold">How can we help?</h3>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FaTimes />
            </button>
          </div>
          
          {/* Contact Options */}
          <a
            href="tel:+919994753323"
            className="
              flex items-center gap-3 p-3 rounded-xl
              bg-gray-800 hover:bg-blue-500 
              transition-all duration-300 transform hover:scale-105
              text-white group
            "
          >
            <div className="
              w-10 h-10 rounded-full bg-blue-600 
              flex items-center justify-center
              group-hover:bg-blue-400 transition-colors
            ">
              <FaPhone className="text-white" />
            </div>
            <span>Call Us</span>
          </a>
          
          <a
            href="mailto:sriannaicrafts@gmail.com"
            className="
              flex items-center gap-3 p-3 rounded-xl
              bg-gray-800 hover:bg-purple-500 
              transition-all duration-300 transform hover:scale-105
              text-white group
            "
          >
            <div className="
              w-10 h-10 rounded-full bg-purple-600 
              flex items-center justify-center
              group-hover:bg-purple-400 transition-colors
            ">
              <FaEnvelope className="text-white" />
            </div>
            <span>Send Email</span>
          </a>
          
          <a
            href="https://www.instagram.com/sriannaicrafts"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex items-center gap-3 p-3 rounded-xl
              bg-gray-800 hover:bg-pink-500 
              transition-all duration-300 transform hover:scale-105
              text-white group
            "
          >
            <div className="
              w-10 h-10 rounded-full bg-gradient-to-br from-[#f09433] via-[#e6683c] to-[#dc2743] 
              flex items-center justify-center
              group-hover:from-[#f8a45d] group-hover:via-[#eb8261] group-hover:to-[#e14163] transition-all
            ">
              <FaInstagram className="text-white" />
            </div>
            <span>Instagram</span>
          </a>
          
          <a
            href="https://wa.me/+919994753323"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex items-center gap-3 p-3 rounded-xl
              bg-gray-800 hover:bg-green-500 
              transition-all duration-300 transform hover:scale-105
              text-white group
            "
          >
            <div className="
              w-10 h-10 rounded-full bg-green-600 
              flex items-center justify-center
              group-hover:bg-green-400 transition-colors
            ">
              <FaWhatsapp className="text-white" />
            </div>
            <span>WhatsApp</span>
          </a>
          
          <a
            href="https://www.facebook.com/sriannaicrafts"
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex items-center gap-3 p-3 rounded-xl
              bg-gray-800 hover:bg-blue-600 
              transition-all duration-300 transform hover:scale-105
              text-white group
            "
          >
            <div className="
              w-10 h-10 rounded-full bg-blue-700 
              flex items-center justify-center
              group-hover:bg-blue-500 transition-colors
            ">
              <FaFacebook className="text-white" />
            </div>
            <span>Facebook</span>
          </a>
        </div>
      )}
      
      {/* Main Help Icon */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-16 h-16 rounded-full flex items-center justify-center
          shadow-2xl transform transition-all duration-500
          ${isOpen 
            ? 'bg-gradient-to-br from-blue-500 to-purple-600 rotate-45' 
            : 'bg-gradient-to-br from-blue-600 to-indigo-700 rotate-0'
          }
          hover:from-blue-500 hover:to-purple-500
          group
        `}
      >
        {isOpen ? (
          <FaTimes className="text-white text-2xl transition-transform duration-500" />
        ) : (
          <FaQuestion className="text-white text-2xl transition-transform duration-500 group-hover:scale-110" />
        )}
        
        {/* Pulse effect */}
        {!isOpen && (
          <span className="
            absolute inset-0 rounded-full bg-blue-500
            opacity-0 group-hover:opacity-40 group-hover:animate-ping
          "></span>
        )}
      </button>
    </div>
  );
};

export default SocialIcons;