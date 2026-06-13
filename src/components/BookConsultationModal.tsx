/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, User, Phone, Mail, FileText, CheckCircle, Smartphone } from 'lucide-react';

interface BookConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServicePreset?: string;
}

const SERVICES = [
  'Bespoke Ring Custom Design (90 Mins)',
  'Diamond Collection Showroom Viewing (60 Mins)',
  'Gold & Antique Suite Bridal Trial (120 Mins)',
  'Exclusive High-Jewelry Private Viewing (60 Mins)',
  'Jewelry Appraisal & Cleaning Master Care (30 Mins)',
];

const TIME_SLOTS = [
  '10:30 AM - 12:00 PM',
  '12:00 PM - 01:30 PM',
  '02:00 PM - 03:30 PM',
  '03:30 PM - 05:00 PM',
  '05:00 PM - 06:30 PM',
  '06:30 PM - 08:00 PM',
];

export default function BookConsultationModal({
  isOpen,
  onClose,
  selectedServicePreset = '',
}: BookConsultationModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: selectedServicePreset || SERVICES[0],
    date: '',
    timeSlot: '',
    name: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ticketNumber, setTicketNumber] = useState('');

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {};
    if (currentStep === 1) {
      if (!formData.service) newErrors.service = 'Please select a salon service.';
    } else if (currentStep === 2) {
      if (!formData.date) newErrors.date = 'Please select a consultation date.';
      if (!formData.timeSlot) newErrors.timeSlot = 'Please select an hour slot.';
      const today = new Date();
      const selected = new Date(formData.date);
      if (selected < new Date(today.setHours(0,0,0,0))) {
        newErrors.date = 'Date cannot be in the past.';
      }
    } else if (currentStep === 3) {
      if (!formData.name.trim()) newErrors.name = 'Full name is required.';
      if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Please provide a valid email address.';
      }
      if (!formData.phone.trim() || formData.phone.length < 8) {
        newErrors.phone = 'Please provide a valid contact number.';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    // Simulate premium ticket booking generation
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const code = `VEYRA-VIP-${randomCode}`;
    setTicketNumber(code);
    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setFormData({
      service: SERVICES[0],
      date: '',
      timeSlot: '',
      name: '',
      email: '',
      phone: '',
      notes: '',
    });
    setTicketNumber('');
    onClose();
  };

  const triggerWhatsAppSync = () => {
    const text = `Hello Veyra Jewellery, I would like to confirm my VIP booking.
Service: ${formData.service}
Date: ${formData.date}
Time: ${formData.timeSlot}
Booking Reference: ${ticketNumber}
Name: ${formData.name}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Helper for generating custom future date options (next 10 days excluding Sunday on business hours)
  const getDateOptions = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
      const futureDate = new Date(today);
      futureDate.setDate(today.getDate() + i);
      // Sunday is 0, only exhibit week days or custom notes
      const isSunday = futureDate.getDay() === 0;
      dates.push({
        value: futureDate.toISOString().split('T')[0],
        label: futureDate.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        }) + (isSunday ? ' (Sunday - Special Appointment)' : ''),
        isSunday,
      });
    }
    return dates;
  };

  const dateOptions = getDateOptions();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Content container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 180 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-gold-400/20 bg-luxury-charcoal shadow-2xl shadow-gold-950/20"
          >
            {/* Header branding band */}
            <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />

            {/* Close Button */}
            <button
              onClick={onClose}
              id="close-consultation-modal"
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gold-400 transition-colors duration-200"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Modal Body */}
            <div className="p-6 md:p-8 pt-10">
              {step < 4 && (
                <div className="mb-6">
                  {/* Step Indicators */}
                  <div className="flex items-center space-x-2 text-xs font-mono tracking-widest text-gold-400/80 mb-2">
                    <span>STEP {step} OF 3</span>
                    <span className="text-gray-600">•</span>
                    <span>
                      {step === 1 && 'EXPERIENCE SELECTION'}
                      {step === 2 && 'TIME & CALENDAR'}
                      {step === 3 && 'PERSONAL REGISTER'}
                    </span>
                  </div>

                  {/* Visual progress bar */}
                  <div className="h-0.5 w-full bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-gold-500 to-gold-300 transition-all duration-300 ease-out"
                      style={{ width: `${(step / 3) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Step Renderers */}
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="font-serif-display text-2xl text-white tracking-wide mb-2">
                      Select Your Curated Experience
                    </h3>
                    <p className="text-sm text-gray-400 mb-6 font-sans">
                      Our Bandra West showroom offers customized individual consulting tailored precisely to your schedule and design interests.
                    </p>

                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                      {SERVICES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => handleInputChange('service', s)}
                          className={`w-full text-left p-4 rounded-xl border text-sm font-sans transition-all duration-300 flex justify-between items-center ${
                            formData.service === s
                              ? 'border-gold-500 bg-gold-950/20 text-white font-medium'
                              : 'border-white/5 bg-white/[0.02] text-gray-300 hover:border-gold-500/30 hover:bg-white/[0.04]'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className={`w-3 h-3 rounded-full border-2 transition-all duration-300 flex items-center justify-center ${
                              formData.service === s ? 'border-gold-400' : 'border-gray-600'
                            }`}>
                              {formData.service === s && (
                                <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
                              )}
                            </span>
                            {s}
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="flex justify-end mt-8">
                      <button
                        onClick={handleNext}
                        id="btn-consult-next-1"
                        className="px-8 py-3 bg-gradient-to-r from-gold-600 to-gold-400 text-black hover:from-gold-500 hover:to-gold-300 text-xs font-semibold uppercase tracking-widest rounded-lg transition-all duration-300 ease-out cursor-pointer hover:shadow-lg hover:shadow-gold-500/10"
                      >
                        Choose Consultation Time
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="font-serif-display text-2xl text-white tracking-wide mb-2">
                      Schedule Day & Hour
                    </h3>
                    <p className="text-sm text-gray-400 mb-6 font-sans">
                      Appointments are prioritized daily. Sunday slots are exclusive, reserving the showroom entire boutique for you.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Date selection list */}
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-gold-400 mb-2 flex items-center gap-2">
                          <Calendar className="h-3.5 w-3.5" /> SELECT DAY
                        </label>
                        <div className="space-y-2 max-h-[220px] overflow-y-auto border border-white/5 bg-white/[0.01] p-2 rounded-xl pr-1">
                          {dateOptions.map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => handleInputChange('date', opt.value)}
                              className={`w-full text-left py-2.5 px-3 rounded-lg text-xs font-sans transition-all duration-200 ${
                                formData.date === opt.value
                                  ? 'bg-gold-500 text-black font-semibold'
                                  : opt.isSunday
                                    ? 'bg-white/[0.02] border border-gold-500/10 text-gold-200/80 hover:bg-gold-950/20'
                                    : 'bg-white/5 text-gray-300 hover:bg-white/10'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                        {errors.date && (
                          <span className="text-red-400 text-xs mt-1 block">{errors.date}</span>
                        )}
                      </div>

                      {/* Time Slots */}
                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-gold-400 mb-2 flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5" /> SELECT HOUR
                        </label>
                        <div className="grid grid-cols-1 gap-2 border border-white/5 bg-white/[0.01] p-2 rounded-xl">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => handleInputChange('timeSlot', slot)}
                              className={`w-full text-center py-2.5 px-4 rounded-lg text-xs font-sans transition-all duration-200 ${
                                formData.timeSlot === slot
                                  ? 'border-gold-500 bg-gold-950/20 text-gold-400 font-medium'
                                  : 'border border-transparent bg-white/5 text-gray-300 hover:bg-white/10'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                        {errors.timeSlot && (
                          <span className="text-red-400 text-xs mt-1 block">{errors.timeSlot}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-between items-center mt-10">
                      <button
                        onClick={handlePrev}
                        className="text-xs font-mono text-gray-400 hover:text-white transition-colors uppercase tracking-widest"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleNext}
                        id="btn-consult-next-2"
                        className="px-8 py-3 bg-gradient-to-r from-gold-600 to-gold-400 text-black hover:from-gold-500 hover:to-gold-300 text-xs font-semibold uppercase tracking-widest rounded-lg transition-all duration-300 cursor-pointer"
                      >
                        Review details
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="font-serif-display text-2xl text-white tracking-wide mb-2">
                      Secure Private Registration
                    </h3>
                    <p className="text-sm text-gray-400 mb-6 font-sans">
                      Please supply contact credentials to register your entry. We hold complete confidentiality regarding bespoke requests.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      {/* Name */}
                      <div>
                        <label className="text-xs font-mono text-gold-400 uppercase tracking-wider mb-1.5 block">
                          Full Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            placeholder="e.g. Ramesh Mehta"
                            className="w-full bg-white/[0.02] border border-white/10 focus:border-gold-500 hover:border-white/20 text-white rounded-lg pl-10 pr-4 py-2.5 text-sm font-sans focus:outline-none transition-colors"
                          />
                        </div>
                        {errors.name && (
                          <span className="text-red-400 text-xs mt-1 block">{errors.name}</span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Email */}
                        <div>
                          <label className="text-xs font-mono text-gold-400 uppercase tracking-wider mb-1.5 block">
                            Email Address
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                            <input
                              type="email"
                              value={formData.email}
                              onChange={(e) => handleInputChange('email', e.target.value)}
                              placeholder="hello@domain.com"
                              className="w-full bg-white/[0.02] border border-white/10 focus:border-gold-500 hover:border-white/20 text-white rounded-lg pl-10 pr-4 py-2.5 text-sm font-sans focus:outline-none transition-colors"
                            />
                          </div>
                          {errors.email && (
                            <span className="text-red-400 text-xs mt-1 block">{errors.email}</span>
                          )}
                        </div>

                        {/* Phone */}
                        <div>
                          <label className="text-xs font-mono text-gold-400 uppercase tracking-wider mb-1.5 block">
                            Contact Phone
                          </label>
                          <div className="relative">
                            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                            <input
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => handleInputChange('phone', e.target.value)}
                              placeholder="+91 98000 00000"
                              className="w-full bg-white/[0.02] border border-white/10 focus:border-gold-500 hover:border-white/20 text-white rounded-lg pl-10 pr-4 py-2.5 text-sm font-sans focus:outline-none transition-colors"
                            />
                          </div>
                          {errors.phone && (
                            <span className="text-red-400 text-xs mt-1 block">{errors.phone}</span>
                          )}
                        </div>
                      </div>

                      {/* Notes of customization */}
                      <div>
                        <label className="text-xs font-mono text-gold-400 uppercase tracking-wider mb-1.5 block">
                          Bespoke Specifics or Gemstone Preferences (Optional)
                        </label>
                        <div className="relative">
                          <FileText className="absolute left-3.5 top-3 h-4 w-4 text-gray-500" />
                          <textarea
                            rows={3}
                            value={formData.notes}
                            onChange={(e) => handleInputChange('notes', e.target.value)}
                            placeholder="e.g. Inquisitive about round-cut VVS2 clarity 1.8tcw solitaires or specific metals..."
                            className="w-full bg-white/[0.02] border border-white/10 focus:border-gold-500 hover:border-white/20 text-white rounded-lg pl-10 pr-4 py-2.5 text-sm font-sans focus:outline-none transition-colors resize-none"
                          />
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-10 pt-4 border-t border-white/5">
                        <button
                          type="button"
                          onClick={handlePrev}
                          className="text-xs font-mono text-gray-400 hover:text-white transition-colors uppercase tracking-widest"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          id="submit-consultation-form"
                          className="px-8 py-3 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-400 text-black hover:brightness-110 text-xs font-semibold uppercase tracking-widest rounded-lg transition-all duration-300 shadow-xl shadow-gold-950/20"
                        >
                          Confirm VIP Reservation
                        </button>
                      </div>
                    </form>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step-4"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', damping: 20 }}
                    className="text-center py-6"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold-950/30 border-2 border-gold-400 mb-6">
                      <CheckCircle className="h-8 w-8 text-gold-400" />
                    </div>

                    <h3 className="font-serif-display text-3xl text-white tracking-widest uppercase mb-1">
                      Salon Reserved
                    </h3>
                    <p className="font-mono text-gold-400 tracking-wider text-xs mb-8 uppercase">
                      WE LOOK FORWARD TO YOUR EXCLUSIVE VISITATION
                    </p>

                    {/* Highly polished receipt element */}
                    <div className="glass-panel text-left p-6 rounded-xl border border-gold-400/30 mb-8 max-w-md mx-auto relative overflow-hidden bg-radial-gradient">
                      <div className="absolute top-0 right-0 py-1.5 px-3 bg-gold-500 text-black font-mono text-[10px] font-extrabold rotate-3 translate-x-1.5 translate-y-1.5 uppercase rounded">
                        VIP PASS
                      </div>

                      <h4 className="font-serif-display text-lg text-white border-b border-white/10 pb-3 mb-4 tracking-wide">
                        Veyra Jewellery
                      </h4>

                      <div className="space-y-2 text-xs font-sans">
                        <div className="flex justify-between">
                          <span className="text-gray-400">GUEST:</span>
                          <span className="text-white font-medium">{formData.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">EXPERIENCE:</span>
                          <span className="text-white font-medium text-right max-w-[200px] truncate">{formData.service}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">APPOINTMENT SCHEDULE:</span>
                          <span className="text-gold-200 font-semibold">{formData.date} at {formData.timeSlot.split(' ')[0]} {formData.timeSlot.split(' ').pop() || ''}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">LOCATION:</span>
                          <span className="text-white font-medium text-right">Bandra West , Mumbai</span>
                        </div>
                        <div className="flex justify-between pt-3 border-t border-white/5 font-mono text-sm">
                          <span className="text-white/60 tracking-wider">BOOKING REF:</span>
                          <span className="text-gold-400 font-bold font-mono tracking-widest">{ticketNumber}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-gray-400 px-6 mb-8 font-sans leading-relaxed">
                      An invitation code and direct parking privileges details were dispatched to your contact email. We suggest integrating the verification code to WhatsApp to expedite access upon check-in.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 px-6">
                      <button
                        onClick={triggerWhatsAppSync}
                        className="w-full sm:w-auto px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-sans text-xs font-semibold uppercase tracking-widest rounded-lg transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <Smartphone className="h-4 w-4" /> Synchronize to WhatsApp
                      </button>
                      <button
                        onClick={handleReset}
                        className="w-full sm:w-auto px-6 py-3 border border-white/10 hover:border-gold-500 hover:bg-white/[0.02] text-xs font-mono uppercase tracking-widest rounded-lg transition-all duration-300 text-gray-200 hover:text-gold-400"
                      >
                        Return Home
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
