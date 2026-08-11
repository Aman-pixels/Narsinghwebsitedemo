import React from 'react';
import { stores } from '../data/stores';
import { MapPin, Phone, Navigation } from 'lucide-react';

export default function StoreLocations() {
  const handleDirections = (mapUrl) => {
    window.open(mapUrl, '_blank');
  };

  const handleCall = (phone) => {
    window.location.href = `tel:${phone.replace(/\s+/g, '')}`;
  };

  return (
    <section id="stores" className="py-16 sm:py-24 lg:py-32 bg-brand-bg text-brand-black border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Heading */}
        <div className="mb-10 sm:mb-16">
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-light tracking-tight uppercase text-brand-black">
            Visit Us
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-brand-mutedGray font-light">
            Two physical store locations in Hiranagar, Jammu & Kashmir.
          </p>
        </div>

        {/* Store Directory Layout (1-Column Mobile / 2-Column Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {stores.map((store) => (
            <div key={store.id} className="space-y-4 sm:space-y-6 flex flex-col justify-between">
              
              <div className="space-y-3">
                {/* Store Image */}
                <div className="aspect-[16/9] overflow-hidden bg-brand-cream border border-brand-border/60">
                  <img
                    src={store.image}
                    alt={store.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="pt-1 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-brand-black flex-shrink-0" />
                    <span className="text-xs sm:text-sm uppercase tracking-widest font-semibold text-brand-black">
                      {store.name} — {store.location}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-brand-mutedGray font-light leading-relaxed pl-6">
                    {store.address}
                  </p>

                  <p className="text-[11px] sm:text-xs text-brand-mutedGray font-mono pl-6">
                    Hours: {store.hours}
                  </p>
                </div>
              </div>

              {/* Large Thumb-Friendly Action Buttons (Min 48px height on mobile) */}
              <div className="pt-2 grid grid-cols-2 gap-3">
                <button
                  onClick={() => handleDirections(store.mapUrl)}
                  className="bg-brand-black text-white hover:bg-neutral-800 active:bg-neutral-900 text-xs font-semibold uppercase tracking-wider min-h-[48px] px-3 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions</span>
                </button>

                <button
                  onClick={() => handleCall(store.phone)}
                  className="bg-transparent border border-brand-black text-brand-black hover:bg-brand-black hover:text-white active:bg-brand-black/10 text-xs font-semibold uppercase tracking-wider min-h-[48px] px-3 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Store</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
