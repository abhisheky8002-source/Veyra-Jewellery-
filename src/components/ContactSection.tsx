/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, HelpCircle, ChevronDown, ChevronUp, Send, CheckCircle2, MessageSquare } from 'lucide-react';

const FAQS = [
  {
    q: 'Do you offer international shipping and is it completely insured?',
    a: 'Absolutely. We offer complimentary door-to-door fully insured global shipping via specialized luxury couriers. Every package requires signature verification upon receipt.'
  },
  {
    q: 'Can I trade in or upgrade my existing Veyra diamond in the future?',
    a: 'Yes. We provide a Lifetime Upgrade Policy. You will receive 100% credit value of the original diamond towards an upgrade to a stone of at least 50% greater value.'
  },
  {
    q: 'How long does a bespoke customized jewelry design take to complete?',
    a: 'A standard custom bespoke creation requires 4 to 6 weeks. This includes the conceptual liquid gouache design steps, physical wax-molding, gold forging, and final GIA evaluation.'
  },
  {
    q: 'Are all your gold ornaments BIS hallmarked and conflict-free?',
    a: 'Without exception. Every single Veyra gold piece has the BIS 916 Hallmark (22 Karat) or BIS 750 (18 Karat) stamped by Government-authorized centers. Diamonds are conflict-free.'
  }
];

export default function ContactSection() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  // Form submission state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Bespoke Jewellery Consultation');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setName('');
      setEmail('');
      setMessage('');
    }, 4500);
  };

  const startWhatsAppChat = () => {
    const text = 'Hello Veyra Jewellery, I would like to schedule a private consultation or know more about custom jewellery design.';
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-luxury-black overflow-hidden border-b border-white/[0.02]"
    >
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-gold-950/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-24">
          <span className="font-mono text-gold-400 text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
            VISIT OUR SALON
          </span>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-white tracking-wider">
            Contact & Private Access
          </h2>
          <div className="h-[1px] w-20 bg-gold-400 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16">
          
          {/* Column 1: Contact Form & FAQ */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Premium Contact Form */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6 sm:p-10 relative">
              <h3 className="font-serif-display text-xl sm:text-2xl text-white tracking-wide mb-6">
                Transmit an Inquiry
              </h3>

              {isSent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-8 text-center bg-gold-950/10 border border-gold-400/25 rounded-xl"
                >
                  <CheckCircle2 className="h-10 w-10 text-gold-400 mx-auto mb-4 animate-bounce" />
                  <h4 className="font-serif text-lg text-white font-bold mb-1">Message Transmitted</h4>
                  <p className="text-xs text-gray-300 max-w-xs mx-auto leading-relaxed font-sans">
                    Your transmission has bypassed queue lines. A private boutique representative is reviewing your specifics.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-mono text-gold-500 uppercase tracking-widest mb-1.5 block">Full Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Anand Sen"
                        className="w-full bg-black/40 border border-white/5 focus:border-gold-500 text-xs px-4 py-3 rounded-lg text-white focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-gold-500 uppercase tracking-widest mb-1.5 block">Email Address</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. anand@domain.com"
                        className="w-full bg-black/40 border border-white/5 focus:border-gold-500 text-xs px-4 py-3 rounded-lg text-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-gold-500 uppercase tracking-widest mb-1.5 block">Select Subject</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-black/40 border border-white/5 focus:border-gold-500 text-xs px-4 py-3 rounded-lg text-white focus:outline-none transition-colors appearance-none"
                    >
                      <option className="bg-luxury-black text-white" value="Bespoke Jewellery Consultation">Bespoke Jewellery Consultation</option>
                      <option className="bg-luxury-black text-white" value="Solitaire Valuation / Appointment">Solitaire Valuation / Appointment</option>
                      <option className="bg-luxury-black text-white" value="Lifetime Service Request">Lifetime Service Request</option>
                      <option className="bg-luxury-black text-white" value="Press or Retail Enquiry">Press or Retail Enquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-gold-500 uppercase tracking-widest mb-1.5 block">Inquiry Specification</label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Please delineate your design criteria, stone sizes, or private visitation notes..."
                      className="w-full bg-black/40 border border-white/5 focus:border-gold-500 text-xs px-4 py-3 rounded-lg text-white focus:outline-none resize-none transition-colors"
                    />
                  </div>

                  <div className="pt-3">
                    <button
                      type="submit"
                      id="submit-contact"
                      className="px-8 py-3 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-black font-semibold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-1.5 hover:brightness-105 cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" /> Transmit details
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* FAQ Accordion */}
            <div className="space-y-4">
              <h3 className="font-serif-display text-xl sm:text-2xl text-white tracking-wide mb-6">
                Bespoke Showroom FAQ
              </h3>

              <div className="space-y-3">
                {FAQS.map((faq, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.02] overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleFaq(i)}
                      className="w-full px-5 py-4 text-left font-serif text-sm sm:text-base text-white tracking-wide font-medium flex justify-between items-center bg-transparent"
                    >
                      <span className="flex items-center gap-3">
                        <HelpCircle className="h-4 w-4 text-gold-400 flex-shrink-0" />
                        {faq.q}
                      </span>
                      {activeFaq === i ? <ChevronUp className="h-4 w-4 text-gold-400" /> : <ChevronDown className="h-4 w-4 text-gold-400" />}
                    </button>

                    <AnimatePresence initial={false}>
                      {activeFaq === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-400 leading-relaxed font-sans font-light border-t border-white/[0.02]">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Column 2: Maps & Details */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Store Information Card */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.01] p-6 sm:p-8 space-y-6">
              <h3 className="font-serif-display text-xl text-white tracking-wider border-b border-white/5 pb-3">
                Atelier Location
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-gray-300 font-sans font-light">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 text-gold-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-serif-display text-xs text-white uppercase tracking-widest font-bold mb-1">MUMBAI HQ</h4>
                    <p className="leading-snug">Veyra Jewellery</p>
                    <p className="leading-snug">Linking Road, Bandra West</p>
                    <p className="leading-snug">Mumbai, Maharashtra 400050</p>
                  </div>
                </div>

                {/* Ph & email */}
                <div className="flex items-start gap-4">
                  <Phone className="h-5 w-5 text-gold-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-serif-display text-xs text-white uppercase tracking-widest font-bold mb-1">TELECOM LINES</h4>
                    <p className="leading-snug">Voice: +91 98765 43210</p>
                    <p className="leading-snug text-gold-300 font-bold mt-1 inline-flex items-center gap-1 cursor-pointer" onClick={startWhatsAppChat}>
                      <MessageSquare className="h-3.5 w-3.5" /> WhatsApp: +91 98765 43210
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="h-5 w-5 text-gold-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-serif-display text-xs text-white uppercase tracking-widest font-bold mb-1">EMAIL CORRESPONDENCE</h4>
                    <a href="mailto:hello@veyrajewellery.com" className="hover:text-gold-400 leading-snug underline transition-colors">
                      hello@veyrajewellery.com
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 text-gold-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-serif-display text-xs text-white uppercase tracking-widest font-bold mb-1">SALON HOURS</h4>
                    <p className="leading-snug text-white font-medium">Monday - Saturday</p>
                    <p className="leading-snug">10:00 AM - 8:00 PM</p>
                    <p className="leading-snug text-gold-400 font-semibold italic mt-2">Sunday: By Appointment Only</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed inside gold-bordered wrap */}
            <div className="rounded-2xl overflow-hidden border border-gold-400/30 shadow-2xl h-[300px] relative bg-luxury-black">
              <iframe
                title="Google Maps Location for Veyra Jewellery Bandra West Mumbai"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.3813876615715!2d72.82798657577546!3d19.05804365287752!2m3!1f0!2f0!3f0!2m2!1y120!2zTGlua2luZyBSZCwgQmFuZHJhIFdlc3QsIE11bWJhaSwgTWFoYXJhc2h0cmEgNDAwMDUw!5e0!3m2!1sen!2sin!4v1718283921782!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="filter invert-[90%] hue-rotate-180 contrast-125 select-none grayscale-[40%] opacity-85"
                aria-label="Veyra Jewellery Google Maps Positioning"
              />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
