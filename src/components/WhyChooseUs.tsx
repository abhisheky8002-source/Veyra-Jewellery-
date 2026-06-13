/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles, CheckCircle2, DraftingCompass, Users, Landmark, BadgePercent } from 'lucide-react';

const WHY_POINTS = [
  {
    title: 'Exceptional Craftsmanship',
    description: 'Every ring claw and pendant loop is hand-mounted and micro-burnished under magnification loupes, assuring microscopic perfection.',
    icon: Sparkles,
  },
  {
    title: 'Certified Authenticity',
    description: 'We issue physical GIA & IGI Certificates and official gold BIS 916 hallmarks with every purchase, cementing trust across generations.',
    icon: CheckCircle2,
  },
  {
    title: 'Bespoke Designs',
    description: 'Zero duplicate models exist in our Signature collection. We value the exclusive and non-duplicative nature of heirloom jewelry.',
    icon: DraftingCompass,
  },
  {
    title: 'Premium Customer Experience',
    description: 'Enjoy door-to-door insured worldwide private shipping, custom gift boxes with silk bows, and complimentary showroom valet parking.',
    icon: Users,
  },
  {
    title: 'Lifetime Support',
    description: 'Our purchase is a generational relationship. Enjoy permanent access to free stone resetting, cleaning, and appraisal records.',
    icon: Landmark,
  },
  {
    title: 'Transparent Pricing',
    description: 'We present fully itemized gold weight tallies and diamond specifications, strictly respecting direct fair-value pricing rules.',
    icon: BadgePercent,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="relative py-24 sm:py-32 bg-luxury-charcoal overflow-hidden border-b border-white/[0.02]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-24">
          <span className="font-mono text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
            THE ATELIER MANIFESTO
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-white tracking-wider">
            Why Choose Veyra Jewellery
          </h2>
          <div className="h-[1px] w-20 bg-gold-400 mx-auto mt-6" />
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_POINTS.map((pt, idx) => {
            const Icon = pt.icon;
            return (
              <motion.div
                key={pt.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative p-8 rounded-2xl bg-luxury-black/40 border border-white/5 hover:border-gold-500/15 transition-all duration-300"
              >
                {/* Micro gold top accent line */}
                <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-gold-400/0 hover:via-gold-400/30 transition-all duration-300" />

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-gold-950/20 border border-gold-500/15 text-gold-400 group-hover:text-gold-200 transition-colors flex-shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-serif-display text-base text-white tracking-wider font-semibold mb-2 group-hover:text-gold-400 transition-colors">
                      {pt.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-400 font-sans font-light leading-relaxed">
                      {pt.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
