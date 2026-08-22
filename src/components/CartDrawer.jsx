import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    getCartTotal,
    generateWhatsAppCheckoutLink,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');

  if (!isCartOpen) return null;

  const totalAmount = getCartTotal();
  const checkoutUrl = generateWhatsAppCheckoutLink(customerName, deliveryAddress);

  const handleCheckout = () => {
    window.open(checkoutUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/85 backdrop-blur-md animate-fadeIn">
      <div
        className="absolute inset-0"
        onClick={() => setIsCartOpen(false)}
      ></div>

      <div className="fixed inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-[#121217] border-l border-glow-gold/30 shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-glow-border/60 flex items-center justify-between bg-glow-card/40">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-glow-card border border-glow-gold/40 text-glow-gold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-base sm:text-lg font-bold text-glow-cream">
                  Your Luxury Cart
                </h2>
                <p className="text-[11px] text-glow-muted">
                  {cart.length} item{cart.length !== 1 ? 's' : ''} selected
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-full text-glow-cream/80 hover:text-glow-gold hover:bg-glow-card transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-glow-card border border-glow-border flex items-center justify-center text-glow-muted">
                  <ShoppingBag className="w-8 h-8 sm:w-10 sm:h-10 stroke-[1.5]" />
                </div>
                <h3 className="font-serif text-base sm:text-lg text-glow-cream font-medium">
                  Your cart is empty
                </h3>
                <p className="text-xs text-glow-muted max-w-xs">
                  Explore our luxury skincare, hair, makeup, clothing, and accessories collections to get glowing!
                </p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-6 py-2.5 rounded-full gold-gradient-bg text-glow-dark font-bold text-xs shadow-gold-sm"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3 p-3 rounded-2xl bg-glow-card/60 border border-glow-border/50 items-center justify-between"
                >
                  <img
                    src={item.product.image || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop'}
                    alt={item.product.name}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover border border-glow-border/40 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-semibold text-glow-cream truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-gold-gradient font-bold mt-0.5">
                      ₦{item.product.price.toLocaleString()}
                    </p>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 mt-1.5">
                      <div className="flex items-center border border-glow-border rounded-lg bg-glow-dark">
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                          className="p-1 text-glow-cream hover:text-glow-gold"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-semibold text-glow-cream">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          className="p-1 text-glow-cream hover:text-glow-gold"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-1 text-red-400/80 hover:text-red-400"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold text-glow-cream">
                      ₦{(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Checkout Area & Details Form */}
          {cart.length > 0 && (
            <div className="p-4 sm:p-6 border-t border-glow-border/60 bg-glow-card/40 space-y-3 pb-8 md:pb-6">
              {/* Optional Name & Address Fields */}
              <div className="space-y-2">
                <label className="block text-[10px] sm:text-[11px] font-semibold text-glow-muted uppercase tracking-wider">
                  Delivery Details (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-glow-dark border border-glow-border text-glow-cream text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-glow-gold"
                />
                <input
                  type="text"
                  placeholder="Delivery Address / City"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full bg-glow-dark border border-glow-border text-glow-cream text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-glow-gold"
                />
              </div>

              {/* Total Calculation */}
              <div className="pt-2 border-t border-glow-border/40 flex items-center justify-between">
                <span className="text-xs text-glow-muted font-medium">Grand Total</span>
                <span className="font-serif text-lg sm:text-xl font-bold text-gold-gradient">
                  ₦{totalAmount.toLocaleString()}
                </span>
              </div>

              {/* Clean Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full py-3.5 rounded-2xl gold-gradient-bg hover:gold-gradient-bg-hover text-glow-dark font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-gold-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[10px] text-center text-glow-muted flex items-center justify-center gap-1">
                <Sparkles className="w-3 h-3 text-glow-gold" />
                <span>Prepares your order details for instant confirmation</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
