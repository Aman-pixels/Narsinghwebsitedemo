import React, { useState } from 'react';
import { X, ArrowRight, Loader2 } from 'lucide-react';
import { handleWhatsAppEnquiry } from '../utils/whatsappEnquiry';

export default function ProductModal({ product, onClose }) {
  const [loading, setLoading] = useState(false);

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs select-none"
      onClick={onClose}
    >
      <div 
        className="relative bg-brand-bg w-full max-w-3xl overflow-hidden text-brand-black flex flex-col md:flex-row border border-brand-border"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-brand-black hover:opacity-60 transition-opacity"
          aria-label="Close product view"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image */}
        <div className="md:w-1/2 aspect-[3/4] bg-brand-cream">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="md:w-1/2 p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-widest text-brand-mutedGray font-medium block">
              {product.category} Collection
            </span>

            <h3 className="text-2xl sm:text-3xl font-light tracking-tight text-brand-black">
              {product.name}
            </h3>

            <span className="text-xl font-semibold text-brand-black block">
              {product.price}
            </span>

            <p className="text-xs sm:text-sm text-brand-mutedGray leading-relaxed font-light">
              {product.description}
            </p>

            <div className="pt-4 border-t border-brand-border space-y-1 text-xs text-brand-mutedGray">
              <p>• Wholesale bulk orders & size packs available</p>
              <p>• Direct store pickup at Hiranagar store</p>
            </div>
          </div>

          <div className="pt-6">
            <button
              onClick={onEnquire}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-brand-black text-white text-xs uppercase tracking-widest font-semibold py-4 hover:bg-neutral-800 active:bg-neutral-900 transition-colors disabled:opacity-70"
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
  );
}
