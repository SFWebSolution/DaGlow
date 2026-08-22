import React from 'react';
import { Home, ShoppingBag, Newspaper, Info, PhoneCall, ShoppingCart } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const MobileNav = ({ activeTab, setActiveTab }) => {
  const { getCartCount, setIsCartOpen } = useStore();

  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'shop', label: 'Shop', icon: ShoppingBag },
    { id: 'feed', label: 'Feed', icon: Newspaper },
    { id: 'about', label: 'About', icon: Info },
    { id: 'contact', label: 'Contact', icon: PhoneCall },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B0B0E]/95 backdrop-blur-xl border-t border-glow-gold/20 px-2 py-2">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all duration-300 relative ${
                isActive
                  ? 'text-glow-gold scale-105 font-bold'
                  : 'text-glow-muted hover:text-glow-cream'
              }`}
            >
              <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'text-glow-gold stroke-[2.5]' : ''}`} />
              <span className="text-[10px] tracking-tight">{tab.label}</span>
              {isActive && (
                <span className="w-1 h-1 bg-glow-gold rounded-full mt-0.5 shadow-[0_0_6px_#D4AF37]"></span>
              )}
            </button>
          );
        })}

        {/* Quick Cart Button on Mobile Nav */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center py-1 px-3 text-glow-cream hover:text-glow-gold transition-colors"
        >
          <div className="relative">
            <ShoppingCart className="w-5 h-5 text-glow-gold" />
            {getCartCount() > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-glow-gold text-glow-dark font-bold text-[9px] w-4 h-4 rounded-full flex items-center justify-center border border-glow-dark">
                {getCartCount()}
              </span>
            )}
          </div>
          <span className="text-[10px] text-glow-muted">Cart</span>
        </button>
      </div>
    </div>
  );
};
