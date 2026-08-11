import React, { useState } from 'react';
import { products } from '../data/products';
import ProductModal from './ProductModal';
import { handleWhatsAppEnquiry } from '../utils/whatsappEnquiry';

export default function FeaturedCollection() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Strictly WOMEN, MEN, and KIDS
  const categories = ['ALL', 'WOMEN', 'MEN', 'KIDS'];

  const filteredProducts = activeCategory === 'ALL'
    ? products
    : products.filter(p => p.category.toUpperCase() === activeCategory);

  const handleWhatsAppClick = async (product, e) => {
    e.stopPropagation();
    await handleWhatsAppEnquiry(product);
  };

  return (
    <section id="collections" className="py-16 sm:py-24 lg:py-32 bg-brand-bg text-brand-black border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-light tracking-tight uppercase text-brand-black">
              Latest Arrivals
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-brand-mutedGray font-light">
              Fresh drops across Women, Men & Kids collections.
            </p>
          </div>

          {/* Clean Category Filter Tabs */}
          <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar pb-1 border-b sm:border-b-0 border-brand-border/60">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs sm:text-sm uppercase tracking-widest px-4 py-2 font-medium transition-all whitespace-nowrap min-h-[44px] flex items-center justify-center rounded-none ${
                  activeCategory === cat
                    ? 'bg-brand-black text-white font-semibold shadow-xs'
                    : 'bg-transparent text-brand-mutedGray hover:text-brand-black hover:bg-brand-cream/60'
                }`}
              >
                {cat === 'ALL' ? 'ALL COLLECTIONS' : `${cat}'S SECTION`}
              </button>
            ))}
          </div>
        </div>

        {/* Clean Product Grid - NO Image Badges */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-8">
          {filteredProducts.map((product, idx) => (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="group cursor-pointer flex flex-col space-y-2.5 active:opacity-90"
            >
              {/* Product Aspect 3:4 Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-brand-cream border border-brand-border/60">
                <img
                  src={product.image}
                  alt={product.name}
                  loading={idx < 4 ? "eager" : "lazy"}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              {/* Clean Product Details */}
              <div className="space-y-1">
                <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-brand-mutedGray block font-semibold">
                  {product.category}
                </span>

                <h3 className="text-xs sm:text-sm lg:text-base font-medium text-brand-black line-clamp-2 leading-snug break-words">
                  {product.name}
                </h3>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs sm:text-sm font-semibold text-brand-black">
                    {product.price}
                  </span>

                  <button
                    onClick={(e) => handleWhatsAppClick(product, e)}
                    className="text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-brand-black hover:opacity-60 active:opacity-40 min-h-[40px] px-1 flex items-center justify-end"
                  >
                    Enquire →
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}
