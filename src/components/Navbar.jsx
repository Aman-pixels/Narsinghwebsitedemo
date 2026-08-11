import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { stores } from '../data/stores';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Collections', href: '#collections' },
    { name: 'Categories', href: '#categories' },
    { name: 'Stores', href: '#stores' },
    { name: 'About', href: '#about' },
    { name: 'Instagram', href: '#instagram' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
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

  const openWhatsApp = () => {
    const message = encodeURIComponent('Hi Narsingh Wholesaler, I am browsing your website and would like to ask about clothing stock.');
    window.open(`https://wa.me/${stores[0].whatsapp}?text=${message}`, '_blank');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 select-none ${
        scrolled || mobileMenuOpen
          ? 'bg-brand-bg/95 backdrop-blur-md border-b border-brand-border py-3 text-brand-black shadow-xs'
          : 'bg-gradient-to-b from-black/70 via-black/30 to-transparent py-3.5 sm:py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
        
        {/* Brand Name - Compact on Mobile */}
        <a 
          href="#hero" 
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="font-sans text-xs sm:text-sm font-semibold tracking-wider uppercase transition-opacity hover:opacity-80 active:opacity-60 py-2"
        >
          <span className="sm:hidden">NARSINGH</span>
          <span className="hidden sm:inline">NARSINGH WHOLESALER</span>
        </a>

        {/* Desktop Center Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-xs uppercase tracking-widest font-medium transition-colors hover:opacity-60"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Right WhatsApp Button */}
        <div className="hidden md:flex items-center">
          <button
            onClick={openWhatsApp}
            className={`text-xs uppercase tracking-widest font-medium px-4 py-2 border transition-all ${
              scrolled
                ? 'border-brand-black text-brand-black hover:bg-brand-black hover:text-white'
                : 'border-white text-white hover:bg-white hover:text-black'
            }`}
          >
            WhatsApp
          </button>
        </div>

        {/* Mobile Menu Trigger Button (Min 48x48px touch target) */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="w-12 h-12 flex items-center justify-end focus:outline-none active:opacity-60 text-current"
          >
            {mobileMenuOpen ? (
              <span className="text-xs font-semibold uppercase tracking-widest border border-brand-black px-2.5 py-1">CLOSE</span>
            ) : (
              <span className="text-xs font-semibold uppercase tracking-widest border border-current px-2.5 py-1">MENU</span>
            )}
          </button>
        </div>

      </div>

      {/* Mobile Full-Screen Overlay Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[52px] bg-brand-bg text-brand-black z-50 flex flex-col justify-between p-6 sm:p-8 animate-fadeIn border-t border-brand-border h-[calc(100dvh-52px)] overflow-y-auto -webkit-overflow-scrolling-touch">
          
          <nav className="flex flex-col space-y-5 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-xl sm:text-2xl font-light tracking-wide hover:opacity-60 transition-opacity py-2 border-b border-brand-border/40 flex items-center justify-between active:opacity-50"
              >
                <span>{link.name}</span>
                <span className="text-xs text-brand-mutedGray">→</span>
              </a>
            ))}
          </nav>

          <div className="pt-6 border-t border-brand-border mt-auto mb-6 space-y-4">
            <button
              onClick={openWhatsApp}
              className="w-full text-center text-xs uppercase tracking-widest font-semibold min-h-[48px] bg-brand-black text-white flex items-center justify-center gap-2 active:bg-neutral-800 transition-colors"
            >
              <span>WhatsApp Us</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <div className="text-center text-[11px] text-brand-mutedGray">
              Hiranagar, Jammu & Kashmir • Mon–Sat 10:30 AM - 9 PM
            </div>
          </div>

        </div>
      )}

    </header>
  );
}
