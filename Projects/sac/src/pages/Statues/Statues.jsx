import React, { useState } from 'react';
import { FaSearch } from "react-icons/fa";
import Header from '../../components/Layout/Header';
import Footer from '../../components/Layout/Footer';
import StatueDetailModal from './components/StatueDetailModal';
import HeroSection from './components/HeroSection';
import PremiumServices from './components/PremiumServices';
import StatueCard from './components/StatueCard';

const Statues = () => {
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
        if (search && !statue.name.toLowerCase().includes(search.toLowerCase())) return false;
        return true;
    });

    return (
        <div className="min-h-screen bg-ink">
            <Header />
            <HeroSection />

            <main className="max-w-7xl mx-auto px-6 py-14 md:py-28">

                {/* ── Section Heading ─────────────────────────────── */}
                <div className="mb-10 md:mb-14 text-center animate-fade-up">
                    <div className="mb-5 flex items-center justify-center gap-3 md:gap-4">
                        <span className="hairline w-6 md:w-10" aria-hidden="true" />
                        <p className="text-[10px] tracking-[0.25em] md:text-[11px] md:tracking-[0.4em] uppercase text-gold-300">
                            &#10022; Handcrafted &middot; Consecrated &middot; Timeless &#10022;
                        </p>
                        <span className="hairline w-6 md:w-10" aria-hidden="true" />
                    </div>

                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium leading-tight text-ivory">
                        Our <span className="italic text-gold-gradient">Divine</span> Collection
                    </h2>

                    <span className="hairline w-16 mx-auto mt-6 block" aria-hidden="true" />

                    <p className="mx-auto mt-6 max-w-2xl text-sm md:text-base font-light leading-relaxed text-ivory/65">
                        Each vigraha is individually cast by hereditary sthapathis, following
                        Agama and Silpa Shastra traditions passed down through generations.
                    </p>
                </div>

                {/* ── Search Bar ──────────────────────────────────── */}
                <div className="mb-10 md:mb-14 flex flex-col items-center justify-center gap-6 md:flex-row">
                    <div className="relative w-full md:w-96">
                        <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-sm text-gold-300/70" aria-hidden="true" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search the collection…"
                            className="w-full rounded-full border border-gold-300/15 bg-white/[0.04] backdrop-blur py-3.5 pl-12 pr-5 text-base md:text-sm text-ivory placeholder-ivory/40 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60 focus:border-gold-300/40"
                        />
                    </div>
                </div>

                {/* ── Gallery ─────────────────────────────────────── */}
                {filteredStatues.length === 0 ? (
                    <div className="py-14 md:py-20 text-center">
                        <FaSearch className="mx-auto mb-5 text-3xl text-gold-300/60" aria-hidden="true" />
                        <h3 className="mb-2 font-serif text-2xl font-medium text-ivory">No vigrahas found</h3>
                        <p className="font-light text-ivory/65">Try a different search to discover more sacred creations</p>
                    </div>
                ) : (
                    <>
                        <p className="mb-8 md:mb-10 text-center text-[10px] tracking-[0.25em] md:text-[11px] md:tracking-[0.3em] uppercase text-gold-300/70">
                            Presenting {filteredStatues.length} {filteredStatues.length === 1 ? 'Vigraha' : 'Vigrahas'}
                        </p>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
                            {filteredStatues.map(statue => (
                                <StatueCard
                                    key={statue.id}
                                    statue={statue}
                                    onViewDetails={handleViewDetails}
                                />
                            ))}
                        </div>
                    </>
                )}

                {/* ── Closing ornament ────────────────────────────── */}
                <div className="mb-4 mt-14 md:mt-20 flex items-center justify-center gap-4">
                    <span className="hairline w-20 md:w-32" aria-hidden="true" />
                    <span className="text-xs text-gold-300">&#10022; &#10022; &#10022;</span>
                    <span className="hairline w-20 md:w-32" aria-hidden="true" />
                </div>
                <p className="mb-8 text-center font-serif text-lg italic text-champagne/80">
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
