/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Landmark, Compass, Hammer, Gift, Sparkles, MessageCircle, Send } from 'lucide-react';

const CUSTOM_STEPS = [
  {
    step: '01',
    title: 'Consultation',
    description: 'Collaborate face-to-face with our design director to select certified stones and draft raw silhouettes.',
    icon: Compass,
  },
  {
    step: '02',
    title: 'Concept Design',
    description: 'Review digital 3D CAD architectural models and liquid gouache hand-sketches for proportional adjustments.',
    icon: Landmark,
  },
  {
    step: '03',
    title: 'Craftsmanship',
    description: 'Our house master metalsmiths cast, assemble, claw-set, and polish your precious elements entirely by hand.',
    icon: Hammer,
  },
  {
    step: '04',
    title: 'Final Delivery',
    description: 'Receive your unique heirloom in a suede-lined lacquer chest alongside GIA grading reports and valuation deeds.',
    icon: Gift,
  },
];

const METALS = [
  { name: 'Platinum 950', display: 'Pure Platinum 950', color: 'bg-slate-300' },
  { name: '18K White Gold', display: '18K Brilliant White Gold', color: 'bg-slate-100' },
  { name: '18K Yellow Gold', display: '18K Classic Warm Gold', color: 'bg-amber-100' },
  { name: '18K Rose Gold', display: '18K Romantic Blush Gold', color: 'bg-red-100' },
];

const SHAPES = [
  { name: 'Round', icon: '💎', description: 'Brilliant Round' },
  { name: 'Princess', icon: '⏹️', description: 'Princess Square' },
  { name: 'Oval', icon: '🥚', description: 'Elegant Oval' },
  { name: 'Emerald', icon: '▮', description: 'Vintage Emerald' },
  { name: 'Pear', icon: '💧', description: 'Graceful Pear' },
];

const CARATS = ['1.0 Carat', '1.5 Carat', '2.0 Carat', '2.5 Carat', '3.0+ Carat'];

export default function CustomJewelry() {
  const [selectedMetal, setSelectedMetal] = useState(METALS[0].name);
  const [selectedShape, setSelectedShape] = useState(SHAPES[0].name);
  const [selectedCarat, setSelectedCarat] = useState(CARATS[1]);

  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const getBespokeWhatsAppLink = () => {
    const text = `Hello Veyra Jewellery, I would like to consult on designing a bespoke dream jewelry piece:
Metal: ${selectedMetal}
Gemstone Cut: ${selectedShape}
Carat Sizing: ${selectedCarat}
Name: ${userName || 'Valued Guest'}
Contact: ${userPhone || ''}`;
    return `https://wa.me/919876543210?text=${encodeURIComponent(text)}`;
  };

  const handleBespokeQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userPhone.trim()) return;

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setUserName('');
      setUserPhone('');
    }, 4000);
  };

  return (
    <section
      id="custom-design"
      className="relative py-24 sm:py-32 bg-luxury-black overflow-hidden border-b border-white/[0.02]"
    >
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-gold-950/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-24">
          <span className="font-mono text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
            BESPOKE CREATION METRIC
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-white tracking-wider">
            Design Your Dream Piece
          </h2>
          <div className="h-[1px] w-20 bg-gold-400 mx-auto mt-6" />
          <p className="text-sm text-gray-400 font-serif font-light tracking-wide mt-6 leading-relaxed">
            Co-create a masterpiece together. Follow our four-step master process, or interact with our virtual design generator below to orchestrate your unique parameters instantly.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24 sm:mb-32">
          {CUSTOM_STEPS.map((stepItem, index) => {
            const StepIcon = stepItem.icon;
            return (
              <motion.div
                key={stepItem.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative p-8 rounded-2xl bg-white/[0.01] border border-white/5 flex flex-col items-start hover:border-gold-500/10 transition-colors"
              >
                <div className="absolute top-6 right-6 font-serif-display text-3xl font-bold tracking-widest text-gold-950/60 font-sans">
                  {stepItem.step}
                </div>

                <div className="p-3 bg-gold-950/20 border border-gold-500/15 rounded-xl text-gold-400 mb-6">
                  <StepIcon className="h-5 w-5" />
                </div>

                <h3 className="font-serif-display text-lg text-white font-semibold tracking-wider mb-2.5">
                  {stepItem.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed">
                  {stepItem.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Configurator block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          
          {/* Column 1: Configurator fields */}
          <div className="lg:col-span-7 rounded-2xl bg-white/[0.02] border border-white/5 p-6 sm:p-10">
            <div className="flex items-center gap-1.5 text-xs text-gold-400 font-mono uppercase tracking-widest mb-3">
              <Sparkles className="h-4 w-4" /> virtual design studio
            </div>
            <h3 className="font-serif-display text-2xl text-white tracking-wide mb-6">
              Bespoke Diamond Engagement Ring Estimator
            </h3>

            {/* Selection 1: Metal Choice */}
            <div className="mb-6">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2.5 block">
                Step 1: Select Precious Metal Base
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {METALS.map((metal) => (
                  <button
                    key={metal.name}
                    type="button"
                    onClick={() => setSelectedMetal(metal.name)}
                    className={`p-3.5 rounded-lg text-left text-xs font-sans transition-all border flex flex-col items-start gap-1 cursor-pointer ${
                      selectedMetal === metal.name
                        ? 'border-gold-500 bg-gold-950/10 font-bold text-white shadow-md'
                        : 'border-white/5 bg-white/[0.02] text-gray-400 hover:bg-white/5'
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-full ${metal.color} border border-black/25 flex-shrink-0`} />
                    <span className="leading-tight text-white">{metal.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Selection 2: Gemstone shape choice */}
            <div className="mb-6">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2.5 block">
                Step 2: Select Center Diamond Cut Geometry
              </label>
              <div className="grid grid-cols-5 gap-2">
                {SHAPES.map((shape) => (
                  <button
                    key={shape.name}
                    type="button"
                    onClick={() => setSelectedShape(shape.name)}
                    className={`py-3 px-2 rounded-lg text-center text-xs font-sans transition-all border flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                      selectedShape === shape.name
                        ? 'border-gold-500 bg-gold-950/10 text-white font-semibold'
                        : 'border-white/5 bg-white/[0.02] text-gray-400 hover:bg-white/5'
                    }`}
                  >
                    <span className="text-lg leading-none filter drop-shadow">{shape.icon}</span>
                    <span className="text-[10px] tracking-wide block max-w-full truncate">{shape.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Selection 3: Carat Choice */}
            <div className="mb-8">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-2.5 block">
                Step 3: Choose Desired Carat Size
              </label>
              <div className="flex flex-wrap items-center gap-2">
                {CARATS.map((carat) => (
                  <button
                    key={carat}
                    type="button"
                    onClick={() => setSelectedCarat(carat)}
                    className={`py-2 px-4 rounded-lg text-xs font-sans transition-all border cursor-pointer ${
                      selectedCarat === carat
                        ? 'border-gold-500 bg-gold-500 text-black font-extrabold'
                        : 'border-white/5 bg-white/[0.02] text-gray-400 hover:bg-white/5 text-gray-300'
                    }`}
                  >
                    {carat}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom inquiry inputs */}
            <div className="border-t border-white/5 pt-6">
              {isSubmitted ? (
                <AnimatePresence>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 bg-gold-950/20 border border-gold-400/30 rounded-xl text-center"
                  >
                    <p className="font-serif text-gold-400 font-bold text-lg mb-1">Architectural Draft Form Submitted</p>
                    <p className="text-xs text-gray-400">
                      Our Head Jeweler is preparing a complimentary digital projection of this selection. Enjoy premium support.
                    </p>
                  </motion.div>
                </AnimatePresence>
              ) : (
                <form onSubmit={handleBespokeQuery} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      placeholder="Your Full Name"
                      className="w-full bg-black/40 border border-white/5 focus:border-gold-500 text-xs px-4 py-3 rounded-lg text-white focus:outline-none focus:ring-0"
                    />
                    <input
                      type="tel"
                      required
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      placeholder="WhatsApp Mobile Number"
                      className="w-full bg-black/40 border border-white/5 focus:border-gold-500 text-xs px-4 py-3 rounded-lg text-white focus:outline-none focus:ring-0"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                    <a
                      href={getBespokeWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-sans text-xs font-semibold uppercase tracking-widest rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4" /> Send Blueprint via WhatsApp
                    </a>
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-6 py-3 border border-gold-500/30 hover:border-gold-400 hover:bg-white/[0.02] text-gold-400 font-sans text-xs font-semibold uppercase tracking-widest rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" /> Submit Blueprint Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Column 2: Compelling layout showing custom sketch */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden border border-gold-400/20 shadow-2xl shadow-black/80"
            >
              {/* Luxury Studio image depicting jewelry design space */}
              <img
                src="https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=1200"
                alt="Veyra jewelry drawing design mockup"
                className="w-full h-[500px] object-cover object-center scale-100 hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              {/* Float specs representation */}
              <div className="absolute bottom-8 left-8 right-8 text-left">
                <span className="font-mono text-gold-400 text-xs tracking-widest uppercase block mb-1">
                  PREVIEW DRAFT SELECTIONS
                </span>
                <p className="font-serif-display text-white text-xl font-bold tracking-wide mb-3">
                  The Veyra Heirloom Sketch
                </p>

                <div className="space-y-1.5 font-sans text-xs text-gray-300 border-t border-white/10 pt-3">
                  <p className="flex justify-between">
                    <span className="text-gray-500">Selected Core Metal:</span>
                    <span className="text-white font-medium">{selectedMetal}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-500">Selected Stone Geometry:</span>
                    <span className="text-white font-medium">{selectedShape}-Cut Brilliant</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-gray-500">Desired Solitaire Weight:</span>
                    <span className="text-white font-semibold text-gold-300">{selectedCarat}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
