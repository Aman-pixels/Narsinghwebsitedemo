import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Loader2 } from 'lucide-react';
import { handleWhatsAppEnquiry } from '../utils/whatsappEnquiry';

export default function ProductModal({ product, onClose }) {
  const [loading, setLoading] = useState(false);

  // Lock background scroll when modal opens, restore on close/unmount
  useEffect(() => {
    if (!product) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow || '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const onEnquire = async () => {
    setLoading(true);
    try {
      await handleWhatsAppEnquiry(product);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs select-none animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative bg-brand-bg w-full max-w-3xl max-h-[90dvh] sm:max-h-[85vh] text-brand-black flex flex-col border border-brand-border shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header with Accessible Close Button */}
        <div className="sticky top-0 z-30 bg-brand-bg/95 backdrop-blur-md px-4 py-3 sm:px-6 border-b border-brand-border/60 flex items-center justify-between shrink-0">
          <span className="text-[10px] sm:text-xs uppercase tracking-widest text-brand-mutedGray font-semibold">
            {product.category} Collection
          </span>
          
          <button
            onClick={onClose}
            className="w-11 h-11 -mr-2 flex items-center justify-center text-brand-black hover:opacity-60 active:opacity-40 transition-opacity rounded-full focus:outline-none"
            aria-label="Close product view"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body Container */}
        <div className="overflow-y-auto w-full flex-grow p-4 sm:p-8 space-y-6 md:space-y-0 md:flex md:flex-row md:gap-8 -webkit-overflow-scrolling-touch">
          
          {/* Product Image */}
          <div className="md:w-1/2 aspect-[3/4] bg-brand-cream border border-brand-border/40 shrink-0 overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Details */}
          <div className="md:w-1/2 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="hidden md:block text-xs uppercase tracking-widest text-brand-mutedGray font-medium">
                {product.category} Collection
              </span>

              <h3 className="text-xl sm:text-2xl lg:text-3xl font-light tracking-tight text-brand-black leading-snug">
                {product.name}
              </h3>

              <span className="text-lg sm:text-xl font-semibold text-brand-black block">
                {product.price}
              </span>

              <p className="text-xs sm:text-sm text-brand-mutedGray leading-relaxed font-light">
                {product.description}
              </p>

              <div className="pt-4 border-t border-brand-border/60 space-y-1.5 text-xs text-brand-mutedGray">
                <p className="flex items-center gap-1.5">
                  <span className="text-brand-black font-semibold">•</span> Wholesale bulk orders & size packs available
                </p>
                <p className="flex items-center gap-1.5">
                  <span className="text-brand-black font-semibold">•</span> Direct store pickup at Hiranagar store
                </p>
              </div>
            </div>

            <div className="pt-4 sm:pt-6">
              <button
                onClick={onEnquire}
                disabled={loading}
                className="w-full min-h-[48px] flex items-center justify-center gap-2 bg-brand-black text-white text-xs uppercase tracking-widest font-semibold py-3.5 px-6 hover:bg-neutral-800 active:bg-neutral-900 transition-colors disabled:opacity-70 shadow-sm"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Preparing Enquiry...</span>
                  </>
                ) : (
                  <>
                    <span>Enquire on WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
