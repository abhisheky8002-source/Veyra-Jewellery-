/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Landmark, Navigation2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onBookClick: (servicePreset?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Collections', href: '#collections' },
  { label: 'Engagement Rings', href: '#products-bridal' },
  { label: 'Diamond Jewelry', href: '#products-diamond' },
  { label: 'Gold Jewelry', href: '#products-gold' },
  { label: 'Custom Design', href: '#custom-design' },
  { label: 'About Us', href: '#about-us' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onBookClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    // Smooth scrolling to section
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'glass-panel border-b border-gold-400/10 py-3 shadow-lg shadow-black/50'
            : 'bg-transparent py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo */}
          <a
            href="#home"
            id="brand-logo-nav"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-2 group"
          >
            <div className="flex flex-col items-start leading-none">
              <span className="font-serif-display text-lg sm:text-2xl font-bold tracking-[0.25em] text-white group-hover:text-gold-400 transition-colors duration-300">
                VEYRA
              </span>
              <span className="font-sans text-[8px] sm:text-[10px] tracking-[0.45em] text-gold-400 font-light mt-0.5">
                JEWELLERY
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center space-x-7">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                id={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="text-[11px] font-sans font-medium uppercase tracking-[0.15em] text-gray-300 hover:text-gold-400 transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 hover:after:w-full after:h-[1px] after:bg-gold-400 after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Consultation Button */}
          <div className="hidden sm:block">
            <button
              onClick={() => onBookClick()}
              id="nav-cta-book"
              className="relative px-5 py-2.5 bg-gradient-to-r from-gold-600 to-gold-400 text-black hover:from-gold-500 hover:to-gold-300 hover:shadow-lg hover:shadow-gold-500/15 font-sans font-semibold text-[10px] uppercase tracking-[0.2em] rounded border border-gold-300/30 transition-all duration-300 cursor-pointer"
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile hamburger trigger */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={() => onBookClick()}
              className="sm:hidden px-3 py-1.5 bg-gradient-to-r from-gold-600 to-gold-400 text-black font-sans font-semibold text-[9px] uppercase tracking-wider rounded"
            >
              Book
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              id="mobile-menu-toggle"
              className="p-2 text-gray-300 hover:text-gold-400 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="fixed top-[60px] sm:top-[70px] inset-x-0 z-30 lg:hidden overflow-hidden glass-panel border-b border-gold-400/20"
          >
            <div className="px-5 py-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 gap-y-3 sm:grid-cols-2">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => handleNavClick(item.href)}
                    className="w-full text-left py-2 font-serif-display text-sm tracking-widest text-gray-300 hover:text-gold-400 transition-colors flex items-center justify-between border-b border-white/[0.03] pb-1.5"
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] font-sans font-extralight text-gold-500 tracking-widest">
                      →
                    </span>
                  </button>
                ))}
              </div>

              <div className="pt-4 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onBookClick('Exclusive Private Boutique Consultation');
                  }}
                  className="w-full py-3 bg-gradient-to-r from-gold-600 to-gold-400 text-black text-center font-sans font-semibold text-[11px] uppercase tracking-widest rounded shadow-lg shadow-gold-500/10 cursor-pointer"
                >
                  Book Private Consultation
                </button>
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-gray-400 uppercase tracking-widest text-center">
                  <Landmark className="h-3 w-3 text-gold-500" /> Bandra West showroom, Mumbai
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
