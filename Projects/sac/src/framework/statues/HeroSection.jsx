import React from 'react';
import { FaOm, FaGem, FaHammer } from "react-icons/fa";
import { GiGoldBar, GiTempleGate } from "react-icons/gi";
import { MdOutlineWorkspacePremium } from "react-icons/md";

const HeroSection = () => {
    return (
        <section className="relative py-24 bg-gradient-to-b from-[#1a0a03] via-[#3e1d0d] to-[#0f0500] text-white overflow-hidden">
            <div className="absolute inset-0 opacity-10">
                <FaOm className="absolute top-10 left-10 text-[120px] text-amber-400" />
                <FaOm className="absolute bottom-10 right-10 text-[80px] text-amber-400" />
            </div>
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 bg-amber-900/30 border border-amber-700/40 rounded-full px-5 py-2 mb-8">
                        <MdOutlineWorkspacePremium className="text-amber-400" />
                        <span className="text-amber-300/90 text-sm tracking-widest uppercase">Handcrafted in Kanchipuram</span>
                    </div>
                    <h1 className="font-serif font-bold text-4xl md:text-6xl mb-6 text-[rgb(253_230_138_/_0.9)] leading-tight">
                        Sacred Statues &amp; Temple Idols
                    </h1>
                    <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                        Exquisite Panchaloha vigrahas, brass kavasams, and copper sheet masterpieces —
                        cast with Vedic precision and adorned for temples and home shrines of every scale.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <div className="flex items-center bg-[#0f0500]/60 border border-amber-800/40 px-5 py-2.5 rounded-full">
                            <GiGoldBar className="mr-2 text-[rgb(253_230_138_/_0.8)]" />
                            <span className="text-amber-200/90 text-sm">Panchaloha Alloy</span>
                        </div>
                        <div className="flex items-center bg-[#0f0500]/60 border border-amber-800/40 px-5 py-2.5 rounded-full">
                            <FaHammer className="mr-2 text-[rgb(253_230_138_/_0.8)]" />
                            <span className="text-amber-200/90 text-sm">Lost-Wax Casting</span>
                        </div>
                        <div className="flex items-center bg-[#0f0500]/60 border border-amber-800/40 px-5 py-2.5 rounded-full">
                            <GiTempleGate className="mr-2 text-[rgb(253_230_138_/_0.8)]" />
                            <span className="text-amber-200/90 text-sm">6" to 12 Feet</span>
                        </div>
                        <div className="flex items-center bg-[#0f0500]/60 border border-amber-800/40 px-5 py-2.5 rounded-full">
                            <FaGem className="mr-2 text-[rgb(253_230_138_/_0.8)]" />
                            <span className="text-amber-200/90 text-sm">Agama Compliant</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
