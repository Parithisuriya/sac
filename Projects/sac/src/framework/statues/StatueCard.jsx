import React, { useState } from 'react';
import { FaStar, FaHeart } from "react-icons/fa";
import { MdWorkspacePremium } from "react-icons/md";

const StatueCard = ({ statue, onViewDetails }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="bg-[#0f0500]/80 rounded-2xl overflow-hidden border border-amber-900/30 transform transition-all duration-500 hover:scale-[1.03] hover:border-[rgb(253_230_138_/_0.3)] hover:shadow-2xl hover:shadow-amber-900/20"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="relative overflow-hidden">
                <img
                    src={statue.image}
                    alt={statue.name}
                    className="w-full h-64 object-cover transition-transform duration-700 ease-out"
                    style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}
                />
                <div className="absolute top-3 left-3 bg-[#3e1d0d]/90 text-[rgb(253_230_138_/_0.8)] px-3 py-1 rounded-full text-xs font-medium border border-amber-800/40">
                    {statue.material}
                </div>
                <button className="absolute top-3 right-3 bg-[#0f0500]/80 p-2 rounded-full border border-amber-800/30 hover:bg-amber-900/40 transition-colors">
                    <FaHeart className="text-amber-400" />
                </button>
                {statue.isPremium && (
                    <div className="absolute top-12 right-3 bg-gradient-to-r from-amber-600 to-amber-800 p-2 rounded-full shadow-md">
                        <MdWorkspacePremium className="text-white text-lg" />
                    </div>
                )}

                <div className={`absolute inset-0 bg-gradient-to-t from-[#0f0500]/90 to-transparent flex items-end justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="p-4 w-full">
                        <button
                            onClick={() => onViewDetails(statue)}
                            className="w-full bg-[rgb(253_230_138_/_0.85)] hover:bg-[rgb(253_230_138)] text-[#0f0500] py-2.5 rounded-xl font-medium transition-colors"
                        >
                            View Sacred Details
                        </button>
                    </div>
                </div>
            </div>

            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif font-bold text-[rgb(253_230_138_/_0.9)] text-lg leading-tight">{statue.name}</h3>
                    <div className="flex items-center bg-amber-900/30 px-2 py-1 rounded-lg border border-amber-800/20">
                        <FaStar className="text-amber-400 mr-1 text-sm" />
                        <span className="text-amber-200 font-medium text-sm">{statue.rating}</span>
                    </div>
                </div>

                <p className="text-white/60 text-sm mb-4 h-10 overflow-hidden leading-relaxed">{statue.description}</p>

                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-[rgb(253_230_138_/_0.9)] font-bold text-xl">₹{statue.price.toLocaleString('en-IN')}</p>
                        {statue.originalPrice && (
                            <p className="text-amber-600/60 line-through text-sm">₹{statue.originalPrice.toLocaleString('en-IN')}</p>
                        )}
                    </div>
                    <button
                        onClick={() => onViewDetails(statue)}
                        className="text-amber-400/80 hover:text-amber-300 text-sm font-medium transition-colors"
                    >
                        Enquire →
                    </button>
                </div>
            </div>
        </div>
    );
};

export default StatueCard;
