import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Header = ({ activeTab, setActiveTab, searchQuery, setSearchQuery }) => {
  const { getCartCount, setIsCartOpen } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'feed', label: 'Feed & Updates' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0E]/90 backdrop-blur-md border-b border-glow-gold/20 transition-all duration-300">
      {/* Top Banner Announcement */}
      <div className="bg-gradient-to-r from-[#121217] via-[#D4AF37]/20 to-[#121217] text-xs text-glow-cream py-1.5 px-4 text-center border-b border-glow-gold/10 font-medium tracking-wide flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-glow-gold animate-pulse" />
        <span>Luxury Beauty, Hair & Fashion • Fast Nationwide Delivery</span>
        <Sparkles className="w-3.5 h-3.5 text-glow-gold animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-glow-gold/40 shadow-gold-sm group-hover:border-glow-gold transition-colors duration-300">
              <img 
                src="/logo.png" 
                alt="DaGlow Logo" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-tight text-gold-gradient group-hover:opacity-90 transition-opacity">
                DaGlow
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-glow-muted font-medium">
                Beauty • Fashion • Lifestyle
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 relative ${
                    isActive
                      ? 'text-glow-gold bg-glow-card border border-glow-gold/40 shadow-gold-sm'
                      : 'text-glow-cream/80 hover:text-glow-gold hover:bg-glow-card/50'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-glow-gold rounded-full shadow-[0_0_8px_#D4AF37]"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Search Bar */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Search Bar Input */}
            <div className="relative hidden lg:block w-48 xl:w-60">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'shop') setActiveTab('shop');
                }}
                className="w-full bg-glow-card/80 border border-glow-border/70 text-glow-cream text-xs rounded-full pl-9 pr-4 py-2 focus:outline-none focus:border-glow-gold/60 focus:ring-1 focus:ring-glow-gold/60 transition-all placeholder:text-glow-muted"
              />
              <Search className="w-3.5 h-3.5 text-glow-muted absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            {/* Shopping Cart Drawer Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-glow-card border border-glow-gold/30 hover:border-glow-gold text-glow-cream hover:text-glow-gold transition-all duration-300 shadow-gold-sm"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5 text-glow-gold" />
              {getCartCount() > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-glow-gold to-[#B8860B] text-glow-dark font-bold text-[11px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0B0B0E] shadow-sm animate-bounce">
                  {getCartCount()}
                </span>
              )}
            </button>

            {/* Mobile Navigation Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-glow-cream hover:text-glow-gold focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-glow-dark/95 border-b border-glow-gold/20 px-4 pt-3 pb-6 space-y-2">
          {/* Mobile Search Bar */}
          <div className="relative mb-3">
            <input
              type="text"
              placeholder="Search store..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== 'shop') setActiveTab('shop');
              }}
              className="w-full bg-glow-card border border-glow-border text-glow-cream text-sm rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-glow-gold"
            />
            <Search className="w-4 h-4 text-glow-muted absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'text-glow-gold bg-glow-card border border-glow-gold/40'
                    : 'text-glow-cream/90 hover:text-glow-gold hover:bg-glow-card/40'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
