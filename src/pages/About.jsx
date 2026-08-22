import React from 'react';
import { Crown, Gem, ShieldCheck, PhoneCall, ShoppingBag } from 'lucide-react';

export const About = ({ setActiveTab }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-16">
      
      {/* Hero Header */}
      <div className="text-center space-y-4 pt-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-glow-card border border-glow-gold/40 text-glow-gold text-xs font-semibold">
          <Crown className="w-3.5 h-3.5" />
          <span>The Royalty Experience</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-glow-cream">
          About <span className="text-gold-gradient">DaGlow</span> Store
        </h1>
        <p className="text-xs sm:text-sm text-glow-muted max-w-lg mx-auto leading-relaxed">
          Where effortless elegance meets high-performing beauty, hair, apparel, and accessories.
        </p>
      </div>

      {/* Main Brand Story Card */}
      <div className="bg-glow-card/80 border border-glow-gold/30 rounded-3xl p-8 sm:p-12 space-y-6 shadow-glow-card relative overflow-hidden">
        <div className="ambient-glow-top"></div>

        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full p-2 border-2 border-glow-gold/60 flex-shrink-0">
            <img src="/logo.png" alt="DaGlow Logo" className="w-full h-full object-cover rounded-full" />
          </div>

          <div className="space-y-4 text-center md:text-left">
            <h2 className="font-serif text-2xl font-bold text-glow-cream">
              Beauty • Fashion • Lifestyle
            </h2>
            <p className="text-xs sm:text-sm text-glow-cream/90 leading-relaxed">
              At <strong className="text-glow-gold">DaGlow</strong>, we believe every individual deserves to step out looking and feeling like absolute royalty without breaking the bank. 
            </p>
            <p className="text-xs sm:text-sm text-glow-cream/80 leading-relaxed">
              Our curated boutique brings you the finest in skin-glowing serums, melt-in HD frontal wigs, vivid makeup pigments, stylish clothing, and anti-tarnish jewelry. Every order is handled with personal care for a seamless luxury shopping experience.
            </p>
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="pt-8 border-t border-glow-border/50 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-4 rounded-2xl bg-[#0B0B0E]/60 border border-glow-border/40 text-center space-y-2">
            <Crown className="w-6 h-6 text-glow-gold mx-auto" />
            <h4 className="font-serif text-sm font-bold text-glow-cream">Classy & Minimal</h4>
            <p className="text-xs text-glow-muted">Chic designs that elevate your everyday aesthetic.</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#0B0B0E]/60 border border-glow-border/40 text-center space-y-2">
            <Gem className="w-6 h-6 text-glow-gold mx-auto" />
            <h4 className="font-serif text-sm font-bold text-glow-cream">Affordable Luxury</h4>
            <p className="text-xs text-glow-muted">High-end quality crafted for budget perfection.</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#0B0B0E]/60 border border-glow-border/40 text-center space-y-2">
            <ShieldCheck className="w-6 h-6 text-glow-gold mx-auto" />
            <h4 className="font-serif text-sm font-bold text-glow-cream">Trusted Online Shop</h4>
            <p className="text-xs text-glow-muted">Direct communication & swift nationwide shipping.</p>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="text-center p-8 rounded-3xl bg-gradient-to-r from-glow-card via-[#1A1822] to-glow-card border border-glow-gold/20 space-y-4">
        <h3 className="font-serif text-xl font-bold text-glow-cream">
          Ready to enhance your glow?
        </h3>
        <p className="text-xs text-glow-muted">
          Connect with us or explore our full shop catalog now!
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <button
            onClick={() => { setActiveTab('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="px-6 py-3 rounded-full gold-gradient-bg text-glow-dark font-bold text-xs uppercase flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Explore Shop</span>
          </button>
          <button
            onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="px-6 py-3 rounded-full bg-glow-card border border-glow-gold/40 text-glow-gold font-bold text-xs uppercase flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Contact Store</span>
          </button>
        </div>
      </div>

    </div>
  );
};
