import React from 'react';
import { FaStar, FaHeart, FaShoppingCart, FaWhatsapp, FaPhoneAlt, FaTimes } from "react-icons/fa";
import { MdOutlineZoomOutMap } from "react-icons/md";

const StatueDetailModal = ({ statue, isOpen, onClose }) => {
    if (!isOpen || !statue) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-amber-50 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-10 bg-white/90 p-2 rounded-full shadow-md hover:bg-amber-100 transition-colors"
                    >
                        <FaTimes className="text-amber-800" />
                    </button>

                    <div className="grid md:grid-cols-2 gap-6 p-6">
                        <div className="relative">
                            <img
                                src={statue.image}
                                alt={statue.name}
                                className="w-full h-96 object-cover rounded-xl shadow-lg"
                            />
                            <button className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-full shadow-md hover:bg-amber-100 transition-colors">
                                <MdOutlineZoomOutMap className="text-amber-700" />
                            </button>
                        </div>

                        <div>
                            <div className="flex justify-between items-start mb-4">
                                <h2 className="font-serif font-bold text-amber-900 text-2xl">{statue.name}</h2>
                                <div className="flex items-center bg-amber-100 px-2 py-1 rounded">
                                    <FaStar className="text-amber-500 mr-1" />
                                    <span className="text-amber-800 font-medium">{statue.rating}</span>
                                </div>
                            </div>

                            <div className="mb-4">
                                <span className="bg-amber-700 text-amber-50 px-3 py-1 rounded-full text-xs font-semibold inline-block mb-3">
                                    {statue.material}
                                </span>
                            </div>

                            <p className="text-amber-700 mb-6">{statue.fullDescription}</p>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-amber-100 p-3 rounded-lg">
                                    <p className="text-amber-600 text-sm">Height</p>
                                    <p className="font-semibold text-amber-900">{statue.details.height}</p>
                                </div>
                                <div className="bg-amber-100 p-3 rounded-lg">
                                    <p className="text-amber-600 text-sm">Weight</p>
                                    <p className="font-semibold text-amber-900">{statue.details.weight}</p>
                                </div>
                                <div className="bg-amber-100 p-3 rounded-lg">
                                    <p className="text-amber-600 text-sm">Delivery Time</p>
                                    <p className="font-semibold text-amber-900">{statue.details.deliveryTime}</p>
                                </div>
                                <div className="bg-amber-100 p-3 rounded-lg">
                                    <p className="text-amber-600 text-sm">In Stock</p>
                                    <p className="font-semibold text-amber-900">{statue.details.inStock ? 'Yes' : 'No'}</p>
                                </div>
                            </div>

                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <p className="text-amber-900 font-bold text-2xl">₹{statue.price.toLocaleString('en-IN')}</p>
                                    {statue.originalPrice && (
                                        <p className="text-amber-600 line-through text-sm">₹{statue.originalPrice.toLocaleString('en-IN')}</p>
                                    )}
                                </div>

                                <div className="flex space-x-2">
                                    <button className="bg-white border border-amber-600 text-amber-600 px-4 py-2 rounded-lg font-medium hover:bg-amber-50 transition-colors flex items-center">
                                        <FaHeart className="mr-2" /> Save
                                    </button>
                                    <button className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center">
                                        <FaShoppingCart className="mr-2" /> Add to Cart
                                    </button>
                                </div>
                            </div>

                            <div className="flex space-x-3">
                                <a
                                    href="https://wa.me/919994753323"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center"
                                >
                                    <FaWhatsapp className="mr-2 text-lg" /> Enquire on WhatsApp
                                </a>
                                <a
                                    href="tel:+919994753323"
                                    className="flex-1 bg-amber-800 hover:bg-amber-900 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center"
                                >
                                    <FaPhoneAlt className="mr-2" /> Call Now
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatueDetailModal;