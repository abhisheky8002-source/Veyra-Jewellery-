/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Facebook, Youtube, ShieldAlert, Sparkles, Send, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onBookClick: (servicePreset?: string) => void;
}

export default function Footer({ onBookClick }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setIsSubscribed(true);
    setTimeout(() => {
      setIsSubscribed(false);
      setNewsletterEmail('');
    }, 4500);
  };

  const handleSmoothScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-luxury-black border-t border-white/5 pt-20 pb-8 text-gray-400 overflow-hidden">
      
      {/* Absolute decorative glow */}
      <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gold-950/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 border-b border-white/5 pb-16">
          
          {/* Column 1: Monogram & Bio */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex flex-col items-start leading-none group">
              <span className="font-serif-display text-2xl font-bold tracking-[0.25em] text-white">
                VEYRA
              </span>
              <span className="font-sans text-[10px] tracking-[0.45em] text-gold-400 font-light mt-0.5">
                JEWELLERY
              </span>
            </div>
            
            <p className="font-serif text-sm font-light leading-relaxed max-w-sm">
              "Crafted for Moments That Last Forever." Experience the ultimate heights of high fine jewelry craftsmanship, certified diamonds, and bespoke Indian heritage.
            </p>

            {/* Social profiles */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                title="Follow Veyra on Instagram"
                className="w-9 h-9 rounded-full bg-white/[0.02] border border-white/5 hover:border-gold-400 text-gray-300 hover:text-gold-400 flex items-center justify-center transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                title="Follow Veyra on Facebook"
                className="w-9 h-9 rounded-full bg-white/[0.02] border border-white/5 hover:border-gold-400 text-gray-300 hover:text-gold-400 flex items-center justify-center transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                title="Follow Veyra on YouTube"
                className="w-9 h-9 rounded-full bg-white/[0.02] border border-white/5 hover:border-gold-400 text-gray-300 hover:text-gold-400 flex items-center justify-center transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif-display text-xs text-white uppercase tracking-widest font-bold">
              Collections
            </h4>
            <div className="flex flex-col gap-2 text-xs font-sans">
              <button onClick={() => handleSmoothScroll('#collections')} className="text-left hover:text-gold-400 transition-colors uppercase tracking-wider">Diamond collection</button>
              <button onClick={() => handleSmoothScroll('#collections')} className="text-left hover:text-gold-400 transition-colors uppercase tracking-wider">Gold series</button>
              <button onClick={() => handleSmoothScroll('#collections')} className="text-left hover:text-gold-400 transition-colors uppercase tracking-wider">Bridal suiting</button>
              <button onClick={() => handleSmoothScroll('#collections')} className="text-left hover:text-gold-400 transition-colors uppercase tracking-wider">Bespoke custom</button>
            </div>
          </div>

          {/* Column 3: Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif-display text-xs text-white uppercase tracking-widest font-bold">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2 text-xs font-sans">
              <button onClick={() => handleSmoothScroll('#home')} className="text-left hover:text-gold-400 transition-colors uppercase tracking-wider">Home</button>
              <button onClick={() => handleSmoothScroll('#about-us')} className="text-left hover:text-gold-400 transition-colors uppercase tracking-wider">About Veyra</button>
              <button onClick={() => handleSmoothScroll('#testimonials')} className="text-left hover:text-gold-400 transition-colors uppercase tracking-wider">Testimonials</button>
              <button onClick={() => onBookClick()} className="text-left hover:text-gold-400 transition-colors uppercase tracking-wider">Book salon</button>
              <button onClick={() => handleSmoothScroll('#contact')} className="text-left hover:text-gold-400 transition-colors uppercase tracking-wider">Contact</button>
            </div>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif-display text-xs text-white uppercase tracking-widest font-bold flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-gold-400" /> Subscribe to the Chronicle
            </h4>
            <p className="text-xs font-serif leading-relaxed font-light">
              Register to receive premium private viewing invitations, new carat acquisitions bulletins, and custom styling lookbooks.
            </p>

            <AnimatePresence>
              {isSubscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-4 bg-gold-950/20 border border-gold-400/20 rounded-lg text-center"
                >
                  <CheckCircle2 className="h-5 w-5 text-gold-400 mx-auto mb-2" />
                  <p className="text-xs text-white font-bold">Subscribed Successfully</p>
                  <p className="text-[10px] text-gray-500 font-sans mt-0.5">Welcome to the exclusive circle.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubscribeSubmit} className="flex gap-2 relative">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="w-full bg-white/[0.02] border border-white/5 focus:border-gold-500 text-xs px-3.5 py-2.5 rounded text-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-gradient-to-r from-gold-600 to-gold-400 text-black font-semibold text-xs uppercase tracking-widest rounded flex items-center justify-center hover:brightness-105 cursor-pointer"
                  >
                    <Send className="h-3 w-3" />
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Lower row details */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono tracking-wider uppercase text-gray-600">
          <p>© 2026 VEYRA JEWELLERY. ALL INTERNATIONAL RIGHTS PRESERVED.</p>
          <div className="flex items-center gap-4">
            <span>linking road, bandra west, mumbai</span>
            <span>•</span>
            <span>GIA certified jeweler</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
