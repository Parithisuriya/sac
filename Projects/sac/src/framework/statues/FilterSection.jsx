import React from 'react';
import { FaSearch, FaFilter } from "react-icons/fa";

const FilterSection = ({ filters, setFilters, categories, materials }) => {
    return (
        <div className="bg-[#0f0500]/80 rounded-2xl p-6 border border-amber-900/30">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-serif font-bold text-[rgb(253_230_138_/_0.8)] text-xl flex items-center">
                    <FaFilter className="mr-2" /> Refine Selection
                </h3>
                <button
                    onClick={() => setFilters({ category: '', material: [], minPrice: 0, maxPrice: 100000, search: '' })}
                    className="text-amber-500/70 hover:text-amber-300 text-sm font-medium transition-colors"
                >
                    Reset All
                </button>
            </div>

            <div className="mb-6">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search vigrahas..."
                        value={filters.search}
                        onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                        className="w-full p-3 pr-10 rounded-xl bg-[#3e1d0d] border border-amber-800/40 text-white placeholder-white/30 focus:outline-none focus:border-[rgb(253_230_138_/_0.4)]"
                    />
                    <FaSearch className="absolute right-3 top-3.5 text-amber-500/60" />
                </div>
            </div>

            <div className="mb-6">
                <h4 className="font-medium text-amber-300/80 mb-3 text-sm uppercase tracking-widest">Deity</h4>
                <div className="space-y-2">
                    {categories.map(category => (
                        <div key={category.id} className="flex items-center">
                            <input
                                type="radio"
                                id={`category-${category.id}`}
                                name="category"
                                checked={filters.category === category.id}
                                onChange={() => setFilters({ ...filters, category: category.id })}
                                className="mr-2 accent-amber-500"
                            />
                            <label htmlFor={`category-${category.id}`} className="text-white/70 text-sm">
                                {category.name}
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-6">
                <h4 className="font-medium text-amber-300/80 mb-3 text-sm uppercase tracking-widest">Sacred Metal</h4>
                <div className="space-y-2">
                    {materials.map(material => (
                        <div key={material.id} className="flex items-center">
                            <input
                                type="checkbox"
                                id={`material-${material.id}`}
                                checked={filters.material.includes(material.id)}
                                onChange={() => {
                                    const updatedMaterials = filters.material.includes(material.id)
                                        ? filters.material.filter(m => m !== material.id)
                                        : [...filters.material, material.id];
                                    setFilters({ ...filters, material: updatedMaterials });
                                }}
                                className="mr-2 accent-amber-500"
                            />
                            <label htmlFor={`material-${material.id}`} className="text-white/70 text-sm">
                                {material.name}
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-2">
                <h4 className="font-medium text-amber-300/80 mb-3 text-sm uppercase tracking-widest">Investment Range</h4>
                <div className="flex items-center justify-between mb-2">
                    <span className="text-amber-400/70 text-sm">₹{filters.minPrice.toLocaleString('en-IN')}</span>
                    <span className="text-amber-400/70 text-sm">₹{filters.maxPrice.toLocaleString('en-IN')}</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="100000"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({ ...filters, maxPrice: parseInt(e.target.value) })}
                    className="w-full h-2 bg-amber-900/40 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
            </div>
        </div>
    );
};

export default FilterSection;
