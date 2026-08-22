import React from 'react';
import { Sparkles, Heart, ShieldCheck, Truck, ShoppingBag } from 'lucide-react';

export const Footer = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#08080A] border-t border-glow-gold/20 pt-16 pb-24 md:pb-12 text-glow-cream/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Trust badges banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 mb-12 border-b border-glow-border/40 text-center">
          <div className="flex flex-col items-center space-y-2 p-4 rounded-2xl bg-glow-card/40 border border-glow-border/30">
            <ShieldCheck className="w-8 h-8 text-glow-gold" />
            <h4 className="font-serif text-sm font-semibold text-glow-cream">100% Authentic Quality</h4>
            <p className="text-xs text-glow-muted">Handpicked luxury beauty, hair, & fashion pieces.</p>
          </div>
          <div className="flex flex-col items-center space-y-2 p-4 rounded-2xl bg-glow-card/40 border border-glow-border/30">
            <ShoppingBag className="w-8 h-8 text-glow-gold" />
            <h4 className="font-serif text-sm font-semibold text-glow-cream">Seamless Direct Checkout</h4>
            <p className="text-xs text-glow-muted">Instant order processing & order confirmation.</p>
          </div>
          <div className="flex flex-col items-center space-y-2 p-4 rounded-2xl bg-glow-card/40 border border-glow-border/30">
            <Truck className="w-8 h-8 text-glow-gold" />
            <h4 className="font-serif text-sm font-semibold text-glow-cream">Nationwide Fast Delivery</h4>
            <p className="text-xs text-glow-muted">Swift and secure packaging to your doorstep.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="DaGlow Logo" className="w-10 h-10 rounded-full border border-glow-gold/50" />
              <span className="font-serif text-xl font-bold text-gold-gradient">DaGlow</span>
            </div>
            <p className="text-xs text-glow-muted leading-relaxed">
              Elevating your beauty and lifestyle with affordable luxury skincare, human hair, high-definition makeup, classy apparel, and accessories.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm font-semibold text-glow-cream mb-4 border-b border-glow-gold/30 pb-2 inline-block">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-glow-muted">
              <li>
                <button onClick={() => { setActiveTab('home'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-glow-gold transition-colors">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('shop'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-glow-gold transition-colors">
                  Browse Shop
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('feed'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-glow-gold transition-colors">
                  News & Feed Drops
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('about'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-glow-gold transition-colors">
                  Our Story
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('contact'); window.scrollTo({top:0, behavior:'smooth'}); }} className="hover:text-glow-gold transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif text-sm font-semibold text-glow-cream mb-4 border-b border-glow-gold/30 pb-2 inline-block">
              Categories
            </h4>
            <ul className="space-y-2.5 text-xs text-glow-muted">
              <li>Skincare & Serums</li>
              <li>Human Hair & HD Lace Wigs</li>
              <li>Makeup & Glosses</li>
              <li>Classy Apparel & Dresses</li>
              <li>Luxury Accessories</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-sm font-semibold text-glow-cream mb-4 border-b border-glow-gold/30 pb-2 inline-block">
              Store Info
            </h4>
            <div className="space-y-3 text-xs text-glow-muted">
              <p><strong className="text-glow-cream">Hours:</strong> Mon - Sat: 8:00 AM - 9:00 PM</p>
              <p><strong className="text-glow-cream">Delivery:</strong> Nationwide Shipping Available</p>
              <p className="text-glow-gold text-[11px] font-medium pt-1">
                Classy • Minimal • Girly • Luxury
              </p>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-glow-border/40 flex flex-col md:flex-row items-center justify-between text-xs text-glow-muted gap-4">
          <p>© {new Date().getFullYear()} DaGlow Store. All rights reserved.</p>
          <div className="flex items-center gap-1 text-[11px]">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
            <span>for DaGlow Royalty</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
