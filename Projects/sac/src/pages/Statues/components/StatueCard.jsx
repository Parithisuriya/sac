import React, { useState } from 'react';
import { FaStar, FaHeart, FaRegHeart, FaGem, FaRulerVertical, FaWeightHanging } from "react-icons/fa";

const StatueCard = ({ statue, onViewDetails }) => {
    const [isWishlisted, setIsWishlisted] = useState(false);

    return (
        <article className="luxe-card group relative overflow-hidden rounded-2xl">
            {/* Image */}
            <div className="relative h-72 overflow-hidden rounded-t-2xl">
                <img
                    src={statue.image}
                    alt={statue.name}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Dark vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" aria-hidden="true" />

                {/* Signature badge */}
                {statue.isPremium && (
                    <div className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full border border-gold-300/40 bg-ink/70 backdrop-blur px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-gold-200">
                        <FaGem className="text-gold-300 text-[10px]" aria-hidden="true" />
                        Signature
                    </div>
                )}

                {/* Wishlist */}
                <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                    className="absolute top-4 right-4 rounded-full border border-gold-300/20 bg-ink/70 backdrop-blur p-[15px] md:p-2.5 transition-all duration-300 hover:border-gold-300/50 hover:bg-gold-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                >
                    {isWishlisted
                        ? <FaHeart className="text-gold-300 text-sm" />
                        : <FaRegHeart className="text-gold-300/80 text-sm" />}
                </button>

                {/* Rating */}
                <div className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full border border-gold-300/15 bg-ink/70 backdrop-blur px-2.5 py-1.5 text-xs text-champagne">
                    <FaStar className="text-gold-300 text-[10px]" aria-hidden="true" />
                    {statue.rating}
                </div>
            </div>

            {/* Body */}
            <div className="p-6">
                <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-gold-300/80">
                    {statue.material} &middot; {statue.craft}
                </p>

                <h3 className="mb-3 font-serif text-xl font-semibold leading-snug text-ivory">
                    {statue.name}
                </h3>

                <p className="mb-5 text-sm font-light leading-relaxed text-ivory/65 line-clamp-2">
                    {statue.description}
                </p>

                {/* Craft specifications */}
                <div className="relative mb-5 flex flex-wrap md:flex-nowrap items-center gap-4 md:gap-5 pt-4 text-xs text-champagne/80">
                    <span className="hairline absolute top-0 left-0 w-full opacity-60" aria-hidden="true" />
                    <span className="flex items-center gap-1.5">
                        <FaRulerVertical className="text-gold-400" aria-hidden="true" />
                        {statue.details.height}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <FaWeightHanging className="text-gold-400" aria-hidden="true" />
                        {statue.details.weight}
                    </span>
                    {statue.details.inStock && (
                        <span className="ml-auto uppercase tracking-[0.2em] text-[10px] text-gold-200">
                            Available
                        </span>
                    )}
                </div>

                {/* CTA */}
                <button
                    onClick={() => onViewDetails(statue)}
                    className="w-full rounded-full border border-gold-300/30 py-3.5 text-xs uppercase tracking-[0.25em] font-semibold text-champagne backdrop-blur transition-all duration-300 hover:bg-gold-300/10 hover:border-gold-300/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300/60"
                >
                    View Craftsmanship
                </button>
            </div>
        </article>
    );
};

export default StatueCard;
