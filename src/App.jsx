import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedCollection from './components/FeaturedCollection';
import CategoryGrid from './components/CategoryGrid';
import WhyNarsingh from './components/WhyNarsingh';
import StoreLocations from './components/StoreLocations';
import InstagramSection from './components/InstagramSection';
import WhatsAppCTA from './components/WhatsAppCTA';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-black flex flex-col font-sans overflow-x-hidden selection:bg-brand-black selection:text-white">
      
      {/* Sticky Mobile-First Header */}
      <Navbar />

      {/* Main Content Sections - Mobile Priority Flow */}
      <main className="flex-grow">
        {/* 1. Hero */}
        <Hero />
        
        {/* 2. Latest Arrivals */}
        <FeaturedCollection />
        
        {/* 3. Shop by Category */}
        <CategoryGrid />
        
        {/* 4. Wholesale + Retail */}
        <WhyNarsingh />
        
        {/* 5. Physical Store Locations */}
        <StoreLocations />
        
        {/* 6. Instagram Drops */}
        <InstagramSection />
        
        {/* 7. WhatsApp Quick Inquiries */}
        <WhatsAppCTA />
        
        {/* 8. Final CTA */}
        <FinalCTA />
      </main>

      {/* 9. Compact Mobile Footer */}
      <Footer />

      {/* 10. Non-intrusive Floating WhatsApp Button */}
      <WhatsAppFloatingButton />

    </div>
  );
}
