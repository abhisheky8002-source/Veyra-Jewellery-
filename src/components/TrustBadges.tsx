/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Award, ShieldCheck, Heart, Sparkles, Lock, Gift } from 'lucide-react';
import { TRUST_FACTORS } from '../data';

// Map icon name string to Lucide JSX Component
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Award,
  ShieldCheck,
  Heart,
  Sparkles,
  Lock,
  Gift,
};

export default function TrustBadges() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="trust-section"
      className="relative py-24 sm:py-32 bg-luxury-black border-y border-white/[0.03] overflow-hidden"
    >
      {/* Decorative gold background gradient orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-950/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <span className="font-mono text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
            THE VEYRA STANDARDS
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-white tracking-wider">
            Uncompromising Excellence in Every Detail
          </h2>
          <div className="h-[1px] w-20 bg-gold-400 mx-auto mt-6" />
        </div>

        {/* Dynamic Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {TRUST_FACTORS.map((factor) => {
            const IconComponent = ICON_MAP[factor.iconName] || Award;
            return (
              <motion.div
                key={factor.id}
                variants={itemVariants}
                id={`trust-card-${factor.id}`}
                className="group relative p-8 rounded-2xl bg-white/[0.01] hover:bg-white/[0.02] border border-white/5 hover:border-gold-500/20 transition-all duration-500 hover:shadow-xl hover:shadow-gold-950/5 flex flex-col items-start"
              >
                {/* Background overlay glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold-950/0 via-transparent to-gold-950/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Animated icon frame */}
                <div className="p-3.5 rounded-xl bg-gold-950/25 border border-gold-500/15 group-hover:border-gold-400/40 text-gold-400 group-hover:text-gold-300 transition-all duration-300 mb-6">
                  <IconComponent className="h-6 w-6" />
                </div>

                {/* Info titles */}
                <h3 className="font-serif-display text-lg text-white font-semibold tracking-wider mb-3 group-hover:text-gold-400 transition-colors duration-300">
                  {factor.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed font-sans font-light">
                  {factor.description}
                </p>

                {/* Subtle bottom line transition */}
                <div className="absolute bottom-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-gold-400/0 to-transparent group-hover:via-gold-400/30 transition-all duration-500" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
