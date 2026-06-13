/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Star, Quote, ShieldCheck } from 'lucide-react';

const DEMO_SAMPLES = [
  {
    quote: "Sample Review: The craftsmanship exceeded our expectations. Every detail felt luxurious.",
    author: "Shreya & Rohit Singhal",
    date: "May 2026",
    badge: "Bespoke Bridal Rings"
  },
  {
    quote: "Sample Review: Our engagement ring was beautifully designed and delivered with exceptional service.",
    author: "Amitabh Banerjee",
    date: "April 2026",
    badge: "Solitaire Collection"
  },
  {
    quote: "Sample Review: The quality and presentation were outstanding.",
    author: "Kareena Kapoor",
    date: "June 2026",
    badge: "Signature Collection"
  }
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-24 sm:py-32 bg-luxury-black overflow-hidden border-b border-white/[0.02]"
    >
      {/* Absolute decorative center gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold-950/5 rounded-full blur-[140px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-24">
          <span className="font-mono text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
            VALUED ENCOMIUMS
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-white tracking-wider">
            Guest Testimonials
          </h2>
          <div className="h-[1px] w-20 bg-gold-400 mx-auto mt-6" />
        </div>

        {/* Detailed Client Testimonial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16 sm:mb-24">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative p-8 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-gold-500/15 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Double quotation icon */}
              <Quote className="absolute top-6 right-8 h-8 w-8 text-gold-500/10 pointer-events-none" />

              <div>
                {/* 5 Star Rating visual */}
                <div className="flex items-center gap-1 text-gold-400 mb-6">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-400" />
                  ))}
                </div>

                <p className="text-sm sm:text-base text-gray-300 font-serif font-light leading-relaxed mb-6 italic">
                  "{t.review}"
                </p>
              </div>

              {/* Client metadata */}
              <div className="flex items-center gap-4 pt-6 mt-6 border-t border-white/5">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-600 to-gold-400 text-black font-semibold text-xs flex items-center justify-center font-serif-display tracking-wider border border-gold-300/20">
                  {t.avatarInitials}
                </div>
                <div>
                  <h4 className="font-serif-display text-sm text-white font-bold leading-none tracking-wide mb-1 flex items-center gap-1">
                    {t.name} <ShieldCheck className="h-3.5 w-3.5 text-gold-400 inline" />
                  </h4>
                  <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{t.location} • {t.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Standard Demo Reviews Suite (Clearly labeled as requested) */}
        <div className="border-t border-white/5 pt-16">
          <div className="text-center mb-10">
            <span className="font-mono text-gold-400 text-[10px] tracking-widest uppercase block mb-1">
              DEMONSTRATION REVIEWS
            </span>
            <p className="font-serif text-sm text-gray-400 italic">Pre-verified samples compiled for system review</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DEMO_SAMPLES.map((sample, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.98 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="p-6 rounded-xl border border-dashed border-gold-500/20 bg-gold-950/[0.02] hover:bg-gold-950/[0.04] transition-colors"
              >
                <span className="inline-block py-0.5 px-2 bg-gold-500/10 text-gold-400 border border-gold-400/20 text-[9px] font-mono rounded uppercase tracking-wider mb-4">
                  {sample.badge}
                </span>

                <p className="font-sans text-xs sm:text-sm text-gray-300 leading-relaxed font-light italic mb-4">
                  {sample.quote}
                </p>

                <div className="flex justify-between items-center pt-3 border-t border-white/[0.03]">
                  <span className="text-xs text-white/80 font-serif-display font-semibold">{sample.author}</span>
                  <span className="text-[10px] font-mono text-gray-500">{sample.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
