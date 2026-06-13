/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Hammer, Landmark, ShieldAlert, Sparkles, UserCheck } from 'lucide-react';

export default function AboutSection() {
  return (
    <section
      id="about-us"
      className="relative py-24 sm:py-32 bg-luxury-charcoal overflow-hidden border-b border-white/[0.02]"
    >
      {/* Absolute elegant gold background circles */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold-950/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold-950/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Asymmetrical Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Column 1: Image Showcase */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden border border-gold-400/20 shadow-2xl shadow-black/80"
            >
              {/* Premium Image of Jewellery Master Craftsman */}
              <img
                src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=1200"
                alt="Veyra Craftsman crafting gold earrings"
                className="w-full h-[550px] object-cover object-center hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              {/* Elegant dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />

              {/* Float Stamp badge inside image */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-panel border border-gold-400/20">
                <p className="font-mono text-gold-400 text-[10px] tracking-widest uppercase mb-1">MUMBAI WORKSHOP</p>
                <p className="font-serif text-white text-xs leading-relaxed italic">
                  "Every hammer strike is coordinated with severe patience, carving soul into raw gold."
                </p>
              </div>
            </motion.div>

            {/* Overlapping gold floating trim ring */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-gold-400/30 rounded-tl-2xl hidden sm:block pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b border-r border-gold-400/30 rounded-br-2xl hidden sm:block pointer-events-none" />
          </div>

          {/* Column 2: Compelling Text Story */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="font-mono text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
              OUR HERITAGE BRAND
            </span>
            
            <h2 className="font-serif-display text-3xl sm:text-5xl text-white tracking-wider leading-tight mb-8">
              Craftsmanship Passed<br />
              <span className="text-gold-400">Through Generations</span>
            </h2>

            <div className="space-y-6 text-sm sm:text-base text-gray-300 font-serif font-light leading-relaxed">
              <p>
                Deep in the heart of Mumbai, Veyra Jewellery began as a humble atelier singular in its goal: to realize the eternal nature of the cosmos' most perfect gemstones. Over decades, our studio grew into a sanctuary of high artistic order, where modern vision respects absolute classic perfection.
              </p>
              <p className="font-sans font-light text-sm text-gray-400 leading-relaxed">
                Our master artisans are third-generation creators, possessing skills that cannot be learned in standard institutions—they are passed down through breathing, watching, and touching. Every piece we craft undergo up to 100 separate precision checks, marrying antique hand-guided filigree styles with laser-perfect modern mounting technologies.
              </p>
            </div>

            {/* Curated Brand Bullet points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10 border-t border-white/5 pt-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 text-gold-400 mt-1">
                  <Hammer className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif-display text-sm text-white font-semibold tracking-wider mb-1.5">
                    Master Artisans
                  </h4>
                  <p className="text-xs text-gray-400 leading-normal font-sans font-light">
                    Over 10,000 hours dedicated by certified goldsmiths on each signature series.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 text-gold-400 mt-1">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif-display text-sm text-white font-semibold tracking-wider mb-1.5">
                    Ethical Raw Treasures
                  </h4>
                  <p className="text-xs text-gray-400 leading-normal font-sans font-light">
                    Every diamond undergoes the Kimberley Process, ensuring conflict-free origin.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 text-gold-400 mt-1">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif-display text-sm text-white font-semibold tracking-wider mb-1.5">
                    Personalized Consulting
                  </h4>
                  <p className="text-xs text-gray-400 leading-normal font-sans font-light">
                    A completely private showroom reservation, matching bespoke gemstones to your personal legacy.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 text-gold-400 mt-1">
                  <Landmark className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-serif-display text-sm text-white font-semibold tracking-wider mb-1.5">
                    Luxury Presentation
                  </h4>
                  <p className="text-xs text-gray-400 leading-normal font-sans font-light">
                    Individually documented valuations and security certificates nestled in heavy hand-lacquered drawers.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick stats panel */}
            <div className="mt-12 flex flex-row items-center gap-10 border-t border-white/5 pt-8">
              <div>
                <span className="font-serif-display text-3xl sm:text-4xl text-gold-400 font-bold tracking-wide">35+</span>
                <span className="font-sans text-[10px] tracking-widest text-gray-400 uppercase block mt-1">Years of Heritage</span>
              </div>
              <div className="h-8 w-[1px] bg-white/10" />
              <div>
                <span className="font-serif-display text-3xl sm:text-4xl text-gold-400 font-bold tracking-wide">12K+</span>
                <span className="font-sans text-[10px] tracking-widest text-gray-400 uppercase block mt-1">Bespoke Heirlooms</span>
              </div>
              <div className="h-8 w-[1px] bg-white/10" />
              <div>
                <span className="font-serif-display text-3xl sm:text-4xl text-gold-400 font-bold tracking-wide">100%</span>
                <span className="font-sans text-[10px] tracking-widest text-gray-400 uppercase block mt-1">Certified Origin</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
