import React, { useState } from 'react';
import Header from '../framework/Header';
import Footer from '../framework/Footer';
import StatueDetailModal from '../framework/statues/StatueDetailModal';
import HeroSection from '../framework/statues/HeroSection';
import PremiumServices from '../framework/statues/PremiumServices';
import { FaSearch, FaStar, FaGem, FaRulerVertical, FaWeightHanging } from "react-icons/fa";

const Statues = () => {
    // const [activeCategory, setActiveCategory] = useState('');
    const [search, setSearch] = useState('');

    const [selectedStatue, setSelectedStatue] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const statues = [
        {
            id: 1,
            name: 'Panchaloha Ganesha Vigraha',
            description: 'Agama-compliant Lord Ganesha in five-metal alloy — ideal for home altar and temple prakaram.',
            fullDescription: 'This exquisitely cast Panchaloha Ganesha vigraha follows canonical tala proportions with hand-chiselled ornaments, sacred thread, and modaka attributes. Cast using the lost-wax Maduchchishtam tradition during an auspicious muhurtam, and finished with 40 days of hand-polishing.',
            material: 'Panchaloha',
            category: 'ganesha',
            rating: 4.8,
            craft: 'Lost-Wax · Maduchchishtam',
            image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=870&q=80',
            details: {
                height: '18 inches',
                weight: '15 kg',
                deliveryTime: '15-20 days',
                inStock: true
            }
        },
        {
            id: 2,
            name: 'Bronze Krishna — Muralidhara',
            description: 'Lord Krishna playing the divine flute, radiating shanti and prema in classic Chola bronze.',
            fullDescription: 'This mesmerising Muralidhara Krishna captures the eternal moment of divine music. Cast in premium bronze with gold-plated flute and crown details, this utsava vigraha brings sacred ambience to mandirs and meditation spaces alike.',
            material: 'Bronze',
            category: 'krishna',
            rating: 4.9,
            craft: 'Chola Bronze Tradition',
            image: 'https://images.unsplash.com/photo-1631549916768-4119c0ce8d12?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80',
            details: {
                height: '24 inches',
                weight: '12 kg',
                deliveryTime: '10-15 days',
                inStock: true
            }
        },
        {
            id: 3,
            name: 'Panchaloha Shiva — Dhyanalinga',
            description: 'Serene Lord Shiva in deep meditation — a moolavar-grade vigraha for temple sanctums.',
            fullDescription: 'This magnificent Shiva vigraha depicts the supreme deity in profound dhyana mudra. Hand-cast in authentic Panchaloha with silver-inlay third eye and serpent ornaments, embodying shanti, shakti, and spiritual transcendence.',
            material: 'Panchaloha',
            category: 'shiva',
            rating: 4.7,
            isPremium: true,
            craft: 'Silver Inlay · Moolavar Grade',
            image: 'https://images.unsplash.com/photo-1621370273685-5b3f2d6b729d?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80',
            details: {
                height: '22 inches',
                weight: '25 kg',
                deliveryTime: '20-25 days',
                inStock: true
            }
        },
        {
            id: 4,
            name: 'Brass Lakshmi — Kamalasanam',
            description: 'Goddess of prosperity seated on lotus, in polished brass with gold kavasam finish.',
            fullDescription: 'This resplendent Goddess Lakshmi vigraha is crafted from temple-grade brass with 24K gold polish. Depicted in kamalasanam on a fully bloomed lotus with showering gold coins — the eternal symbol of abundance for home and business altars.',
            material: 'Brass',
            category: 'goddess',
            rating: 4.6,
            craft: '24K Gold Kavasam Finish',
            image: 'https://images.unsplash.com/photo-1593411190159-97ce634b5f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=870&q=80',
            details: {
                height: '16 inches',
                weight: '8 kg',
                deliveryTime: '12-18 days',
                inStock: true
            }
        },
        {
            id: 5,
            name: 'Panchaloha Vishnu — Chaturbhuja',
            description: 'Lord Vishnu in cosmic four-armed form — a grand vigraha for temple garbhagriha installation.',
            fullDescription: 'This awe-inspiring Chaturbhuja Vishnu vigraha is cast in sacred Panchaloha with hand-chased shankha, chakra, gada, and padma attributes. Every ornament follows Silpa Shastra prescriptions for moolavar installation in Vaishnava temples.',
            material: 'Panchaloha',
            category: 'vishnu',
            rating: 4.9,
            isPremium: true,
            craft: 'Silpa Shastra Prescribed',
            image: 'https://images.unsplash.com/photo-1598838071050-6efde0a57a6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=870&q=80',
            details: {
                height: '20 inches',
                weight: '18 kg',
                deliveryTime: '18-22 days',
                inStock: true
            }
        },
        {
            id: 6,
            name: 'Copper Nataraja — Temple Panel',
            description: 'Hand-hammered copper repoussé Nataraja panel for sanctum backdrop and gopuram embellishment.',
            fullDescription: 'This museum-quality copper repoussé panel depicts Lord Nataraja in the cosmic dance of creation and dissolution. Hand-hammered by master craftsmen using traditional sheet-metal techniques — ideal for temple restoration and new construction projects.',
            material: 'Copper',
            category: 'shiva',
            rating: 4.5,
            craft: 'Hand-Hammered Repoussé',
            image: 'https://images.unsplash.com/photo-1547996160-81dfa11a4b57?ixlib=rb-4.0.3&auto=format&fit=crop&w=774&q=80',
            details: {
                height: '14 inches',
                weight: '5 kg',
                deliveryTime: '8-12 days',
                inStock: true
            }
        }
    ];

    const handleViewDetails = (statue) => {
        setSelectedStatue(statue);
        setIsModalOpen(true);
    };

    const filteredStatues = statues.filter(statue => {
        // if (activeCategory && statue.category !== activeCategory) return false;
        if (search && !statue.name.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
    });

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0f0500] via-[#1a0a03] to-black">
            <Header />
            <HeroSection />

            <main className="container mx-auto px-4 py-16">

                {/* ── Section Heading ─────────────────────────────── */}
                <div className="text-center mb-12">
                    <p className="text-amber-500/70 text-xs tracking-[0.35em] uppercase mb-4">
                        Handcrafted · Consecrated · Timeless
                    </p>
                    <h2 className="font-serif font-bold text-3xl md:text-4xl text-[rgb(253_230_138_/_0.9)]">
                        Our Divine Collection
                    </h2>

                    {/* Ornamental divider */}
                    <div className="flex items-center justify-center gap-4 mt-6">
                        <span className="h-px w-24 bg-gradient-to-r from-transparent to-amber-700/60"></span>
                        <span className="text-amber-600 text-sm">✦</span>
                        <span className="h-px w-24 bg-gradient-to-l from-transparent to-amber-700/60"></span>
                    </div>

                    <p className="text-amber-400/60 mt-6 max-w-2xl mx-auto leading-relaxed">
                        Each vigraha is individually cast by hereditary sthapathis, following
                        Agama and Silpa Shastra traditions passed down through generations.
                    </p>
                </div>

                {/* ── Simple Filter Bar ───────────────────────────── */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-14 border-y border-amber-900/30 py-6">
                    {/* Category pills */}
                    {/* <div className="flex flex-wrap items-center justify-center gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-5 py-2 rounded-full text-sm tracking-wide transition-all duration-300 border ${
                                    activeCategory === cat.id
                                        ? 'bg-amber-700 text-white border-amber-600 shadow-lg shadow-amber-900/40'
                                        : 'bg-transparent text-amber-300/80 border-amber-800/40 hover:border-amber-600/70 hover:text-amber-200'
                                }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div> */}

                    {/* Search */}
                    <div className="relative w-full md:w-72 right-0">
                        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-600/70 text-sm" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search the collection…"
                            className="w-full bg-[#3e1d0d]/60 border border-amber-800/40 text-amber-100 placeholder-amber-500/40 rounded-full pl-11 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent transition-all"
                        />
                    </div>
                </div>

                {/* ── Gallery ─────────────────────────────────────── */}
                {filteredStatues.length === 0 ? (
                    <div className="text-center py-20">
                        <FaSearch className="text-amber-500 text-4xl mx-auto mb-4" />
                        <h3 className="font-serif text-xl font-medium text-amber-200 mb-2">No vigrahas found</h3>
                        <p className="text-amber-400/60">Try a different category or search to discover more sacred creations</p>
                    </div>
                ) : (
                    <>
                        <p className="text-amber-500/50 text-xs tracking-[0.25em] uppercase mb-8 text-center">
                            Presenting {filteredStatues.length} {filteredStatues.length === 1 ? 'Vigraha' : 'Vigrahas'}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                            {filteredStatues.map(statue => (
                                <article
                                    key={statue.id}
                                    className="group relative bg-gradient-to-b from-[#1a0a03] to-[#0f0500] rounded-2xl overflow-hidden border border-amber-900/30 hover:border-amber-700/60 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-900/30 hover:-translate-y-1"
                                >
                                    {/* Image */}
                                    <div className="relative h-72 overflow-hidden">
                                        <img
                                            src={statue.image}
                                            alt={statue.name}
                                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0500] via-transparent to-transparent"></div>

                                        {/* Signature badge */}
                                        {statue.isPremium && (
                                            <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm border border-amber-600/50 text-amber-300 text-[11px] tracking-[0.2em] uppercase px-3 py-1.5 rounded-full">
                                                <FaGem className="text-amber-400 text-[10px]" />
                                                Signature
                                            </div>
                                        )}

                                        {/* Rating */}
                                        <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-amber-200 text-xs px-2.5 py-1.5 rounded-full border border-amber-800/40">
                                            <FaStar className="text-amber-400 text-[10px]" />
                                            {statue.rating}
                                        </div>
                                    </div>

                                    {/* Body */}
                                    <div className="p-6">
                                        <p className="text-amber-500/70 text-[11px] tracking-[0.3em] uppercase mb-2">
                                            {statue.material} · {statue.craft}
                                        </p>

                                        <h3 className="font-serif font-bold text-xl text-[rgb(253_230_138_/_0.9)] mb-3 leading-snug">
                                            {statue.name}
                                        </h3>

                                        <p className="text-amber-400/60 text-sm leading-relaxed mb-5 line-clamp-2">
                                            {statue.description}
                                        </p>

                                        {/* Craft specifications */}
                                        <div className="flex items-center gap-5 text-amber-300/70 text-xs border-t border-amber-900/30 pt-4 mb-5">
                                            <span className="flex items-center gap-1.5">
                                                <FaRulerVertical className="text-amber-600" />
                                                {statue.details.height}
                                            </span>
                                            <span className="flex items-center gap-1.5">
                                                <FaWeightHanging className="text-amber-600" />
                                                {statue.details.weight}
                                            </span>
                                            {statue.details.inStock && (
                                                <span className="ml-auto text-amber-400/80 tracking-wide">
                                                    Available
                                                </span>
                                            )}
                                        </div>

                                        {/* CTA */}
                                        <button
                                            onClick={() => handleViewDetails(statue)}
                                            className="w-full py-3 rounded-xl bg-transparent border border-amber-700/50 text-amber-200 text-sm tracking-[0.15em] uppercase transition-all duration-300 hover:bg-amber-700 hover:text-white hover:border-amber-600 hover:shadow-lg hover:shadow-amber-900/40"
                                        >
                                            View Craftsmanship
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </>
                )}

                {/* ── Closing ornament ────────────────────────────── */}
                <div className="flex items-center justify-center gap-4 mt-20 mb-4">
                    <span className="h-px w-32 bg-gradient-to-r from-transparent to-amber-800/50"></span>
                    <span className="text-amber-700 text-xs">✦ ✦ ✦</span>
                    <span className="h-px w-32 bg-gradient-to-l from-transparent to-amber-800/50"></span>
                </div>
                <p className="text-center text-amber-500/50 text-sm italic font-serif mb-16">
                    Every creation is consecrated before it leaves our workshop.
                </p>

                <PremiumServices />
            </main>

            <StatueDetailModal
                statue={selectedStatue}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
            <Footer />
        </div>
    );
};

export default Statues;