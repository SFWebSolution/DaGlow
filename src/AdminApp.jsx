import React, { useState } from 'react';
import {
  Lock, KeyRound, LayoutDashboard, PlusCircle, Package, Newspaper,
  Trash2, Edit, Save, X, Sparkles, Check, Download, RefreshCw, Eye, EyeOff, ArrowUpRight, AlertCircle, LogOut, Upload, Image as ImageIcon
} from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { InstallAppModal } from './components/InstallAppModal';

function AdminDashboardContent() {
  const {
    products,
    feedPosts,
    addProduct,
    updateProduct,
    deleteProduct,
    addFeedPost,
    deleteFeedPost,
    resetToDefaults,
  } = useStore();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('daglow_admin_auth') === 'true';
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState(false);

  // Active Admin Tab: 'overview', 'products', 'add-product', 'feed'
  const [adminTab, setAdminTab] = useState('overview');

  // Product Form State (For Add & Edit)
  const [editingProductId, setEditingProductId] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    category: 'Skincare',
    price: '',
    originalPrice: '',
    badge: 'New',
    description: '',
    image: '',
    inStock: true,
    featured: false,
  });

  // Feed Form State
  const [feedContent, setFeedContent] = useState('');
  const [feedImage, setFeedImage] = useState('');
  const [postSuccess, setPostSuccess] = useState(false);

  // Password Verification Logic
  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === 'Ewaoluwa') {
      setIsAuthenticated(true);
      localStorage.setItem('daglow_admin_auth', 'true');
      setAuthError(false);
    } else {
      setAuthError(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('daglow_admin_auth');
  };

  // Image File Upload Helper
  const handleProductImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProductForm((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFeedImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFeedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Submit Product (Create or Update)
  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price) return;

    if (editingProductId) {
      updateProduct(editingProductId, {
        ...productForm,
        price: Number(productForm.price),
        originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : 0,
      });
      setEditingProductId(null);
    } else {
      addProduct({
        ...productForm,
        image: productForm.image || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop',
      });
    }

    // Reset Form
    setProductForm({
      name: '',
      category: 'Skincare',
      price: '',
      originalPrice: '',
      badge: 'New',
      description: '',
      image: '',
      inStock: true,
      featured: false,
    });
    setAdminTab('products');
  };

  // Start Edit Mode
  const startEditProduct = (p) => {
    setEditingProductId(p.id);
    setProductForm({
      name: p.name,
      category: p.category,
      price: p.price,
      originalPrice: p.originalPrice || '',
      badge: p.badge || '',
      description: p.description,
      image: p.image,
      inStock: p.inStock,
      featured: p.featured,
    });
    setAdminTab('add-product');
  };

  // Submit Feed Post
  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!feedContent.trim()) return;

    addFeedPost(feedContent, feedImage);
    setFeedContent('');
    setFeedImage('');
    setPostSuccess(true);
    setTimeout(() => setPostSuccess(false), 3000);
  };

  // Export JSON Data Backup
  const handleExportData = () => {
    const data = {
      products,
      feedPosts,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `daglow_store_backup_${Date.now()}.json`;
    a.click();
  };

  // Password Portal with Show/Hide Toggle
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-glow-dark flex items-center justify-center p-4 selection:bg-glow-gold selection:text-glow-dark">
        <div className="ambient-glow-top"></div>
        <div className="w-full max-w-md bg-glow-card/90 border border-glow-gold/40 rounded-3xl p-8 space-y-6 shadow-2xl relative z-10 backdrop-blur-xl">
          
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-full border-2 border-glow-gold/60 p-1 mx-auto overflow-hidden shadow-gold-sm">
              <img src="/logo.png" alt="DaGlow Logo" className="w-full h-full object-cover rounded-full" />
            </div>
            <h1 className="font-serif text-2xl font-bold text-gold-gradient">
              DaGlow Admin Portal
            </h1>
            <p className="text-xs text-glow-muted">
              Enter password to access store management dashboard
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-glow-muted uppercase tracking-wider mb-2">
                Admin Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter admin password..."
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className={`w-full bg-glow-dark border ${
                    authError ? 'border-red-500' : 'border-glow-border'
                  } text-glow-cream text-sm rounded-2xl pl-10 pr-10 py-3 focus:outline-none focus:border-glow-gold`}
                  autoFocus
                />
                <KeyRound className="w-4 h-4 text-glow-gold absolute left-3.5 top-1/2 -translate-y-1/2" />
                
                {/* Show/Hide Password Eye Button */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-glow-muted hover:text-glow-gold transition-colors p-1"
                  title={showPassword ? "Hide Password" : "Show Password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {authError && (
                <p className="text-xs text-red-400 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> Incorrect password. Please try again!
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl gold-gradient-bg hover:gold-gradient-bg-hover text-glow-dark font-bold text-xs uppercase tracking-wider transition-all shadow-gold-sm flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>Authenticate Dashboard</span>
            </button>
          </form>

          <div className="text-center pt-2">
            <a
              href="index.html"
              className="text-xs text-glow-muted hover:text-glow-gold transition-colors inline-flex items-center gap-1"
            >
              <span>Return to Client Store</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>
      </div>
    );
  }

  // Admin Dashboard Main Layout
  return (
    <div className="min-h-screen bg-glow-dark text-glow-cream flex flex-col md:flex-row">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-[#101016] border-r border-glow-gold/20 p-6 flex flex-col justify-between shrink-0">
        <div className="space-y-8">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="DaGlow Logo" className="w-10 h-10 rounded-full border border-glow-gold/50" />
            <div>
              <h2 className="font-serif text-lg font-bold text-gold-gradient">DaGlow Admin</h2>
              <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider">
                ● Live Connected
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            <button
              onClick={() => setAdminTab('overview')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all ${
                adminTab === 'overview'
                  ? 'gold-gradient-bg text-glow-dark shadow-gold-sm'
                  : 'text-glow-cream/80 hover:bg-glow-card'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Overview & Stats</span>
            </button>

            <button
              onClick={() => setAdminTab('products')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all ${
                adminTab === 'products'
                  ? 'gold-gradient-bg text-glow-dark shadow-gold-sm'
                  : 'text-glow-cream/80 hover:bg-glow-card'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>Manage Products ({products.length})</span>
            </button>

            <button
              onClick={() => {
                setEditingProductId(null);
                setProductForm({
                  name: '', category: 'Skincare', price: '', originalPrice: '',
                  badge: 'New', description: '', image: '', inStock: true, featured: false
                });
                setAdminTab('add-product');
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all ${
                adminTab === 'add-product'
                  ? 'gold-gradient-bg text-glow-dark shadow-gold-sm'
                  : 'text-glow-cream/80 hover:bg-glow-card'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span>{editingProductId ? 'Edit Product' : '+ Post New Product'}</span>
            </button>

            <button
              onClick={() => setAdminTab('feed')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all ${
                adminTab === 'feed'
                  ? 'gold-gradient-bg text-glow-dark shadow-gold-sm'
                  : 'text-glow-cream/80 hover:bg-glow-card'
              }`}
            >
              <Newspaper className="w-4 h-4" />
              <span>Text & News Feed ({feedPosts.length})</span>
            </button>
          </nav>
        </div>

        {/* Sidebar Footer Actions */}
        <div className="pt-6 border-t border-glow-border/40 space-y-3">
          <a
            href="index.html"
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-glow-card border border-glow-border text-xs text-glow-cream hover:text-glow-gold transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-glow-gold" />
            <span>View Live Store</span>
          </a>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-950/40 border border-red-500/30 text-xs text-red-400 hover:bg-red-900/50 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Log Out Admin</span>
          </button>
        </div>

      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 space-y-8 overflow-y-auto max-w-6xl">
        
        {/* OVERVIEW TAB */}
        {adminTab === 'overview' && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-3xl font-bold text-glow-cream">
                Dashboard <span className="text-gold-gradient">Overview</span>
              </h1>
              <p className="text-xs text-glow-muted">
                Quick statistics and management shortcuts for DaGlow online store
              </p>
            </div>

            {/* Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl bg-glow-card border border-glow-gold/30 space-y-2">
                <span className="text-xs font-semibold text-glow-muted uppercase tracking-wider">
                  Total Active Products
                </span>
                <p className="font-serif text-4xl font-bold text-gold-gradient">{products.length}</p>
                <p className="text-[11px] text-glow-muted">Reflecting live on client store</p>
              </div>

              <div className="p-6 rounded-3xl bg-glow-card border border-glow-gold/30 space-y-2">
                <span className="text-xs font-semibold text-glow-muted uppercase tracking-wider">
                  Total Feed Announcements
                </span>
                <p className="font-serif text-4xl font-bold text-gold-gradient">{feedPosts.length}</p>
                <p className="text-[11px] text-glow-muted">Timeline news updates</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="p-8 rounded-3xl bg-glow-card/60 border border-glow-border space-y-4">
              <h3 className="font-serif text-lg font-bold text-glow-cream">Quick Management Actions</h3>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => {
                    setEditingProductId(null);
                    setAdminTab('add-product');
                  }}
                  className="px-5 py-3 rounded-2xl gold-gradient-bg text-glow-dark font-bold text-xs uppercase"
                >
                  + Post New Product
                </button>
                <button
                  onClick={() => setAdminTab('feed')}
                  className="px-5 py-3 rounded-2xl bg-glow-card border border-glow-gold/40 text-glow-gold font-bold text-xs uppercase"
                >
                  + Post Text/News Announcement
                </button>
                <button
                  onClick={handleExportData}
                  className="px-5 py-3 rounded-2xl bg-glow-dark border border-glow-border text-glow-cream font-bold text-xs uppercase flex items-center gap-2"
                >
                  <Download className="w-4 h-4" /> Export Backup JSON
                </button>
                <button
                  onClick={resetToDefaults}
                  className="px-5 py-3 rounded-2xl bg-red-950/60 border border-red-500/40 text-red-300 font-bold text-xs uppercase flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" /> Reset Sample Data
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS LIST TAB */}
        {adminTab === 'products' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-3xl font-bold text-glow-cream">
                  Manage <span className="text-gold-gradient">Products</span>
                </h1>
                <p className="text-xs text-glow-muted">Edit prices, details, badges, or delete products</p>
              </div>
              <button
                onClick={() => {
                  setEditingProductId(null);
                  setProductForm({
                    name: '', category: 'Skincare', price: '', originalPrice: '',
                    badge: 'New', description: '', image: '', inStock: true, featured: false
                  });
                  setAdminTab('add-product');
                }}
                className="px-6 py-3 rounded-full gold-gradient-bg text-glow-dark font-bold text-xs uppercase shadow-gold-sm"
              >
                + Add Product
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="bg-glow-card border border-glow-border rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative aspect-square bg-[#111116]">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 text-[10px] uppercase font-bold bg-black/70 text-glow-gold px-2.5 py-1 rounded-md">
                      {p.category}
                    </span>
                    {p.badge && (
                      <span className="absolute top-3 right-3 text-[10px] uppercase font-bold bg-glow-gold text-glow-dark px-2.5 py-1 rounded-md">
                        {p.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-4 space-y-3">
                    <h4 className="font-serif font-bold text-glow-cream truncate">{p.name}</h4>
                    <p className="text-xs text-gold-gradient font-bold">₦{p.price.toLocaleString()}</p>
                    <p className="text-xs text-glow-muted line-clamp-2">{p.description}</p>

                    <div className="pt-3 border-t border-glow-border/40 flex items-center justify-between">
                      <button
                        onClick={() => startEditProduct(p)}
                        className="px-3 py-1.5 rounded-xl bg-glow-dark border border-glow-gold/40 text-glow-gold text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Edit className="w-3.5 h-3.5" /> Edit
                      </button>

                      <button
                        onClick={() => deleteProduct(p.id)}
                        className="px-3 py-1.5 rounded-xl bg-red-950/60 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ADD / EDIT PRODUCT TAB */}
        {adminTab === 'add-product' && (
          <div className="max-w-2xl bg-glow-card/90 border border-glow-gold/30 rounded-3xl p-8 space-y-6 shadow-2xl">
            <div>
              <h1 className="font-serif text-2xl font-bold text-glow-cream">
                {editingProductId ? 'Edit Product Details' : 'Post New Product to Store'}
              </h1>
              <p className="text-xs text-glow-muted">
                Fills will immediately reflect on the live shop feed for your customers
              </p>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-glow-muted uppercase tracking-wider mb-1">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Glowing Skin Serum"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  className="w-full bg-glow-dark border border-glow-border text-glow-cream text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-glow-gold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-glow-muted uppercase tracking-wider mb-1">
                    Category *
                  </label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    className="w-full bg-glow-dark border border-glow-border text-glow-cream text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-glow-gold"
                  >
                    <option value="Skincare">Skincare</option>
                    <option value="Hair">Hair</option>
                    <option value="Makeup">Makeup</option>
                    <option value="Clothing">Clothing</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-glow-muted uppercase tracking-wider mb-1">
                    Price (₦ Naira) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 15000"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    className="w-full bg-glow-dark border border-glow-border text-glow-cream text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-glow-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-glow-muted uppercase tracking-wider mb-1">
                    Original Price (Optional Slash)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 18000"
                    value={productForm.originalPrice}
                    onChange={(e) => setProductForm({ ...productForm, originalPrice: e.target.value })}
                    className="w-full bg-glow-dark border border-glow-border text-glow-cream text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-glow-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-glow-muted uppercase tracking-wider mb-1">
                    Badge Tag (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Best Seller, Hot Drop, New"
                    value={productForm.badge}
                    onChange={(e) => setProductForm({ ...productForm, badge: e.target.value })}
                    className="w-full bg-glow-dark border border-glow-border text-glow-cream text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-glow-gold"
                  />
                </div>
              </div>

              {/* Product Image Section: File Upload OR Image URL */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-glow-muted uppercase tracking-wider">
                  Product Image (Upload File or Image URL)
                </label>
                
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  {/* File Upload Button */}
                  <label className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-glow-card border border-glow-gold/40 text-glow-gold hover:bg-glow-cardHover text-xs font-semibold cursor-pointer flex items-center justify-center gap-2">
                    <Upload className="w-4 h-4" />
                    <span>Upload Image File</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProductImageUpload}
                      className="hidden"
                    />
                  </label>

                  <span className="text-xs text-glow-muted font-medium">or</span>

                  {/* Image URL Input */}
                  <input
                    type="url"
                    placeholder="Paste Image URL (https://...)"
                    value={productForm.image}
                    onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                    className="flex-1 w-full bg-glow-dark border border-glow-border text-glow-cream text-xs rounded-xl px-4 py-2.5 focus:outline-none focus:border-glow-gold"
                  />
                </div>

                {/* Image Preview Box */}
                {productForm.image && (
                  <div className="mt-2 relative w-28 h-28 rounded-2xl overflow-hidden border border-glow-gold/40">
                    <img src={productForm.image} alt="Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setProductForm({ ...productForm, image: '' })}
                      className="absolute top-1 right-1 p-1 bg-black/70 rounded-full text-glow-cream hover:text-red-400"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-glow-muted uppercase tracking-wider mb-1">
                  Product Description
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe features, benefits, or hair length details..."
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  className="w-full bg-glow-dark border border-glow-border text-glow-cream text-xs rounded-xl px-4 py-3 focus:outline-none focus:border-glow-gold resize-none"
                ></textarea>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-glow-cream cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.inStock}
                    onChange={(e) => setProductForm({ ...productForm, inStock: e.target.checked })}
                    className="rounded accent-glow-gold"
                  />
                  <span>In Stock</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-glow-cream cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.featured}
                    onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                    className="rounded accent-glow-gold"
                  />
                  <span>Feature on Home Page</span>
                </label>
              </div>

              <div className="pt-4 flex gap-4">
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-2xl gold-gradient-bg text-glow-dark font-bold text-xs uppercase shadow-gold-sm"
                >
                  {editingProductId ? 'Save Product Changes' : 'Publish Product to Store'}
                </button>

                <button
                  type="button"
                  onClick={() => setAdminTab('products')}
                  className="px-6 py-3.5 rounded-2xl bg-glow-dark border border-glow-border text-glow-cream text-xs font-bold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* FEED / TEXT ANNOUNCEMENTS TAB */}
        {adminTab === 'feed' && (
          <div className="space-y-8">
            <div>
              <h1 className="font-serif text-3xl font-bold text-glow-cream">
                Post <span className="text-gold-gradient">News & Text Announcements</span>
              </h1>
              <p className="text-xs text-glow-muted">
                Post text-only updates or text + image drop announcements directly to the customer feed
              </p>
            </div>

            {/* Create Post Card */}
            <div className="max-w-2xl bg-glow-card/90 border border-glow-gold/30 rounded-3xl p-6 space-y-4">
              <h3 className="font-serif text-lg font-bold text-glow-cream">Create New Announcement</h3>
              
              {postSuccess && (
                <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Post published live to customer Feed!</span>
                </div>
              )}

              <form onSubmit={handleCreatePost} className="space-y-4">
                <textarea
                  rows={4}
                  required
                  placeholder="What would you like to post or announce? e.g. ✨ NEW ARRIVAL RESTOCK IS LIVE! Order now..."
                  value={feedContent}
                  onChange={(e) => setFeedContent(e.target.value)}
                  className="w-full bg-glow-dark border border-glow-border text-glow-cream text-xs rounded-xl p-4 focus:outline-none focus:border-glow-gold resize-none"
                ></textarea>

                {/* Image Upload or URL for Feed */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-glow-muted uppercase tracking-wider">
                    Post Image (Optional File or URL)
                  </label>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <label className="w-full sm:w-auto px-4 py-2 rounded-xl bg-glow-card border border-glow-gold/40 text-glow-gold hover:bg-glow-cardHover text-xs font-semibold cursor-pointer flex items-center justify-center gap-2">
                      <Upload className="w-4 h-4" />
                      <span>Upload Image</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFeedImageUpload}
                        className="hidden"
                      />
                    </label>

                    <span className="text-xs text-glow-muted">or</span>

                    <input
                      type="url"
                      placeholder="Paste Image URL (https://...)"
                      value={feedImage}
                      onChange={(e) => setFeedImage(e.target.value)}
                      className="flex-1 w-full bg-glow-dark border border-glow-border text-glow-cream text-xs rounded-xl px-4 py-2 focus:outline-none focus:border-glow-gold"
                    />
                  </div>

                  {feedImage && (
                    <div className="mt-2 relative w-24 h-24 rounded-xl overflow-hidden border border-glow-border">
                      <img src={feedImage} alt="Attachment Preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => setFeedImage('')}
                        className="absolute top-1 right-1 p-1 bg-black/70 rounded-full text-glow-cream hover:text-red-400"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-2xl gold-gradient-bg text-glow-dark font-bold text-xs uppercase shadow-gold-sm"
                >
                  Publish Announcement
                </button>
              </form>
            </div>

            {/* Timeline Posts List */}
            <div className="max-w-2xl space-y-4">
              <h3 className="font-serif text-lg font-bold text-glow-cream">Active Feed Posts ({feedPosts.length})</h3>
              {feedPosts.map((post) => (
                <div
                  key={post.id}
                  className="p-5 rounded-2xl bg-glow-card border border-glow-border space-y-3 flex items-start justify-between gap-4"
                >
                  <div className="space-y-2 flex-1">
                    <span className="text-[10px] text-glow-muted">
                      {new Date(post.createdAt).toLocaleString()}
                    </span>
                    <p className="text-xs text-glow-cream leading-relaxed font-medium">
                      {post.content}
                    </p>
                    {post.image && (
                      <img src={post.image} alt="Attachment" className="max-h-40 rounded-xl object-cover" />
                    )}
                  </div>

                  <button
                    onClick={() => deleteFeedPost(post.id)}
                    className="p-2 rounded-xl bg-red-950/60 border border-red-500/30 text-red-400 hover:text-red-300"
                    title="Delete Post"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

    </div>
  );
}

export default function AdminApp() {
  return (
    <StoreProvider>
      <AdminDashboardContent />
      <InstallAppModal isAdmin={true} />
    </StoreProvider>
  );
}
