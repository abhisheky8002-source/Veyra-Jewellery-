/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const triggerWhatsApp = () => {
    const text = 'Hello Veyra Jewellery, I would like to know more about your jewelry collections.';
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Label Tooltip with responsive enter/hover */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 0.5 }}
        onClick={triggerWhatsApp}
        className="hidden sm:flex py-1.5 px-3 bg-luxury-charcoal/90 border border-gold-400/20 text-gold-300 rounded-lg text-[10px] tracking-widest font-mono font-semibold uppercase shadow-xl cursor-pointer hover:border-gold-400 transition-colors"
      >
        CHAT WITH ATELIER
      </motion.div>

      {/* Pulsing Trigger Button */}
      <motion.button
        onClick={triggerWhatsApp}
        id="floating-whatsapp-btn"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative p-4 bg-green-600 hover:bg-green-500 hover:shadow-2xl hover:shadow-green-500/20 text-white rounded-full flex items-center justify-center transition-colors cursor-pointer shadow-xl border border-white/10 group"
        aria-label="Direct Telegram or WhatsApp support chat"
      >
        {/* Animated Pulse Ring */}
        <span className="absolute inset-0 rounded-full bg-green-500/30 animate-ping -z-10" />

        <MessageCircle className="h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
      </motion.button>
    </div>
  );
}
