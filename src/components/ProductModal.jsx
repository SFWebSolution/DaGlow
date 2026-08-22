import React, { useState } from 'react';
import { X, ShoppingBag, Zap, Minus, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ProductModal = () => {
  const { selectedProduct, setSelectedProduct, addToCart, generateSingleProductWhatsAppLink, setIsCartOpen } = useStore();
  const [quantity, setQuantity] = useState(1);

  if (!selectedProduct) return null;

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity);
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  const handleQuickBuy = () => {
    const link = generateSingleProductWhatsAppLink(selectedProduct);
    window.open(link, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-glow-card border border-glow-gold/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/70 text-glow-cream hover:text-glow-gold transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image */}
        <div className="w-full md:w-1/2 aspect-square max-h-72 sm:max-h-none bg-[#111116] relative shrink-0">
          <img
            src={selectedProduct.image || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop'}
            alt={selectedProduct.name}
            className="w-full h-full object-cover"
          />
          {selectedProduct.badge && (
            <span className="absolute top-3 left-3 bg-gradient-to-r from-glow-gold to-[#B8860B] text-glow-dark font-bold text-[10px] uppercase px-2.5 py-1 rounded-full">
              {selectedProduct.badge}
            </span>
          )}
        </div>

        {/* Product Info */}
        <div className="w-full md:w-1/2 p-5 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-glow-gold">
                {selectedProduct.category}
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-glow-cream mt-0.5">
                {selectedProduct.name}
              </h2>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-xl sm:text-2xl font-bold text-gold-gradient">
                ₦{selectedProduct.price.toLocaleString()}
              </span>
              {selectedProduct.originalPrice > selectedProduct.price && (
                <span className="text-xs text-glow-muted line-through">
                  ₦{selectedProduct.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            <p className="text-xs sm:text-sm text-glow-cream/80 leading-relaxed border-t border-glow-border/40 pt-3">
              {selectedProduct.description}
            </p>

            {/* Quantity Selector */}
            <div className="pt-2 flex items-center justify-between sm:justify-start gap-4">
              <span className="text-xs font-semibold text-glow-muted uppercase tracking-wider">
                Quantity:
              </span>
              <div className="flex items-center border border-glow-border rounded-xl bg-glow-dark/60">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-2 text-glow-cream hover:text-glow-gold transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 text-sm font-semibold text-glow-cream">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-2 text-glow-cream hover:text-glow-gold transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-3 border-t border-glow-border/40">
            <button
              onClick={handleAddToCart}
              className="w-full py-3 sm:py-3.5 rounded-2xl gold-gradient-bg hover:gold-gradient-bg-hover text-glow-dark font-bold text-xs sm:text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-gold-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Cart (₦{(selectedProduct.price * quantity).toLocaleString()})</span>
            </button>

            <button
              onClick={handleQuickBuy}
              className="w-full py-2.5 sm:py-3 rounded-2xl bg-glow-dark hover:bg-glow-card border border-glow-gold/40 text-glow-gold font-semibold text-xs transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 fill-glow-gold" />
              <span>Instant Buy Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
