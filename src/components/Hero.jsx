import React from 'react';

export default function Hero() {
  const handleScrollTo = (id) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-[75vh] sm:min-h-[85vh] lg:min-h-[92vh] flex items-end justify-start bg-brand-black text-white select-none overflow-hidden">
      
      {/* Responsive Fashion Photography */}
      <div className="absolute inset-0 z-0">
        <picture>
          {/* Mobile Portrait Crop */}
          <source 
            media="(max-width: 639px)" 
            srcSet="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop" 
          />
          {/* Desktop Landscape Crop */}
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1800&auto=format&fit=crop"
            alt="Narsingh Wholesaler Fashion"
            className="w-full h-full object-cover object-top sm:object-center filter brightness-[0.75]"
            loading="eager"
          />
        </picture>
        
        {/* Subtle Dark Vignette for Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/20"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-12 pb-12 sm:pb-20">
        <div className="max-w-xl space-y-3 sm:space-y-4">
          
          <h1 className="font-sans text-2xl sm:text-4xl lg:text-6xl font-semibold tracking-tight leading-tight uppercase text-white">
            NARSINGH WHOLESALER
          </h1>

          <p className="font-sans text-sm sm:text-lg text-white/90 font-light tracking-wide leading-snug">
            Everyday style. Wholesale & retail clothing.
          </p>

          {/* Touch-Friendly Action Buttons (Min 48px height on mobile) */}
          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              onClick={() => handleScrollTo('#collections')}
              className="bg-white text-black hover:bg-neutral-200 active:bg-neutral-300 font-semibold text-xs uppercase tracking-widest min-h-[48px] px-7 flex items-center justify-center transition-colors shadow-sm"
            >
              Explore Collection
            </button>

            <button
              onClick={() => handleScrollTo('#stores')}
              className="bg-transparent border border-white text-white hover:bg-white hover:text-black active:bg-white/20 font-semibold text-xs uppercase tracking-widest min-h-[48px] px-7 flex items-center justify-center transition-colors"
            >
              Visit Stores
            </button>
          </div>

        </div>
      </div>

    </section>
  );
}
