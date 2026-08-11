import React from 'react';
import { stores } from '../data/stores';
import { instagramData } from '../data/instagram';

export default function Footer() {
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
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
    <footer className="bg-brand-bg text-brand-black py-12 sm:py-16 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Main Footer Row (Stacked on Mobile / 4-Column on Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-brand-border">
          
          {/* Brand Column */}
          <div className="space-y-1.5">
            <span className="font-sans text-sm font-semibold tracking-widest uppercase block text-brand-black">
              NARSINGH WHOLESALER
            </span>
            <p className="text-xs text-brand-mutedGray font-light">
              Wholesale & Retail Clothing
            </p>
            <p className="text-xs text-brand-mutedGray font-light">
              Hiranagar, Kathua District, J&K
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2 pt-2 sm:pt-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-black block">
              Quick Links
            </span>
            <ul className="space-y-2 text-xs text-brand-mutedGray font-light">
              <li><a href="#hero" onClick={(e) => handleLinkClick(e, '#hero')} className="py-1 inline-block hover:text-brand-black">Home</a></li>
              <li><a href="#collections" onClick={(e) => handleLinkClick(e, '#collections')} className="py-1 inline-block hover:text-brand-black">Collections</a></li>
              <li><a href="#categories" onClick={(e) => handleLinkClick(e, '#categories')} className="py-1 inline-block hover:text-brand-black">Categories</a></li>
              <li><a href="#stores" onClick={(e) => handleLinkClick(e, '#stores')} className="py-1 inline-block hover:text-brand-black">Stores</a></li>
              <li><a href="#about" onClick={(e) => handleLinkClick(e, '#about')} className="py-1 inline-block hover:text-brand-black">About</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-2 pt-2 sm:pt-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-black block">
              Contact Us
            </span>
            <ul className="space-y-2 text-xs text-brand-mutedGray font-light">
              <li><a href={`https://wa.me/${stores[0].whatsapp}`} target="_blank" rel="noopener noreferrer" className="py-1 inline-block hover:text-brand-black">WhatsApp: +91 60059 07831</a></li>
              <li><a href="tel:9103635854" className="py-1 inline-block hover:text-brand-black">Phone: +91 91036 35854</a></li>
              <li><a href={instagramData.profileUrl} target="_blank" rel="noopener noreferrer" className="py-1 inline-block hover:text-brand-black">Instagram: @narsingh_wholesaler_hiranagar1</a></li>
            </ul>
          </div>

          {/* Store Locations */}
          <div className="space-y-2 pt-2 sm:pt-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-black block">
              Locations
            </span>
            <div className="text-xs text-brand-mutedGray font-light space-y-1">
              <p><strong className="text-brand-black font-medium">Municipal Court:</strong> Ward No. 10</p>
              <p><strong className="text-brand-black font-medium">Main Market:</strong> Main Bazaar Road</p>
              <p className="pt-1 font-mono text-[11px]">Hours: 10:30 AM – 9:00 PM</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-mutedGray font-light gap-2 text-center sm:text-left">
          <p>© 2026 Narsingh Wholesaler. All rights reserved.</p>
          <p>Hiranagar, Jammu & Kashmir, India</p>
        </div>

      </div>
    </footer>
  );
}
