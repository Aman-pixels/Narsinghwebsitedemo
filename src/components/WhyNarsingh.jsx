import React from 'react';
import { stores } from '../data/stores';

export default function WhyNarsingh() {
  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hi Narsingh Wholesaler, I am interested in inquiring about wholesale and retail clothing.');
    window.open(`https://wa.me/${stores[0].whatsapp}?text=${message}`, '_blank');
  };

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32 bg-brand-bg text-brand-black border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-start">
          
          {/* Left Heading */}
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-light tracking-tight uppercase text-brand-black leading-tight">
              WHOLESALE <br className="hidden sm:inline" />
              <span className="font-serif italic font-normal">& RETAIL.</span>
            </h2>
          </div>

          {/* Right Text & WhatsApp CTA */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6 lg:pt-2">
            <p className="text-sm sm:text-lg text-brand-mutedGray font-light leading-relaxed">
              Whether you're shopping for yourself or sourcing for your business, Narsingh offers both retail and wholesale collections under one roof in Hiranagar.
            </p>

            <div className="pt-1 sm:pt-2">
              <button
                onClick={handleWhatsApp}
                className="w-full sm:w-auto bg-brand-black text-white hover:bg-neutral-800 active:bg-neutral-900 text-xs uppercase tracking-widest font-semibold min-h-[48px] px-8 flex items-center justify-center transition-colors shadow-xs"
              >
                WhatsApp Us
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
