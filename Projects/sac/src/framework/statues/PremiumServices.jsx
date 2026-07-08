import React from 'react';
import { Link } from 'react-router-dom';
import { FaGem, FaPrayingHands, FaPaintBrush } from "react-icons/fa";

const PremiumServices = () => {
    return (
        <div className="mt-6 bg-gradient-to-br from-[#3e1d0d] to-[#1a0a03] rounded-2xl p-6 border border-[rgb(253_230_138_/_0.2)]">
            <h3 className="font-serif font-bold text-xl mb-4 text-[rgb(253_230_138_/_0.8)]">Premium Temple Services</h3>
            <ul className="space-y-3">
                <li className="flex items-center text-white/75 text-sm">
                    <FaGem className="mr-3 text-amber-400 flex-shrink-0" />
                    <span>24K Gold Plating &amp; Kemp Stone Setting</span>
                </li>
                <li className="flex items-center text-white/75 text-sm">
                    <FaPaintBrush className="mr-3 text-amber-400 flex-shrink-0" />
                    <span>Custom Kavasam &amp; Alankaram Design</span>
                </li>
                <li className="flex items-center text-white/75 text-sm">
                    <FaPrayingHands className="mr-3 text-amber-400 flex-shrink-0" />
                    <span>Prana Pratishta Coordination</span>
                </li>
            </ul>
            <Link
                to="/contact"
                className="mt-5 w-full block text-center bg-[rgb(253_230_138_/_0.85)] hover:bg-[rgb(253_230_138)] text-[#0f0500] py-2.5 rounded-xl font-medium transition-all hover:scale-[1.02]"
            >
                Commission Custom Work
            </Link>
        </div>
    );
};

export default PremiumServices;
