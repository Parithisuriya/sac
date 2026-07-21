import React from 'react';
import { FaOm, FaGem, FaHammer } from "react-icons/fa";
import { GiGoldBar, GiTempleGate } from "react-icons/gi";

const HeroSection = () => {
    const heroChips = [
        { icon: <GiGoldBar aria-hidden="true" />, label: 'Panchaloha Alloy' },
        { icon: <FaHammer aria-hidden="true" />, label: 'Lost-Wax Casting' },
        { icon: <GiTempleGate aria-hidden="true" />, label: '6" to 12 Feet' },
        { icon: <FaGem aria-hidden="true" />, label: 'Agama Compliant' },
    ];

    return (
        <section className="relative overflow-hidden bg-cocoa py-14 md:py-28">
            {/* Faint sacred ornament */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none" aria-hidden="true">
                <FaOm className="absolute -top-6 left-6 text-[140px] text-gold-300 animate-float" />
                <FaOm className="absolute bottom-0 right-8 text-[90px] text-gold-500" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink pointer-events-none" aria-hidden="true" />

            <div className="relative z-10 max-w-7xl mx-auto px-6">
                <div className="max-w-3xl mx-auto text-center animate-fade-up">
                    {/* Eyebrow */}
                    <div className="flex items-center justify-center gap-3 md:gap-4 mb-6">
                        <span className="hairline w-6 md:w-10" aria-hidden="true" />
                        <p className="text-[10px] tracking-[0.25em] md:text-[11px] md:tracking-[0.4em] uppercase text-gold-300">
                            &#10022; Handcrafted in Kanchipuram &#10022;
                        </p>
                        <span className="hairline w-6 md:w-10" aria-hidden="true" />
                    </div>

                    {/* Headline */}
                    <h1 className="font-serif font-medium text-4xl md:text-6xl leading-tight text-ivory mb-5 md:mb-6">
                        Sacred Statues &amp;{' '}
                        <span className="italic text-gold-gradient">Temple</span> Idols
                    </h1>

                    <span className="hairline w-16 mx-auto block mb-6" aria-hidden="true" />

                    <p className="text-sm md:text-base text-ivory/65 leading-relaxed max-w-2xl mx-auto mb-8 md:mb-10 font-light">
                        Exquisite Panchaloha vigrahas, brass kavasams, and copper sheet masterpieces —
                        cast with Vedic precision and adorned for temples and home shrines of every scale.
                    </p>

                    {/* Feature chips */}
                    <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                        {heroChips.map((chip) => (
                            <div
                                key={chip.label}
                                className="flex items-center gap-2.5 rounded-full border border-gold-300/15 bg-white/[0.04] backdrop-blur px-4 py-2.5 md:px-5 transition-colors duration-300 hover:border-gold-300/30"
                            >
                                <span className="text-gold-300 text-sm">{chip.icon}</span>
                                <span className="text-[10px] tracking-[0.15em] md:text-[11px] md:tracking-[0.2em] uppercase text-champagne">
                                    {chip.label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <span className="hairline absolute bottom-0 left-0 w-full" aria-hidden="true" />
        </section>
    );
};

export default HeroSection;
