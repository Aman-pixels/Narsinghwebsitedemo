import React from 'react';
import { MapPin, Phone } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="bg-brand-black text-brand-warmWhite text-[10px] sm:text-[11px] font-medium py-1.5 px-4 tracking-widest uppercase border-b border-white/10 select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left: Location */}
        <div className="hidden md:flex items-center gap-1.5 text-brand-warmWhite/70">
          <MapPin className="w-3 h-3 text-brand-gold" />
          <span>Hiranagar, Jammu & Kashmir</span>
        </div>

        {/* Center: Clean Minimalist Banner Text */}
        <div className="w-full md:w-auto text-center font-semibold text-brand-goldLight tracking-mega text-[10px] sm:text-[11px]">
          WHOLESALE & RETAIL • 48K+ ON INSTAGRAM • DAILY NEW DROPS
        </div>

        {/* Right: Store Phone */}
        <div className="hidden lg:flex items-center gap-1.5 text-brand-warmWhite/70 font-mono text-[10px]">
          <Phone className="w-3 h-3 text-brand-gold" />
          <span>6005907831 | 9103635854</span>
        </div>

      </div>
    </div>
  );
}
