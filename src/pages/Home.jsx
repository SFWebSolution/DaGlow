import React from 'react';
import { Sparkles, ArrowRight, ShoppingBag, PhoneCall, Newspaper } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const Home = ({ setActiveTab, setSelectedCategory }) => {
  const { products, feedPosts } = useStore();

  const featuredProducts = products.filter((p) => p.featured || p.badge).slice(0, 6);
  const categories = [
    { name: 'Skincare', icon: '✨', count: products.filter(p => p.category === 'Skincare').length },
    { name: 'Hair', icon: '👑', count: products.filter(p => p.category === 'Hair').length },
    { name: 'Makeup', icon: '💄', count: products.filter(p => p.category === 'Makeup').length },
    { name: 'Clothing', icon: '👗', count: products.filter(p => p.category === 'Clothing').length },
    { name: 'Accessories', icon: '💎', count: products.filter(p => p.category === 'Accessories').length },
  ];

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName);
    setActiveTab('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-12 sm:space-y-16 pb-12">
      
      {/* Hero Section */}
      <section className="relative min-h-[75vh] flex items-center justify-center overflow-hidden pt-4 sm:pt-6">
        {/* Ambient Top Glow */}
        <div className="ambient-glow-top"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-glow-card border border-glow-gold/40 text-glow-gold text-[10px] sm:text-xs font-semibold tracking-wide uppercase shadow-gold-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Affordable Luxury • Beauty & Style</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-glow-cream leading-[1.15]">
              Unveil Your Inner <span className="text-gold-gradient italic">Royalty</span>
            </h1>

            <p className="text-xs sm:text-base text-glow-cream/80 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Welcome to <strong className="text-glow-gold">DaGlow</strong> — your premium destination for luminous skincare, virgin human hair, glam makeup, chic fashion, and exquisite accessories. Select your items and order in seconds!
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={() => { setActiveTab('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="w-full sm:w-auto px-8 py-3.5 sm:py-4 rounded-full gold-gradient-bg hover:gold-gradient-bg-hover text-glow-dark font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 shadow-gold-lg flex items-center justify-center gap-2 group"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => { setActiveTab('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="w-full sm:w-auto px-8 py-3.5 sm:py-4 rounded-full bg-glow-card hover:bg-glow-cardHover border border-glow-gold/40 text-glow-gold font-bold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Contact Store</span>
              </button>
            </div>

            {/* Micro Stats */}
            <div className="pt-6 border-t border-glow-border/40 grid grid-cols-3 gap-2 sm:gap-4 max-w-md mx-auto lg:mx-0 text-center">
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold text-gold-gradient">100%</span>
                <p className="text-[9px] sm:text-[11px] text-glow-muted uppercase tracking-wider">Authentic Quality</p>
              </div>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold text-gold-gradient">24/7</span>
                <p className="text-[9px] sm:text-[11px] text-glow-muted uppercase tracking-wider">Dedicated Support</p>
              </div>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold text-gold-gradient">Fast</span>
                <p className="text-[9px] sm:text-[11px] text-glow-muted uppercase tracking-wider">Nationwide Delivery</p>
              </div>
            </div>

          </div>

          {/* Right Logo & Visual Showcase */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-56 h-56 sm:w-96 sm:h-96 rounded-full p-3 sm:p-4 glass-card-gold flex items-center justify-center animate-float shadow-glow-card">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-glow-gold/60 relative">
                <img
                  src="/logo.png"
                  alt="DaGlow Royalty"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-center pb-4 sm:pb-6">
                  <span className="font-serif text-xs sm:text-lg font-bold text-glow-gold tracking-widest uppercase">
                    DaGlow Store
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Category Pills Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-1 mb-6">
          <h2 className="font-serif text-xl sm:text-3xl font-bold text-glow-cream">
            Explore Categories
          </h2>
          <p className="text-[11px] sm:text-xs text-glow-muted">Find exactly what your glow routine needs</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => handleCategoryClick(cat.name)}
              className="p-4 sm:p-5 rounded-2xl bg-glow-card/80 hover:bg-glow-card border border-glow-border/60 hover:border-glow-gold/60 transition-all duration-300 text-center space-y-1.5 group shadow-sm hover:shadow-gold-sm hover:-translate-y-1"
            >
              <div className="text-2xl sm:text-3xl group-hover:scale-110 transition-transform duration-300">
                {cat.icon}
              </div>
              <h3 className="font-serif text-xs sm:text-sm font-semibold text-glow-cream group-hover:text-glow-gold transition-colors">
                {cat.name}
              </h3>
              <span className="text-[9px] sm:text-[10px] text-glow-muted block">
                {cat.count} Product{cat.count !== 1 ? 's' : ''}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Latest Feed Announcement Highlight */}
      {feedPosts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-5 sm:p-8 rounded-3xl glass-card-gold relative overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-glow-gold font-serif text-base sm:text-lg font-bold">
                <Newspaper className="w-4 h-4 sm:w-5 sm:h-5 text-glow-gold" />
                <span>Store Updates & Feed Drops</span>
              </div>
              <button
                onClick={() => { setActiveTab('feed'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-[11px] sm:text-xs font-semibold text-glow-gold hover:underline flex items-center gap-1"
              >
                View All <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="bg-[#0B0B0E]/80 border border-glow-border/60 rounded-2xl p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] text-glow-muted">
                <span className="font-bold text-glow-gold">DaGlow Admin Announcement</span>
                <span>{new Date(feedPosts[0].createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-xs sm:text-sm text-glow-cream leading-relaxed font-medium">
                {feedPosts[0].content}
              </p>
              {feedPosts[0].image && (
                <img
                  src={feedPosts[0].image}
                  alt="Post Attachment"
                  className="max-h-52 w-full object-cover rounded-xl border border-glow-border/40"
                />
              )}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-glow-border/60 pb-3">
          <div>
            <h2 className="font-serif text-xl sm:text-3xl font-bold text-glow-cream">
              Trending Drops
            </h2>
            <p className="text-[11px] sm:text-xs text-glow-muted">Handpicked luxury items available for instant order</p>
          </div>
          <button
            onClick={() => { setActiveTab('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="px-4 py-2 rounded-full bg-glow-card border border-glow-gold/40 text-glow-gold font-semibold text-xs hover:bg-glow-cardHover transition-all flex items-center gap-1.5"
          >
            <span>View Full Shop</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Aesthetic Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden p-6 sm:p-12 text-center bg-gradient-to-r from-[#14141A] via-[#221F28] to-[#14141A] border border-glow-gold/30 space-y-3">
          <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-glow-gold mx-auto animate-pulse" />
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-gold-gradient">
            Classy. Minimal. Girly. Luxury.
          </h2>
          <p className="text-xs sm:text-sm text-glow-cream/80 max-w-xl mx-auto leading-relaxed">
            Every product at DaGlow is curated to give you that effortless expensive aesthetic without breaking your budget. Experience effortless online shopping today!
          </p>
          <div className="pt-2">
            <button
              onClick={() => { setActiveTab('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full gold-gradient-bg text-glow-dark font-bold text-xs uppercase tracking-wider hover:shadow-gold-lg transition-all"
            >
              <ShoppingBag className="w-4 h-4 text-glow-dark" />
              <span>Explore Collection</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
