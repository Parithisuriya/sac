import React, { useState } from 'react';
import Header from '../framework/Header';
import Footer from '../framework/Footer';
import StatueCard from '../framework/statues/StatueCard';
import FilterSection from '../framework/statues/FilterSection';
import StatueDetailModal from '../framework/statues/StatueDetailModal';
import HeroSection from '../framework/statues/HeroSection';
import PremiumServices from '../framework/statues/PremiumServices';
import { FaSearch, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const Statues = () => {
    const [filters, setFilters] = useState({
        category: '',
        material: [],
        minPrice: 0,
        maxPrice: 100000,
        search: ''
    });

    const [selectedStatue, setSelectedStatue] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Sample data - replace with your actual data
    const categories = [
        { id: 'ganesha', name: 'Lord Ganesha' },
        { id: 'krishna', name: 'Lord Krishna' },
        { id: 'shiva', name: 'Lord Shiva' },
        { id: 'vishnu', name: 'Lord Vishnu' },
        { id: 'goddess', name: 'Goddess Devi' }
    ];

    const materials = [
        { id: 'panchaloha', name: 'Panchaloha' },
        { id: 'bronze', name: 'Bronze' },
        { id: 'brass', name: 'Brass' },
        { id: 'copper', name: 'Copper Sheet' },
        { id: 'gold-plated brass', name: 'Gold-Plated Brass' }
    ];

    const statues = [
        {
            id: 1,
            name: 'Panchaloha Ganesha Vigraha',
            description: 'Agama-compliant Lord Ganesha in five-metal alloy — ideal for home altar and temple prakaram.',
            fullDescription: 'This exquisitely cast Panchaloha Ganesha vigraha follows canonical tala proportions with hand-chiselled ornaments, sacred thread, and modaka attributes. Cast using the lost-wax Maduchchishtam tradition during an auspicious muhurtam, and finished with 40 days of hand-polishing.',
            price: 24999,
            originalPrice: 29999,
            material: 'Panchaloha',
            category: 'ganesha',
            rating: 4.8,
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
            price: 18999,
            material: 'Bronze',
            category: 'krishna',
            rating: 4.9,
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
            price: 32999,
            originalPrice: 37999,
            material: 'Panchaloha',
            category: 'shiva',
            rating: 4.7,
            isPremium: true,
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
            price: 15999,
            material: 'Brass',
            category: 'goddess',
            rating: 4.6,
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
            price: 27999,
            material: 'Panchaloha',
            category: 'vishnu',
            rating: 4.9,
            isPremium: true,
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
            price: 12999,
            originalPrice: 14999,
            material: 'Copper',
            category: 'shiva',
            rating: 4.5,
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

    // Filter statues based on selected filters
    const filteredStatues = statues.filter(statue => {
        // Category filter
        if (filters.category && statue.category !== filters.category) return false;

        // Material filter
        if (filters.material.length > 0 && !filters.material.includes(statue.material.toLowerCase())) return false;

        // Price filter
        if (statue.price < filters.minPrice || statue.price > filters.maxPrice) return false;

        // Search filter
        if (filters.search && !statue.name.toLowerCase().includes(filters.search.toLowerCase())) return false;

        return true;
    });

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0f0500] via-[#1a0a03] to-black">
            <Header />
            <HeroSection />

            {/* Main Content */}
            <main className="container mx-auto px-4 py-12">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filters Sidebar */}
                    <div className="lg:w-1/4">
                        <FilterSection
                            filters={filters}
                            setFilters={setFilters}
                            categories={categories}
                            materials={materials}
                        />
                        <PremiumServices />
                    </div>

                    {/* Statues Grid */}
                    <div className="lg:w-3/4">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="font-serif font-bold text-2xl text-[rgb(253_230_138_/_0.9)]">
                                Our Divine Collection <span className="text-amber-500/70">({filteredStatues.length} vigrahas)</span>
                            </h2>

                            <div className="flex items-center space-x-2">
                                <span className="text-amber-400/70">Sort by:</span>
                                <select className="bg-[#3e1d0d] border border-amber-800/40 text-amber-100 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600">
                                    <option>Featured</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                    <option>Highest Rated</option>
                                    <option>Newest First</option>
                                </select>
                            </div>
                        </div>

                        {filteredStatues.length === 0 ? (
                            <div className="text-center py-12">
                                <FaSearch className="text-amber-500 text-4xl mx-auto mb-4" />
                                <h3 className="text-xl font-medium text-amber-200 mb-2">No vigrahas found</h3>
                                <p className="text-amber-400/60">Try adjusting your filters to discover more sacred creations</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredStatues.map(statue => (
                                    <StatueCard
                                        key={statue.id}
                                        statue={statue}
                                        onViewDetails={handleViewDetails}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Pagination */}
                        {filteredStatues.length > 0 && (
                            <div className="flex justify-center mt-12">
                                <nav className="flex items-center space-x-2">
                                    <button className="p-2 rounded-lg bg-[#3e1d0d] text-amber-300 hover:bg-amber-800/40 transition-colors border border-amber-800/30">
                                        <FaChevronLeft />
                                    </button>
                                    <button className="w-10 h-10 rounded-lg bg-amber-700 text-white font-medium">1</button>
                                    <button className="w-10 h-10 rounded-lg bg-[#3e1d0d] text-amber-300 hover:bg-amber-800/40 transition-colors border border-amber-800/30">2</button>
                                    <button className="w-10 h-10 rounded-lg bg-[#3e1d0d] text-amber-300 hover:bg-amber-800/40 transition-colors border border-amber-800/30">3</button>
                                    <span className="px-2 text-amber-500/60">...</span>
                                    <button className="p-2 rounded-lg bg-[#3e1d0d] text-amber-300 hover:bg-amber-800/40 transition-colors border border-amber-800/30">
                                        <FaChevronRight />
                                    </button>
                                </nav>
                            </div>
                        )}
                    </div>
                </div>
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