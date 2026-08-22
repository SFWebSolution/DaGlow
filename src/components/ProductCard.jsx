import React from 'react';
import { ShoppingBag, Eye, Zap } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ProductCard = ({ product }) => {
  const { setSelectedProduct, addToCart, generateSingleProductWhatsAppLink, setIsCartOpen } = useStore();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
    setIsCartOpen(true);
  };

  const handleQuickBuy = (e) => {
    e.stopPropagation();
    const link = generateSingleProductWhatsAppLink(product);
    window.open(link, '_blank');
  };

  return (
    <div
      onClick={() => setSelectedProduct(product)}
      className="group relative bg-glow-card/70 hover:bg-glow-card rounded-2xl border border-glow-border/60 hover:border-glow-gold/40 transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer hover:shadow-glow-card hover:-translate-y-1"
    >
      {/* Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#111116]">
        <img
          src={product.image || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Badge Overlay */}
        {product.badge && (
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-gradient-to-r from-glow-gold to-[#B8860B] text-glow-dark font-bold text-[9px] sm:text-[10px] uppercase tracking-wider px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full shadow-md">
            {product.badge}
          </span>
        )}

        {/* Out of Stock overlay */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center">
            <span className="text-[10px] sm:text-xs font-semibold text-red-400 bg-red-950/80 px-2.5 py-1 rounded-full border border-red-500/30">
              Sold Out
            </span>
          </div>
        )}

        {/* Category Pill */}
        <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 text-[9px] sm:text-[10px] font-medium text-glow-cream/90 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/10">
          {product.category}
        </span>

        {/* Quick View Floating Eye Icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSelectedProduct(product);
          }}
          className="absolute top-2 right-2 sm:top-3 sm:right-3 p-1.5 sm:p-2 bg-black/60 hover:bg-glow-gold hover:text-glow-dark text-glow-cream rounded-full backdrop-blur-md transition-all duration-300 opacity-0 group-hover:opacity-100"
          title="Quick View"
        >
          <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>

      {/* Content Area */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between space-y-2 sm:space-y-3">
        <div>
          <h3 className="font-serif text-xs sm:text-base font-semibold text-glow-cream group-hover:text-glow-gold transition-colors line-clamp-1 leading-tight">
            {product.name}
          </h3>
          <p className="text-[11px] sm:text-xs text-glow-muted mt-1 line-clamp-2 leading-tight hidden sm:block">
            {product.description}
          </p>
        </div>

        {/* Price & Action Row */}
        <div className="pt-2 border-t border-glow-border/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="font-serif text-sm sm:text-lg font-bold text-gold-gradient">
              ₦{product.price.toLocaleString()}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-[10px] sm:text-xs text-glow-muted line-through">
                ₦{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto">
            {/* Quick Buy Button */}
            <button
              onClick={handleQuickBuy}
              className="flex-1 sm:flex-initial px-2 py-1.5 rounded-xl bg-glow-dark hover:bg-glow-card border border-glow-gold/40 text-glow-gold font-semibold text-[10px] sm:text-xs transition-all duration-300 flex items-center justify-center gap-1"
              title="Buy Now"
            >
              <Zap className="w-3 h-3 fill-glow-gold" />
              <span>Buy</span>
            </button>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1 sm:flex-initial px-2.5 py-1.5 rounded-xl gold-gradient-bg hover:gold-gradient-bg-hover text-glow-dark font-semibold text-[10px] sm:text-xs transition-all duration-300 flex items-center justify-center gap-1 shadow-gold-sm disabled:opacity-50"
            >
              <ShoppingBag className="w-3 h-3" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
