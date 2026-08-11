import React from 'react';
import { categories } from '../data/categories';

export default function CategoryGrid() {
  const scrollToCollections = () => {
    const element = document.querySelector('#collections');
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
    <section id="categories" className="py-16 sm:py-24 lg:py-32 bg-brand-bg text-brand-black border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Heading */}
        <div className="mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-light tracking-tight uppercase text-brand-black">
            Shop by Department
          </h2>
          <p className="mt-0.5 text-xs sm:text-sm text-brand-mutedGray font-light">
            Explore curated wholesale & retail clothing by section.
          </p>
        </div>

        {/* 3 Distinct Category Blocks: Women, Men, Kids */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              onClick={scrollToCollections}
              className="group cursor-pointer flex flex-col space-y-3 active:opacity-90"
            >
              {/* Category Outfit Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-brand-cream border border-brand-border/60">
                <img
                  src={cat.image}
                  alt={`${cat.name} Clothing Section`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                
                {/* Category Section Label Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                  <div className="text-white">
                    <span className="text-[10px] font-bold uppercase tracking-mega text-brand-goldLight block mb-1">
                      SECTION 0{cat.id === 'cat-women' ? '1' : cat.id === 'cat-men' ? '2' : '3'}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-light uppercase tracking-wide">
                      {cat.name}'S WEAR
                    </h3>
                  </div>
                </div>
              </div>

              {/* Clean CTA Link */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs uppercase tracking-widest font-semibold text-brand-black group-hover:opacity-70 transition-opacity">
                  BROWSE {cat.name.toUpperCase()}'S SECTION
                </span>
                <span className="text-xs font-semibold text-brand-black group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
