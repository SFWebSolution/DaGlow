import React, { useState } from 'react';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/Header';
import { MobileNav } from './components/MobileNav';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { InstallAppModal } from './components/InstallAppModal';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { Feed } from './pages/Feed';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

function MainAppContent() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-glow-dark text-glow-cream flex flex-col justify-between selection:bg-glow-gold selection:text-glow-dark pb-20 md:pb-0">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        {activeTab === 'home' && (
          <Home
            setActiveTab={setActiveTab}
            setSelectedCategory={setSelectedCategory}
          />
        )}
        {activeTab === 'shop' && (
          <Shop
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}
        {activeTab === 'feed' && <Feed />}
        {activeTab === 'about' && <About setActiveTab={setActiveTab} />}
        {activeTab === 'contact' && <Contact />}
      </main>

      <Footer setActiveTab={setActiveTab} />
      
      {/* Overlays & Modals */}
      <ProductModal />
      <CartDrawer />
      <InstallAppModal />
      
      {/* Mobile App Bottom Nav Bar */}
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <MainAppContent />
    </StoreProvider>
  );
}
