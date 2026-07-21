import React from 'react';
import { FaStar, FaWhatsapp, FaPhoneAlt, FaTimes } from "react-icons/fa";
import { MdOutlineZoomOutMap } from "react-icons/md";

const StatueDetailModal = ({ statue, isOpen, onClose }) => {
    if (!isOpen || !statue) return null;

    const specs = [
        { label: 'Height', value: statue.details.height },
        { label: 'Weight', value: statue.details.weight },
        { label: 'Delivery Time', value: statue.details.deliveryTime },
        { label: 'In Stock', value: statue.details.inStock ? 'Yes' : 'No' },
    ];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={statue.name}
        >
            <div className="relative w-full max-w-4xl max-h-[88svh] md:max-h-[90vh] overflow-y-auto overscroll-contain rounded-3xl border border-gold-300/20 bg-cocoa shadow-[0_40px_120px_-30px_rgba(212,166,72,0.25)] animate-fade-up">
                {/* Gold hairline framing */}
                <span className="hairline absolute top-0 left-0 w-full" aria-hidden="true" />
                <span className="hairline absolute bottom-0 left-0 w-full" aria-hidden="true" />

                <button
                    onClick={onClose}
                    aria-label="Close details"
                    className="absolute top-3 right-3 md:top-4 md:right-4 z-10 rounded-full border border-gold-300/25 bg-ink/70 p-[15px] md:p-2.5 backdrop-blur transition-all duration-300 hover:border-gold-300/50 hover:bg-gold-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                >
                    <FaTimes className="text-gold-300" />
                </button>

                <div className="grid gap-6 p-5 md:grid-cols-2 md:gap-8 md:p-10">
                    {/* Image */}
                    <div className="group relative overflow-hidden rounded-2xl border border-gold-300/10">
                        <img
                            src={statue.image}
                            alt={statue.name}
                            className="h-56 sm:h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-full md:min-h-[24rem]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" aria-hidden="true" />
                        <button
                            aria-label="Zoom image"
                            className="absolute bottom-4 right-4 rounded-full border border-gold-300/25 bg-ink/70 p-[15px] md:p-2.5 backdrop-blur transition-all duration-300 hover:border-gold-300/50 hover:bg-gold-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                        >
                            <MdOutlineZoomOutMap className="text-gold-300" />
                        </button>
                    </div>

                    {/* Details */}
                    <div>
                        <p className="mb-3 text-[10px] uppercase tracking-[0.25em] md:tracking-[0.35em] text-gold-300">
                            &#10022; {statue.material} &middot; {statue.craft} &#10022;
                        </p>

                        <div className="mb-4 flex items-start justify-between gap-4">
                            <h2 className="font-serif text-2xl font-semibold leading-tight text-ivory md:text-3xl">
                                {statue.name}
                            </h2>
                            <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-gold-300/20 bg-white/[0.04] px-3 py-1.5 text-sm text-champagne">
                                <FaStar className="text-gold-300 text-xs" aria-hidden="true" />
                                {statue.rating}
                            </div>
                        </div>

                        <span className="hairline w-16 mb-5 block" aria-hidden="true" />

                        <p className="mb-6 md:mb-8 text-sm font-light leading-relaxed text-ivory/65">
                            {statue.fullDescription}
                        </p>

                        <div className="mb-6 md:mb-8 grid grid-cols-2 gap-3 md:gap-4">
                            {specs.map((spec) => (
                                <div
                                    key={spec.label}
                                    className="rounded-2xl border border-gold-300/10 bg-gradient-to-b from-white/[0.04] to-transparent p-4"
                                >
                                    <p className="mb-1 text-[10px] uppercase tracking-[0.25em] text-gold-300/80">
                                        {spec.label}
                                    </p>
                                    <p className="font-serif text-lg text-ivory">{spec.value}</p>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            <a
                                href="https://wa.me/919994753323"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex flex-1 items-center justify-center rounded-full bg-gradient-to-r from-gold-200 via-gold-300 to-gold-500 px-6 md:px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] md:tracking-[0.25em] text-ink transition-all duration-300 hover:brightness-110 hover:shadow-[0_18px_45px_-12px_rgba(212,166,72,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                            >
                                <FaWhatsapp className="mr-2 text-base" aria-hidden="true" /> Enquire on WhatsApp
                            </a>
                            <a
                                href="tel:+919994753323"
                                className="flex flex-1 items-center justify-center rounded-full border border-gold-300/30 px-6 md:px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] md:tracking-[0.25em] text-champagne backdrop-blur transition-all duration-300 hover:bg-gold-300/10 hover:border-gold-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                            >
                                <FaPhoneAlt className="mr-2" aria-hidden="true" /> Call Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatueDetailModal;
