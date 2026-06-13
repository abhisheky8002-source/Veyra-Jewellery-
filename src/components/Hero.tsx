/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowDown, MessageCircle, Calendar, Sparkles, Award, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onBookClick: (servicePreset?: string) => void;
}

export default function Hero({ onBookClick }: HeroProps) {
  const handleScrollDown = () => {
    const nextSection = document.querySelector('#trust-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppChat = () => {
    const text = 'Hello Veyra Jewellery, I would like to know more about your jewelry collections.';
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(text)}`, '_blank');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-luxury-black"
    >
      {/* Background Image Panel with Linear Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=85&w=1920"
          alt="Bespoke Veyra Diamond Ring Close-up"
          className="w-full h-full object-cover object-center opacity-45 scale-105 animate-[spin_240s_linear_infinite]"
          referrerPolicy="no-referrer"
        />
        {/* Soft, rich, vignette ambient gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/75 to-luxury-black/60" />
        <div className="absolute inset-y-0 right-0 w-full md:w-1/2 bg-gradient-to-l from-luxury-black/30 via-transparent to-transparent" />
      </div>

      {/* Hero Outer Border / Gold framing accent */}
      <div className="absolute inset-6 pointer-events-none border border-gold-500/10 z-10 rounded-2xl hidden md:block" />

      {/* Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 flex flex-col justify-between min-h-[90vh]">
        
        {/* Empty spacer for flex-between */}
        <div className="hidden md:block h-10" />

        {/* Main Title Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl text-center md:text-left md:mt-12"
        >
          {/* Tagline Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-950/45 border border-gold-500/20 mb-6"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold-400" />
            <span className="font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-gold-200">
              Bespoke Jewellery Boutique
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-wide text-white leading-tight gold-text-glow"
          >
            Timeless Elegance.<br />
            <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 bg-clip-text text-transparent">
              Modern Luxury.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-base sm:text-lg text-gray-300 font-serif font-light tracking-wide leading-relaxed max-w-2xl"
          >
            Discover handcrafted jewelry designed to celebrate life's most meaningful moments. Crafted for moments that last forever.
          </motion.p>

          {/* Call To Actions */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
          >
            <button
              onClick={() => onBookClick('Exclusive Premium Showroom Consultancy')}
              id="hero-cta-book-consult"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-gold-700 via-gold-500 to-gold-400 text-black hover:brightness-110 font-sans font-semibold text-xs uppercase tracking-[0.2em] rounded-lg shadow-xl shadow-gold-900/15 transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
            >
              <Calendar className="h-4 w-4" /> Book Consultation
            </button>
            <button
              onClick={handleWhatsAppChat}
              id="hero-cta-whatsapp"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-gold-500/30 hover:border-gold-400 text-gold-300 hover:text-white hover:bg-gold-500/5 font-sans font-medium text-xs uppercase tracking-[0.2em] rounded-lg transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
            >
              <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
            </button>
          </motion.div>
        </motion.div>

        {/* Footer info/scroll element */}
        <div className="mt-16 md:mt-24 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5 pt-8 z-10">
          
          {/* Quick miniature trust badges */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 lg:gap-10">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-gold-400" />
              <div className="text-left">
                <p className="text-[10px] font-mono tracking-widest text-white uppercase font-bold">CERTIFIED DIAMONDS</p>
                <p className="text-[9px] text-gray-400 font-sans tracking-wider">100% GIA & IGI Graded</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-gold-400" />
              <div className="text-left">
                <p className="text-[10px] font-mono tracking-widest text-white uppercase font-bold">HALLMARKED GOLD</p>
                <p className="text-[9px] text-gray-400 font-sans tracking-wider">BIS 916 Pure Guarantee</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-5 w-5 text-gold-400" />
              <div className="text-left">
                <p className="text-[10px] font-mono tracking-widest text-white uppercase font-bold">LIFETIME CARE</p>
                <p className="text-[9px] text-gray-400 font-sans tracking-wider">Complimentary Restoration</p>
              </div>
            </div>
          </div>

          {/* Smooth scroll indicator */}
          <button
            onClick={handleScrollDown}
            id="scroll-indicator"
            className="flex items-center gap-2.5 text-gray-400 hover:text-gold-400 font-sans text-[10px] tracking-[0.3em] uppercase transition-colors duration-300 animate-bounce group"
          >
            <span>DISCOVER MORE</span>
            <ArrowDown className="h-3.5 w-3.5 text-gold-400 group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
