import React from 'react';

export default function Intro() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-brand-bg text-brand-black border-b border-brand-border">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center space-y-6">
        
        <h2 className="text-xs uppercase tracking-mega text-brand-mutedGray font-semibold">
          About Narsingh Wholesaler
        </h2>

        <p className="font-sans text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-brand-black leading-snug uppercase">
          EVERYDAY STYLE, <br />
          <span className="font-serif italic font-normal">MADE ACCESSIBLE.</span>
        </p>

        <p className="font-sans text-base sm:text-lg text-brand-mutedGray font-light max-w-2xl mx-auto leading-relaxed">
          Narsingh Wholesaler brings together contemporary clothing, everyday essentials, and seasonal styles under one roof. Wholesale & retail collections for Hiranagar and across Jammu & Kashmir.
        </p>

      </div>
    </section>
  );
}
