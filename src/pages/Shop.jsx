import React, { useState } from 'react';
import { Search, ArrowUpDown, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const Shop = ({ selectedCategory, setSelectedCategory, searchQuery, setSearchQuery }) => {
  const { products } = useStore();
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'price-low', 'price-high', 'name'

  const categories = ['All', 'Skincare', 'Hair', 'Makeup', 'Clothing', 'Accessories'];

  // Filter products based on Category & Search Query
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All' || product.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  return (
    <div className="space-y-6 sm:space-y-8 pb-16">
      {/* Header Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#14141A] via-[#1E1C24] to-[#14141A] border border-glow-gold/30 p-6 sm:p-12 text-center space-y-2 sm:space-y-3 overflow-hidden">
        <div className="ambient-glow-top"></div>
        <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-glow-gold">
          Exclusive Catalog
        </span>
        <h1 className="font-serif text-2xl sm:text-5xl font-bold text-glow-cream">
          The <span className="text-gold-gradient">DaGlow</span> Shop
        </h1>
        <p className="text-xs sm:text-sm text-glow-muted max-w-lg mx-auto">
          Discover our full collection of skincare, virgin human hair, glam makeup, apparel, and jewelry. Tap any product to view details & buy!
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="space-y-3 sm:space-y-4">
        {/* Category Pills - Smooth horizontal scroll on mobile */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? 'gold-gradient-bg text-glow-dark shadow-gold-sm'
                    : 'bg-glow-card/70 border border-glow-border/60 text-glow-cream/80 hover:text-glow-gold hover:border-glow-gold/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-glow-card/60 p-3 sm:p-4 rounded-2xl border border-glow-border/50">
          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Search by name, category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-glow-dark border border-glow-border text-glow-cream text-xs rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-glow-gold"
            />
            <Search className="w-4 h-4 text-glow-muted absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          {/* Result Count & Sort Selector */}
          <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-3">
            <span className="text-[11px] sm:text-xs text-glow-muted font-medium">
              Showing <strong className="text-glow-gold">{sortedProducts.length}</strong> items
            </span>

            <div className="flex items-center gap-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-glow-gold" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-glow-dark border border-glow-border text-glow-cream text-[11px] sm:text-xs rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-glow-gold cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Product Name (A-Z)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid - 2 columns on mobile, 4 columns on desktop */}
      {sortedProducts.length === 0 ? (
        <div className="py-16 text-center space-y-4 bg-glow-card/30 rounded-3xl border border-glow-border">
          <ShoppingBag className="w-12 h-12 text-glow-muted mx-auto stroke-[1.5]" />
          <h3 className="font-serif text-lg sm:text-xl text-glow-cream">No products found</h3>
          <p className="text-xs text-glow-muted">
            Try adjusting your search terms or selecting a different category.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-6 py-2 rounded-full gold-gradient-bg text-glow-dark text-xs font-bold"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
