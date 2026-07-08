import { FaOm, FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaWhatsapp, FaInstagram } from "react-icons/fa";
import { GiGoldBar, GiStonePath } from "react-icons/gi"; // Verified available icons
import { MdOutlineWorkspacePremium, MdTempleHindu } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-t from-[#0f0500] via-[#1a0a03] to-black text-amber-50 pt-16 pb-8 border-t border-amber-900/30">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Divine Border Accent */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>
          
          {/* About Section */}
          <div className="space-y-6 relative">
            <div className="flex items-center space-x-3 group">
              <MdTempleHindu className="text-4xl text-amber-500 group-hover:rotate-6 transition-transform duration-500" />
              <h3 className="text-2xl font-serif font-bold bg-gradient-to-r from-amber-300 to-amber-200 bg-clip-text text-transparent tracking-wider">
                Sri Annai Crafts
              </h3>
            </div>
            <p className="text-amber-200/90 leading-relaxed text-justify font-light tracking-wide">
              Crafting divine Panchaloha statues through sacred Vedic traditions since 1987. 
              Each masterpiece is hand-sculpted with spiritual devotion by our fifth-generation artisans.
            </p>
            <div className="flex space-x-6 pt-4">
              <MdOutlineWorkspacePremium className="text-3xl text-amber-500/80 hover:text-amber-400 transition-colors cursor-pointer" />
              <FaOm className="text-2xl text-amber-400 hover:rotate-180 transition-transform duration-1000 cursor-pointer" />
              <GiGoldBar className="text-3xl text-amber-500/80 hover:text-amber-400 transition-colors cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold text-amber-300 border-b border-amber-700/50 pb-2">
              Sacred Journeys
            </h3>
            <ul className="space-y-4">
              {[
                { name: "Gallery", icon: "🕉️" },
                { name: "Metal Alchemy", icon: "🔥" },
                { name: "Custom Orders", icon: "✨" },
                { name: "Our Legacy", icon: "📜" }
              ].map((item) => (
                <li key={item.name}>
                  <a href="#" className="group flex items-center hover:text-amber-200 transition-all duration-300">
                    <span className="text-amber-400 mr-3 group-hover:scale-125 transition-transform">{item.icon}</span>
                    <span className="relative">
                      {item.name}
                      <span className="absolute left-0 -bottom-1 w-0 h-px bg-amber-400 group-hover:w-full transition-all duration-500"></span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold text-amber-300 border-b border-amber-700/50 pb-2">
              Divine Connection
            </h3>
            <div className="space-y-4">
              <div className="flex items-start group">
                <FaMapMarkerAlt className="text-xl mt-1 mr-4 text-amber-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <p className="group-hover:text-amber-200 transition-colors">
                  <span className="block font-medium">Temple City</span>
                  <span className="text-amber-300/90">Kanchipuram, Tamil Nadu 631502</span>
                </p>
              </div>
              
              <a href="tel:+919994753323" className="flex items-center group">
                <FaPhoneAlt className="text-xl mr-4 text-amber-400 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-amber-200 transition-colors">
                  <span className="block font-medium">+91 99947 53323</span>
                  <span className="text-xs text-amber-400/70">Mon-Sun: 8AM-8PM</span>
                </span>
              </a>
              
              <a href="mailto:sriannaicrafts@gmail.com" className="flex items-center group">
                <FaEnvelope className="text-xl mr-4 text-amber-400 group-hover:scale-110 transition-transform" />
                <span className="group-hover:text-amber-200 transition-colors">
                  <span className="block font-medium">sriannaicrafts@gmail.com</span>
                  <span className="text-xs text-amber-400/70">Response within 24 hours</span>
                </span>
              </a>
            </div>
            
            <div className="flex space-x-6 pt-2">
              <a 
                href="https://wa.me/919994753323" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:text-amber-200 text-2xl transition-all hover:scale-125"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
              <a 
                href="https://www.instagram.com/sriannaicrafts/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:text-amber-200 text-2xl transition-all hover:scale-125"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-amber-900/50 mt-16 pt-8 text-center">
          <div className="flex justify-center mb-4">
            <GiStonePath className="text-amber-500 mx-2" />
            <FaOm className="text-amber-400 mx-2" />
            <GiStonePath className="text-amber-500 mx-2" />
          </div>
          <p className="text-amber-500/80 text-sm tracking-widest">
            © {new Date().getFullYear()} Sri Annai Crafts. All sacred rights preserved.
          </p>
          <p className="text-amber-700 mt-2 text-xs flex items-center justify-center">
            <span className="mx-2">Handcrafted with</span> 
            <FaOm className="mx-1" />
            <span className="mx-2">in Tamil Nadu</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;