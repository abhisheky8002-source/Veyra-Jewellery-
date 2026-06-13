/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { COLLECTIONS } from '../data';
import { ArrowRight } from 'lucide-react';

interface CollectionsProps {
  onCollectionSelect: (category: 'Diamond' | 'Gold' | 'Bridal' | 'Signature') => void;
}

export default function Collections({ onCollectionSelect }: CollectionsProps) {
  const handleCollectionClick = (id: string) => {
    let categoryName: 'Diamond' | 'Gold' | 'Bridal' | 'Signature' = 'Diamond';
    if (id === 'gold') categoryName = 'Gold';
    if (id === 'bridal') categoryName = 'Bridal';
    if (id === 'signature') categoryName = 'Signature';

    onCollectionSelect(categoryName);

    // Scroll to products section
    const target = document.querySelector('#featured-products');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="collections"
      className="relative py-24 sm:py-32 bg-luxury-black overflow-hidden border-b border-white/[0.02]"
    >
      {/* Visual background lights */}
      <div className="absolute top-1/4 left-10 w-[300px] h-[300px] bg-gold-950/5 rounded-full blur-[80px]" />
      <div className="absolute bottom-1/4 right-10 w-[300px] h-[300px] bg-gold-950/5 rounded-full blur-[80px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-24">
          <span className="font-mono text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
            THE ATELIER ARCHIVE
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-white tracking-wider">
            Explore Curated Collections
          </h2>
          <div className="h-[1px] w-20 bg-gold-400 mx-auto mt-6" />
          <p className="text-sm text-gray-400 font-serif font-light tracking-wide mt-6 leading-relaxed">
            Delve into four pillars of artistic excellence, designed dynamically to bridge generations and amplify individual moments.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTIONS.map((col, index) => (
            <motion.div
              key={col.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative h-[450px] rounded-2xl overflow-hidden border border-white/5 cursor-pointer flex flex-col justify-end"
              onClick={() => handleCollectionClick(col.id)}
            >
              {/* Backing Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[1.2s] ease-out select-none"
                  referrerPolicy="no-referrer"
                />
                {/* Heavy solid elegant gradient block to black */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/75 to-transparent transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gold-950/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Box frame stroke */}
              <div className="absolute inset-4 border border-gold-400/20 group-hover:border-gold-400/40 rounded-xl transition-all duration-500 pointer-events-none z-10" />

              {/* Text content card */}
              <div className="relative z-20 p-8 flex flex-col items-start">
                <span className="font-mono text-gold-400 text-[10px] tracking-widest uppercase mb-1 font-bold">
                  {col.count} DESIGNS AVAILABLE
                </span>
                
                <h3 className="font-serif-display text-xl sm:text-2xl text-white tracking-wider group-hover:text-gold-200 transition-colors duration-300 mb-2">
                  {col.name}
                </h3>
                
                <p className="text-xs text-gray-300 font-sans tracking-wide leading-relaxed line-clamp-2 h-0 group-hover:h-8 opacity-0 group-hover:opacity-100 transition-all duration-500 overflow-hidden mb-4">
                  {col.description}
                </p>

                <div className="flex items-center gap-1 text-gold-400 font-mono text-[10px] tracking-widest uppercase mt-2 group-hover:text-gold-200 transition-colors">
                  <span>Explore Collection</span>
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-1.5 transition-transform duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
