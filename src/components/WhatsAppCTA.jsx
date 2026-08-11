import React from 'react';
import { stores } from '../data/stores';

export default function WhatsAppCTA() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Hi Narsingh Wholesaler, I have a question about your clothing collections.');
    window.open(`https://wa.me/${stores[0].whatsapp}?text=${message}`, '_blank');
  };

  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-brand-bg text-brand-black border-b border-brand-border">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-12 text-center space-y-4 sm:space-y-6">
        
        <h2 className="text-xl sm:text-3xl lg:text-4xl font-light tracking-tight text-brand-black">
          Have a question about a product?
        </h2>

        <p className="text-xs sm:text-base text-brand-mutedGray font-light leading-relaxed max-w-xl mx-auto">
          Talk to us directly on WhatsApp for live stock availability, price inquiries, and order assistance.
        </p>

        <div className="pt-2">
          <button
            onClick={handleWhatsAppClick}
            className="w-full sm:w-auto bg-brand-black text-white hover:bg-neutral-800 active:bg-neutral-900 text-xs uppercase tracking-widest font-semibold min-h-[48px] px-8 inline-flex items-center justify-center transition-colors shadow-xs"
          >
            WhatsApp Us
          </button>
        </div>

      </div>
    </section>
  );
}
