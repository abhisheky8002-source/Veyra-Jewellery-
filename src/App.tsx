/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustBadges from './components/TrustBadges';
import Collections from './components/Collections';
import FeaturedProducts from './components/FeaturedProducts';
import CustomJewelry from './components/CustomJewelry';
import WhyChooseUs from './components/WhyChooseUs';
import AboutSection from './components/AboutSection';
import Testimonials from './components/Testimonials';
import InstagramGallery from './components/InstagramGallery';
import ContactSection from './components/ContactSection';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import BookConsultationModal from './components/BookConsultationModal';

export default function App() {
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [modalServicePreset, setModalServicePreset] = useState('');
  
  // Shared active filtering state for Featured Products
  const [activeFilter, setActiveFilter] = useState<'Diamond' | 'Gold' | 'Bridal' | 'Signature' | 'All'>('All');

  const openBookModal = (servicePreset: string = '') => {
    setModalServicePreset(servicePreset);
    setIsBookModalOpen(true);
  };

  const handleCollectionSelect = (category: 'Diamond' | 'Gold' | 'Bridal' | 'Signature') => {
    setActiveFilter(category);
  };

  return (
    <div className="relative min-h-screen bg-luxury-black font-sans text-gray-200 antialiased overflow-x-hidden selection:bg-gold-500 selection:text-black">
      
      {/* Background radial gradient decoration for high luxury depth */}
      <div className="absolute inset-0 z-0 bg-radial-gradient pointer-events-none" />

      {/* Main Interactive Modals */}
      <BookConsultationModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
        selectedServicePreset={modalServicePreset}
      />

      {/* Structured Sections */}
      <Navbar onBookClick={openBookModal} />
      
      <main className="relative z-10">
        {/* Full screen main Entrance hero */}
        <Hero onBookClick={openBookModal} />
        
        {/* Core standard trust indicators list */}
        <TrustBadges />

        {/* Curated Collection categories panel */}
        <Collections onCollectionSelect={handleCollectionSelect} />

        {/* Highlight catalog with specification reviews */}
        <FeaturedProducts
          onBookClick={openBookModal}
          activeFilterPreset={activeFilter}
          setActiveFilterPreset={setActiveFilter}
        />

        {/* Bespoke interactive designer matrix */}
        <CustomJewelry />

        {/* Narrative heritage details timeline */}
        <AboutSection />

        {/* Manifesto highlights */}
        <WhyChooseUs />

        {/* Verified testimonials slider and ratings */}
        <Testimonials />

        {/* Immersive Masonry feed */}
        <InstagramGallery />

        {/* Interactive contact sheet FAQ accordion and active Google Map locator */}
        <ContactSection />
      </main>

      {/* Universal Floating WhatsApp Support widget */}
      <FloatingWhatsApp />

      {/* Luxurious Newsletter sub and monograms layout */}
      <Footer onBookClick={openBookModal} />
    </div>
  );
}
