import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { stores } from '../data/stores';

export default function WhatsAppFloatingButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Hi Narsingh Wholesaler, I am browsing your website and would like to ask a quick question.');
    window.open(`https://wa.me/${stores[0].whatsapp}?text=${message}`, '_blank');
  };

  return (
    <button
      onClick={handleWhatsApp}
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 z-40 bg-brand-black text-white hover:bg-neutral-800 active:bg-neutral-900 min-w-[48px] min-h-[48px] px-4 py-3 shadow-xl transition-all duration-300 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-widest rounded-full sm:rounded-none active:scale-95"
      aria-label="Direct WhatsApp contact"
    >
      <MessageCircle className="w-5 h-5 fill-white/10" />
      <span className="hidden sm:inline">WhatsApp</span>
    </button>
  );
}
