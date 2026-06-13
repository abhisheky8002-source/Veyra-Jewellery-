/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from '../data';
import { Product } from '../types';
import { MessageSquare, Eye, X, Shield, Star, Sparkles, Send, CheckCircle2 } from 'lucide-react';

interface FeaturedProductsProps {
  onBookClick: (servicePreset?: string) => void;
  activeFilterPreset?: 'Diamond' | 'Gold' | 'Bridal' | 'Signature' | 'All';
  setActiveFilterPreset?: (filter: 'Diamond' | 'Gold' | 'Bridal' | 'Signature' | 'All') => void;
}

export default function FeaturedProducts({
  onBookClick,
  activeFilterPreset = 'All',
  setActiveFilterPreset,
}: FeaturedProductsProps) {
  const [localFilter, setLocalFilter] = useState<'Diamond' | 'Gold' | 'Bridal' | 'Signature' | 'All'>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Custom inquiry form state inside quick view
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync state between parent tab trigger & local
  const currentFilter = setActiveFilterPreset ? activeFilterPreset : localFilter;
  const setFilterState = (val: 'Diamond' | 'Gold' | 'Bridal' | 'Signature' | 'All') => {
    if (setActiveFilterPreset) {
      setActiveFilterPreset(val);
    } else {
      setLocalFilter(val);
    }
  };

  const filteredProducts = currentFilter === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === currentFilter);

  const handleWhatsAppEnquiry = (product: Product) => {
    const text = `Hello Veyra Jewellery, I would like to enquire about the "${product.name}" (${product.category} Collection).
Price: ${product.displayPrice}
Metal: ${product.metal}
Could you please share availability and customization options?`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(text)}`, '_blank');
  };

  const submitQuickInquiry = (e: React.FormEvent, product: Product) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryPhone.trim()) return;

    // Simulate luxury API inquiry submit
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setInquiryName('');
      setInquiryPhone('');
      setInquiryMessage('');
      setSelectedProduct(null);
    }, 4000);
  };

  return (
    <section
      id="featured-products"
      className="relative py-24 sm:py-32 bg-luxury-charcoal"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
            THE SIGNATURE SHOWROOM
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-white tracking-wider">
            Featured Masterpieces
          </h2>
          <div className="h-[1px] w-20 bg-gold-400 mx-auto mt-6" />
          <p className="text-sm text-gray-400 font-serif font-light tracking-wide mt-6">
            Hand-curated, internationally certified jewelry pieces available for direct customization. Select an heirloom for high-fidelity specification details.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-16">
          {(['All', 'Diamond', 'Gold', 'Bridal', 'Signature'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilterState(tab)}
              id={`tab-filter-${tab.toLowerCase()}`}
              className={`py-2 px-6 rounded-full font-sans text-[11px] font-bold uppercase tracking-widest transition-all duration-300 pointer-events-auto cursor-pointer ${
                currentFilter === tab
                  ? 'bg-gold-500 text-black border border-gold-500 hover:shadow-lg hover:shadow-gold-500/15'
                  : 'bg-white/[0.02] text-gray-400 hover:text-white border border-white/5 hover:border-white/10'
              }`}
            >
              {tab} {tab !== 'All' ? 'Collection' : ''}
            </button>
          ))}
        </div>

        {/* Live Grid Layout */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative flex flex-col justify-between bg-luxury-black/40 rounded-2xl border border-white/5 p-4 hover:border-gold-500/25 transition-all duration-500 hover:shadow-2xl hover:shadow-gold-950/5 h-full"
              >
                {/* Product Image Box */}
                <div className="relative rounded-xl overflow-hidden aspect-square border border-white/5 bg-luxury-black mb-5">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[1s] ease-out select-none"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle Elegant Glow */}
                  <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

                  {/* Corner Collection Label */}
                  <span className="absolute top-3 left-3 bg-luxury-black/80 backdrop-blur border border-gold-400/20 text-gold-300 font-mono text-[9px] uppercase tracking-widest py-1 px-2.5 rounded-full">
                    {product.category}
                  </span>

                  {/* Floating Action Button Hub (Trigger Quick View on Hover) */}
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="p-3 bg-white text-black hover:bg-gold-400 hover:text-black rounded-full transition-colors duration-300 flex items-center justify-center cursor-pointer shadow-lg"
                      title="Quick View Specifications"
                    >
                      <Eye className="h-4.5 w-4.5" />
                    </button>
                    <button
                      onClick={() => handleWhatsAppEnquiry(product)}
                      className="p-3 bg-gold-500 text-black hover:bg-gold-400 rounded-full transition-colors duration-300 flex items-center justify-center cursor-pointer shadow-lg"
                      title="Enquire on WhatsApp"
                    >
                      <MessageSquare className="h-4.5 w-4.5" />
                    </button>
                  </div>
                </div>

                {/* Text Content */}
                <div className="flex-grow flex flex-col justify-between">
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-mono text-gold-500/80 text-[10px] uppercase tracking-widest">
                        {product.metal}
                      </span>
                      {product.certificate && (
                        <span className="font-sans text-gray-500 text-[9px] tracking-wide italic flex items-center gap-0.5">
                          <Shield className="h-2.5 w-2.5 text-gold-500" /> Cert. Available
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-lg text-white font-medium tracking-wide group-hover:text-gold-400 transition-colors duration-300 line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-gray-400 font-sans text-xs font-light tracking-wide line-clamp-2 mt-1.5 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.04] flex items-center justify-between mt-auto">
                    <div>
                      <p className="text-[10px] font-mono text-gray-500 tracking-wider">INDICATIVE VALUATION</p>
                      <span className="font-serif text-lg font-semibold text-white group-hover:text-gold-100 transition-colors">
                        {product.displayPrice}
                      </span>
                    </div>

                    <button
                      onClick={() => handleWhatsAppEnquiry(product)}
                      className="px-4 py-2 bg-white/[0.02] border border-gold-500/20 group-hover:bg-gold-500 group-hover:text-black hover:border-gold-400 text-gold-400 font-sans font-bold text-[10px] uppercase tracking-wider rounded-lg transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
                    >
                      <MessageSquare className="h-3 w-3" /> Enquiry
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* QUICK VIEW SPECIFICATION MODAL OVERLAY */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl bg-luxury-charcoal rounded-2xl border border-gold-400/20 overflow-hidden shadow-2xl z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gold-400 bg-black/40 rounded-full border border-white/5 transition-all z-20"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Large Product Image Column */}
                <div className="md:col-span-5 relative bg-black flex items-center justify-center h-[300px] md:h-full">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25" />
                  
                  <div className="absolute bottom-6 left-6">
                    <span className="font-mono text-gold-400 text-[10px] tracking-widest uppercase block mb-1">VEYRA ATELIER REFERENCE</span>
                    <h4 className="font-serif text-2xl text-white font-bold leading-none">{selectedProduct.name}</h4>
                  </div>
                </div>

                {/* Specifications & Inquiry Column */}
                <div className="md:col-span-7 p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
                  <div className="flex items-center gap-1.5 text-xs text-gold-400 font-mono uppercase tracking-widest mb-2">
                    <Sparkles className="h-3.5 w-3.5" /> Luxury Specsheet • {selectedProduct.category} Collection
                  </div>

                  <h3 className="font-serif-display text-2xl sm:text-3xl text-white tracking-wide mb-1">
                    Technical Specifications
                  </h3>
                  <div className="h-[1px] w-12 bg-gold-400 mt-2 mb-6" />

                  {/* Spec list */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 border-b border-white/5 pb-6 mb-6">
                    <div>
                      <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Base Metal Composition</p>
                      <p className="text-sm font-sans text-white font-semibold mt-1">{selectedProduct.metal}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Main Gemstone Class</p>
                      <p className="text-sm font-sans text-white font-semibold mt-1">{selectedProduct.gemstone}</p>
                    </div>
                    {selectedProduct.carat && (
                      <div>
                        <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Carat Weight & Grading</p>
                        <p className="text-sm font-sans text-white font-semibold mt-1">{selectedProduct.carat}</p>
                      </div>
                    )}
                    {selectedProduct.certificate && (
                      <div>
                        <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Laboratory Certification</p>
                        <p className="text-sm font-sans text-gold-300 font-semibold mt-1 flex items-center gap-1">
                          <Star className="h-3 w-3 text-gold-400" /> {selectedProduct.certificate}
                        </p>
                      </div>
                    )}
                    {selectedProduct.purity && (
                      <div>
                        <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Hallmark Authenticity</p>
                        <p className="text-sm font-sans text-gold-300 font-semibold mt-1 flex items-center gap-1">
                          <Shield className="h-3 w-3 text-gold-400" /> {selectedProduct.purity}
                        </p>
                      </div>
                    )}
                    <div>
                      <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Pricing Valuation Style</p>
                      <p className="text-sm font-sans text-white font-semibold mt-1">{selectedProduct.displayPrice} indic.</p>
                    </div>
                  </div>

                  {/* Interactive Consultation or WhatsApp */}
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-6 bg-gold-950/20 border border-gold-400/30 rounded-xl text-center"
                    >
                      <CheckCircle2 className="h-8 w-8 text-gold-400 mx-auto mb-3 animate-bounce" />
                      <h4 className="font-serif text-lg text-white font-bold">Inquiry Transmitted Successfully</h4>
                      <p className="text-xs text-gray-300 font-sans mt-1.5 max-w-sm mx-auto leading-relaxed">
                        A dedicated boutique representative will reach you within 2 business hours. Enjoy private access.
                      </p>
                    </motion.div>
                  ) : (
                    <div>
                      <p className="text-xs text-gray-400 mb-4 font-sans leading-relaxed">
                        Interested in customizing this masterwork? Submit standard details below or jump directly to security-lined chat.
                      </p>

                      <form onSubmit={(e) => submitQuickInquiry(e, selectedProduct)} className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            required
                            value={inquiryName}
                            onChange={(e) => setInquiryName(e.target.value)}
                            placeholder="Your Name"
                            className="bg-black/40 border border-white/5 focus:border-gold-500 pl-4 pr-4 py-2 text-xs text-white rounded-lg focus:outline-none focus:ring-0 transition-colors"
                          />
                          <input
                            type="tel"
                            required
                            value={inquiryPhone}
                            onChange={(e) => setInquiryPhone(e.target.value)}
                            placeholder="Your Contact Phone"
                            className="bg-black/40 border border-white/5 focus:border-gold-500 pl-4 pr-4 py-2 text-xs text-white rounded-lg focus:outline-none focus:ring-0 transition-colors"
                          />
                        </div>
                        <input
                          type="text"
                          value={inquiryMessage}
                          onChange={(e) => setInquiryMessage(e.target.value)}
                          placeholder="Your questions (e.g. Can I get this set in Platinum 950?)"
                          className="w-full bg-black/40 border border-white/5 focus:border-gold-500 pl-4 pr-4 py-2 text-xs text-white rounded-lg focus:outline-none focus:ring-0 transition-colors"
                        />

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center gap-3 pt-3">
                          <button
                            type="submit"
                            className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-gold-600 to-gold-400 text-black font-semibold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-1.5 hover:brightness-110 cursor-pointer"
                          >
                            <Send className="h-3 w-3" /> Submit Enquiry
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedProduct(null);
                              onBookClick(`Consultation for ${selectedProduct.name}`);
                            }}
                            className="w-full sm:w-auto px-5 py-2.5 border border-white/10 text-white font-sans text-xs font-semibold uppercase tracking-widest rounded-lg hover:bg-white/5 hover:text-gold-300 transition-all flex items-center justify-center gap-1 text-center cursor-pointer"
                          >
                            Book Salon view
                          </button>
                          <button
                            type="button"
                            onClick={() => handleWhatsAppEnquiry(selectedProduct)}
                            className="w-full sm:w-auto px-5 py-2.5 bg-green-600 hover:bg-green-500 text-white font-sans text-xs font-semibold uppercase tracking-widest rounded-lg transition-all flex items-center justify-center gap-1 text-center cursor-pointer"
                          >
                            <MessageSquare className="h-3 w-3" /> WhatsApp Chat
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
