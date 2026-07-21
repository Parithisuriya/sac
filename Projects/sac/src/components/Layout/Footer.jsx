import { Link } from "react-router-dom";
import { FaOm, FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaWhatsapp, FaInstagram, FaFire, FaScroll } from "react-icons/fa";
import { GiGoldBar, GiSparkles } from "react-icons/gi";
import { MdOutlineWorkspacePremium, MdTempleHindu, MdCollections } from "react-icons/md";
// import { getYearRange } from "../../utils/date";

const Footer = () => {
  const quickLinks = [
    { name: "Gallery", icon: <MdCollections />, to: "/gallery" },
    { name: "Metal Alchemy", icon: <FaFire />, to: "/process" },
    { name: "Custom Orders", icon: <GiSparkles />, to: "/contact" },
    { name: "Our Legacy", icon: <FaScroll />, to: "/process" }
  ];
  const getCurrentYear = () => new Date().getFullYear();
  const getYearRange = (startYear) => {
    const currentYear = getCurrentYear();
    return currentYear > startYear ? `${startYear} – ${currentYear}` : `${startYear}`;
  };

  return (
    <footer className="relative bg-cocoa text-ivory pt-14 md:pt-20 pb-10">
      <span className="hairline absolute top-0 left-0 w-full" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-8 md:gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand + Blurb */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 group">
              <MdTempleHindu className="text-3xl text-gold-300 transition-transform duration-500 group-hover:rotate-6" />
              <div className="flex flex-col leading-tight">
                <h3 className="font-serif text-2xl font-semibold text-gold-gradient tracking-wide">
                  Sri Annai Crafts
                </h3>
                <span className="text-[9px] uppercase tracking-[0.35em] text-gold-300/60 mt-1">
                  Est. 1892 &bull; Kanchipuram
                </span>
              </div>
            </div>
            <p className="text-sm font-light leading-relaxed text-ivory/65">
              Crafting divine Panchaloha statues through sacred Vedic traditions since 1892.
              Each masterpiece is hand-sculpted with spiritual devotion by our fifth-generation artisans.
            </p>
            <div className="flex items-center gap-6 pt-2">
              <MdOutlineWorkspacePremium className="text-2xl text-gold-500/70 hover:text-gold-300 transition-colors duration-300 cursor-pointer" />
              <FaOm className="text-xl text-gold-300/80 hover:text-gold-200 hover:rotate-180 transition-all duration-1000 cursor-pointer" />
              <GiGoldBar className="text-2xl text-gold-500/70 hover:text-gold-300 transition-colors duration-300 cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl font-semibold text-champagne tracking-wide">
                <span className="text-gold-300 text-sm mr-2" aria-hidden="true">&#10022;</span>
                Sacred Journeys
              </h3>
              <span className="hairline w-16 mt-3" aria-hidden="true" />
            </div>
            <ul className="space-y-1.5 md:space-y-4">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.to}
                    className="group flex items-center py-2.5 md:py-0 text-sm uppercase tracking-[0.15em] text-ivory/65 hover:text-gold-200 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded"
                  >
                    <span className="mr-3 text-gold-400/80 transition-transform duration-300 group-hover:scale-110 group-hover:text-gold-300">
                      {item.icon}
                    </span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl font-semibold text-champagne tracking-wide">
                <span className="text-gold-300 text-sm mr-2" aria-hidden="true">&#10022;</span>
                Sacred Connection
              </h3>
              <span className="hairline w-16 mt-3" aria-hidden="true" />
            </div>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="text-gold-300 mt-1 flex-shrink-0 text-sm" />
                <div>
                  <a
                    href="tel:+919994753323"
                    className="inline-block md:inline py-1 md:py-0 font-medium text-ivory hover:text-gold-200 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded"
                  >
                    +91 99947 53323
                  </a>
                  <p className="text-xs text-ivory/60 mt-0.5 uppercase tracking-wider">Mon&ndash;Sun, 9 AM&ndash;8 PM IST</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-gold-300 mt-1 flex-shrink-0 text-sm" />
                <div>
                  <a
                    href="mailto:sriannaicrafts@gmail.com"
                    className="inline-block md:inline py-1 md:py-0 font-medium text-ivory hover:text-gold-200 transition-colors duration-300 break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 rounded"
                  >
                    sriannaicrafts@gmail.com
                  </a>
                  <p className="text-xs text-ivory/60 mt-0.5 uppercase tracking-wider">Response within 24 hours</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-gold-300 mt-1 flex-shrink-0 text-sm" />
                <div>
                  <p className="font-medium text-ivory">Kanchipuram, Tamil Nadu</p>
                  <p className="text-xs text-ivory/60 mt-0.5 uppercase tracking-wider">Temple City of 1000 Shrines</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours / Social */}
          <div className="space-y-6">
            <div>
              <h3 className="font-serif text-xl font-semibold text-champagne tracking-wide">
                <span className="text-gold-300 text-sm mr-2" aria-hidden="true">&#10022;</span>
                Atelier Hours
              </h3>
              <span className="hairline w-16 mt-3" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-300/70">Open Daily</p>
              <p className="text-sm text-ivory/65">Mon &ndash; Sun, 9 AM &ndash; 8 PM IST</p>
            </div>
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-300/70">Follow the Craft</p>
              <div className="flex gap-4">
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

        {/* Footer Bottom */}
        <div className="mt-12 md:mt-16 pt-8 relative text-center space-y-2">
          <span className="hairline absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-md" aria-hidden="true" />
          <p className="text-xs text-ivory/60 tracking-wider">
            &copy; {getYearRange(1892)} Sri Annai Crafts. Generational craftsmanship, sacred service.
          </p>
          <p className="text-xs text-ivory/60 tracking-wider">
            Panchaloha &middot; Brass &middot; Copper &middot; Bronze | Temples &amp; Homes Worldwide
          </p>
          <p className="text-[10px] uppercase tracking-[0.35em] text-gold-300/60 pt-2">
            &#10022; Crafted with devotion &#10022;
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
