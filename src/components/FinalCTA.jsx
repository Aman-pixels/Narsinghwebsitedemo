import React from 'react';

export default function FinalCTA() {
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
    <section className="relative py-24 sm:py-32 bg-brand-black text-white select-none overflow-hidden">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <picture>
          <source 
            media="(max-width: 639px)" 
            srcSet="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop" 
          />
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=1800&auto=format&fit=crop"
            alt="Narsingh Wholesaler Fashion"
            className="w-full h-full object-cover filter brightness-[0.5]"
            loading="lazy"
          />
        </picture>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 text-center space-y-4 sm:space-y-6">
        
        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-light uppercase tracking-tight text-white leading-tight">
          FIND YOUR STYLE.
        </h2>

        <p className="text-xs sm:text-base text-white/80 font-light max-w-md sm:max-w-xl mx-auto leading-relaxed">
          Explore our latest collection or visit us in store.
        </p>

        {/* Stacked Vertical Buttons on Mobile */}
        <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
          <button
            onClick={() => handleScrollTo('#collections')}
            className="bg-white text-black hover:bg-neutral-200 active:bg-neutral-300 text-xs uppercase tracking-widest font-semibold min-h-[48px] px-8 flex items-center justify-center transition-colors shadow-sm"
          >
            Explore Collection
          </button>

          <button
            onClick={() => handleScrollTo('#stores')}
            className="bg-transparent border border-white text-white hover:bg-white hover:text-black active:bg-white/20 text-xs uppercase tracking-widest font-semibold min-h-[48px] px-8 flex items-center justify-center transition-colors"
          >
            Find a Store
          </button>
        </div>

      </div>

    </section>
  );
}
