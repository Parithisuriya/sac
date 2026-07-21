import React from 'react';
import { Link } from 'react-router-dom';
import { FaGem, FaPrayingHands, FaPaintBrush } from "react-icons/fa";

const services = [
    {
        number: '01.',
        icon: <FaGem aria-hidden="true" />,
        title: 'Gold Plating & Stone Setting',
        description: '24K Gold Plating & Kemp Stone Setting for vigrahas and kavasams.',
    },
    {
        number: '02.',
        icon: <FaPaintBrush aria-hidden="true" />,
        title: 'Kavasam & Alankaram',
        description: 'Custom Kavasam & Alankaram Design tailored to your deity and sanctum.',
    },
    {
        number: '03.',
        icon: <FaPrayingHands aria-hidden="true" />,
        title: 'Prana Pratishta',
        description: 'Prana Pratishta Coordination with vaidika acharyas for consecration.',
    },
];

const PremiumServices = () => {
    return (
        <section className="pt-12 md:pt-20">
            <div>
                {/* Eyebrow + headline */}
                <div className="mb-10 md:mb-14 text-center">
                    <div className="mb-5 flex items-center justify-center gap-3 md:gap-4">
                        <span className="hairline w-6 md:w-10" aria-hidden="true" />
                        <p className="text-[10px] tracking-[0.25em] md:text-[11px] md:tracking-[0.4em] uppercase text-gold-300">
                            &#10022; Atelier Services &#10022;
                        </p>
                        <span className="hairline w-6 md:w-10" aria-hidden="true" />
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-tight text-ivory">
                        Premium <span className="italic text-gold-gradient">Temple</span> Services
                    </h2>
                    <span className="hairline w-16 mx-auto mt-6 block" aria-hidden="true" />
                </div>

                {/* Service cards */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-8">
                    {services.map((service) => (
                        <div key={service.number} className="luxe-card group p-6 md:p-8">
                            <p className="mb-5 md:mb-6 font-serif text-2xl italic text-gold-gradient">
                                {service.number}
                            </p>
                            <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-gold-300/20 bg-gold-300/5 text-xl text-gold-300 transition-colors duration-500 group-hover:border-gold-300/40">
                                {service.icon}
                            </span>
                            <h3 className="mb-3 font-serif text-xl font-semibold text-ivory">
                                {service.title}
                            </h3>
                            <p className="text-sm font-light leading-relaxed text-ivory/65">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-10 md:mt-14 text-center">
                    <Link
                        to="/contact"
                        className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-gradient-to-r from-gold-200 via-gold-300 to-gold-500 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-ink transition-all duration-300 hover:brightness-110 hover:shadow-[0_18px_45px_-12px_rgba(212,166,72,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                    >
                        Commission Custom Work
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default PremiumServices;
