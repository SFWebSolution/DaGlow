import React, { createContext, useContext, useState, useEffect } from 'react';
import { db, collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, setDoc } from '../firebase';

const StoreContext = createContext();

const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Glow Elixir Hydrating Facial Serum',
    category: 'Skincare',
    price: 18500,
    originalPrice: 22000,
    badge: 'Best Seller',
    inStock: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop',
    description: 'Infused with 24K gold flakes, pure hyaluronic acid, and botanical extracts. Restores natural radiance and locks in 24-hour hydration.',
  },
  {
    id: 'prod-2',
    name: 'Silk Touch HD Lace Frontal Wig (24 Inch)',
    category: 'Hair',
    price: 145000,
    originalPrice: 165000,
    badge: 'Luxury',
    inStock: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop',
    description: '100% Virgin Human Hair. Pre-plucked hairline with HD invisible melt lace. Natural luster, tangle-free, and heat safe up to 450°F.',
  },
  {
    id: 'prod-3',
    name: 'Velvet Matte Golden Lip Gloss Collection',
    category: 'Makeup',
    price: 12000,
    originalPrice: 15000,
    badge: 'Hot Drop',
    inStock: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop',
    description: 'Non-sticky ultra-gloss formula with fine golden shimmer. Delivers instant plump volume and nourishing shea butter care.',
  },
  {
    id: 'prod-4',
    name: 'Champagne Silk Evening Midi Dress',
    category: 'Clothing',
    price: 38500,
    originalPrice: 45000,
    badge: 'Trending',
    inStock: true,
    featured: true,
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop',
    description: 'Sophisticated cowl neck silhouette tailored from high-grade silk satin. Designed to hug every curve with timeless elegance.',
  },
  {
    id: 'prod-5',
    name: 'Royal Crystal Gold Layered Necklace Set',
    category: 'Accessories',
    price: 16500,
    originalPrice: 20000,
    badge: 'New',
    inStock: true,
    featured: false,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop',
    description: '18K Gold Plated anti-tarnish stainless steel. Triple-layered design adorned with cubic zirconia luxury sparkle.',
  },
  {
    id: 'prod-6',
    name: 'Rose Gold Radiance Body Butter',
    category: 'Skincare',
    price: 14000,
    originalPrice: 17000,
    badge: 'Organic',
    inStock: true,
    featured: false,
    image: 'https://images.unsplash.com/photo-1608248597261-e4d0947c6b1e?q=80&w=800&auto=format&fit=crop',
    description: 'Whipped raw mango and shea butter infused with rosehip oils for ultra-soft glowy skin with a signature luxury fragrance.',
  },
  {
    id: 'prod-7',
    name: 'Satin Edge Control & Sleek Styling Gel',
    category: 'Hair',
    price: 8500,
    originalPrice: 10000,
    badge: 'Must Have',
    inStock: true,
    featured: false,
    image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=800&auto=format&fit=crop',
    description: '24-hour strong hold without flaking or greasy residue. Fortified with argan oil for shiny, sleek edges.',
  },
  {
    id: 'prod-8',
    name: 'Glow Contour & Highlight Palette',
    category: 'Makeup',
    price: 19500,
    originalPrice: 24000,
    badge: 'Glitz',
    inStock: true,
    featured: false,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800&auto=format&fit=crop',
    description: '6 highly pigmented buttery shades crafted for seamless blending on all melanin tones. Mirror compact included.',
  }
];

const INITIAL_FEED_POSTS = [
  {
    id: 'post-1',
    content: '✨ Welcome to DaGlow! The ultimate destination for luxury beauty, hair, makeup, clothing, and accessories. Send us a message directly to order your favorites! 💖',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=800&auto=format&fit=crop',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    likes: 48,
  },
  {
    id: 'post-2',
    content: '🛍️ NEW ARRIVAL ALERT! The Silk Touch HD Lace Frontal Wigs are now restocked in 24 inches. Ultra soft, melt-in lace, pure luxury. Tap the shop tab to secure yours before it sells out!',
    image: '',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    likes: 32,
  },
  {
    id: 'post-3',
    content: '🌟 Quick Beauty Tip: Pair our Glow Elixir Hydrating Facial Serum with the Rose Gold Radiance Body Butter right after your shower for that glass-skin finish all day long! 💧✨',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    likes: 65,
  }
];

export const StoreProvider = ({ children }) => {
  const WHATSAPP_NUMBER = '2348133977034';

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('daglow_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [feedPosts, setFeedPosts] = useState(() => {
    const saved = localStorage.getItem('daglow_feed');
    return saved ? JSON.parse(saved) : INITIAL_FEED_POSTS;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('daglow_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Sync state to local storage & listen across tabs
  useEffect(() => {
    localStorage.setItem('daglow_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('daglow_feed', JSON.stringify(feedPosts));
  }, [feedPosts]);

  useEffect(() => {
    localStorage.setItem('daglow_cart', JSON.stringify(cart));
  }, [cart]);

  // Firebase Realtime Firestore Synchronization Listener
  useEffect(() => {
    if (!db) return;

    try {
      // Products Firestore listener
      const unsubProducts = onSnapshot(collection(db, 'products'), (snapshot) => {
        if (!snapshot.empty) {
          const cloudProducts = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
          setProducts(cloudProducts);
        }
      }, (error) => {
        console.log("Firestore real-time products sync notice:", error.message);
      });

      // Feed Posts Firestore listener
      const unsubFeed = onSnapshot(collection(db, 'feedPosts'), (snapshot) => {
        if (!snapshot.empty) {
          const cloudPosts = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
          setFeedPosts(cloudPosts);
        }
      }, (error) => {
        console.log("Firestore real-time feed sync notice:", error.message);
      });

      return () => {
        unsubProducts();
        unsubFeed();
      };
    } catch (e) {
      console.log("Firestore sync initialization:", e);
    }
  }, []);

  // Listen for changes across local tabs in real time
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === 'daglow_products' && e.newValue) {
        setProducts(JSON.parse(e.newValue));
      }
      if (e.key === 'daglow_feed' && e.newValue) {
        setFeedPosts(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Product Management Functions
  const addProduct = async (newProduct) => {
    const item = {
      ...newProduct,
      id: 'prod-' + Date.now(),
      price: Number(newProduct.price),
      originalPrice: newProduct.originalPrice ? Number(newProduct.originalPrice) : 0,
      inStock: newProduct.inStock !== false,
      featured: Boolean(newProduct.featured),
      createdAt: new Date().toISOString(),
    };

    setProducts((prev) => [item, ...prev]);

    if (db) {
      try {
        await addDoc(collection(db, 'products'), item);
      } catch (err) {
        console.log("Saved locally to store:", err.message);
      }
    }
  };

  const updateProduct = async (id, updatedData) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedData } : p))
    );

    if (db) {
      try {
        await updateDoc(doc(db, 'products', id), updatedData);
      } catch (err) {
        console.log("Updated locally in store:", err.message);
      }
    }
  };

  const deleteProduct = async (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));

    if (db) {
      try {
        await deleteDoc(doc(db, 'products', id));
      } catch (err) {
        console.log("Deleted locally from store:", err.message);
      }
    }
  };

  // Feed Management Functions
  const addFeedPost = async (postContent, imageUrl = '') => {
    const newPost = {
      id: 'post-' + Date.now(),
      content: postContent,
      image: imageUrl,
      createdAt: new Date().toISOString(),
      likes: 0,
    };
    setFeedPosts((prev) => [newPost, ...prev]);

    if (db) {
      try {
        await addDoc(collection(db, 'feedPosts'), newPost);
      } catch (err) {
        console.log("Post saved locally:", err.message);
      }
    }
  };

  const deleteFeedPost = async (id) => {
    setFeedPosts((prev) => prev.filter((post) => post.id !== id));

    if (db) {
      try {
        await deleteDoc(doc(db, 'feedPosts', id));
      } catch (err) {
        console.log("Post deleted locally:", err.message);
      }
    }
  };

  const toggleLikePost = async (id) => {
    setFeedPosts((prev) =>
      prev.map((post) => {
        if (post.id === id) {
          const updatedLikes = post.likes + 1;
          if (db) {
            try {
              updateDoc(doc(db, 'feedPosts', id), { likes: updatedLikes });
            } catch (e) {}
          }
          return { ...post, likes: updatedLikes };
        }
        return post;
      })
    );
  };

  // Cart Management Functions
  const addToCart = (product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  // WhatsApp Checkout Link Generation - Full Comprehensive Details Format
  const generateWhatsAppCheckoutLink = (customerName = '', deliveryAddress = '') => {
    if (cart.length === 0) return '#';

    let text = `👑 *NEW PURCHASE ORDER - DAGLOW STORE* 👑\n`;
    text += `==================================\n\n`;
    text += `🛍️ *PURCHASED ITEMS LIST (${cart.length} item${cart.length !== 1 ? 's' : ''}):*\n\n`;

    cart.forEach((item, index) => {
      const itemTotal = item.product.price * item.quantity;
      text += `*${index + 1}. ${item.product.name}*\n`;
      text += `   • Category: ${item.product.category}\n`;
      text += `   • Price: ₦${item.product.price.toLocaleString()}\n`;
      text += `   • Quantity: ${item.quantity}\n`;
      text += `   • Item Subtotal: ₦${itemTotal.toLocaleString()}\n`;
      if (item.product.description) {
        text += `   • Details: ${item.product.description.slice(0, 80)}...\n`;
      }
      if (item.product.image && item.product.image.startsWith('http')) {
        text += `   • Image: ${item.product.image}\n`;
      }
      text += `\n`;
    });

    const grandTotal = getCartTotal();
    text += `==================================\n`;
    text += `💰 *TOTAL AMOUNT TO PAY: ₦${grandTotal.toLocaleString()}*\n`;
    text += `==================================\n\n`;

    if (customerName.trim()) {
      text += `👤 *Customer Name:* ${customerName.trim()}\n`;
    }
    if (deliveryAddress.trim()) {
      text += `📍 *Delivery Address:* ${deliveryAddress.trim()}\n`;
    }

    text += `\nHello DaGlow! I would like to pay for these items and complete my order! ✨`;

    const encoded = encodeURIComponent(text);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  };

  const generateSingleProductWhatsAppLink = (product, customerName = '') => {
    let text = `👑 *INSTANT PRODUCT PURCHASE - DAGLOW* 👑\n`;
    text += `==================================\n\n`;
    text += `🛍️ *Product Name:* ${product.name}\n`;
    text += `🏷️ *Category:* ${product.category}\n`;
    text += `💰 *Price:* ₦${product.price.toLocaleString()}\n`;
    if (product.badge) {
      text += `⭐ *Badge:* ${product.badge}\n`;
    }
    if (product.description) {
      text += `📝 *Description:* ${product.description}\n`;
    }
    if (product.image && product.image.startsWith('http')) {
      text += `🖼️ *Product Image:* ${product.image}\n`;
    }
    text += `\n==================================\n`;
    if (customerName.trim()) {
      text += `👤 *Customer Name:* ${customerName.trim()}\n`;
    }
    text += `Hello DaGlow! I would like to purchase this product right away. Please send payment details! ✨`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const resetToDefaults = () => {
    setProducts(INITIAL_PRODUCTS);
    setFeedPosts(INITIAL_FEED_POSTS);
    setCart([]);
    localStorage.removeItem('daglow_products');
    localStorage.removeItem('daglow_feed');
    localStorage.removeItem('daglow_cart');
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        feedPosts,
        cart,
        isCartOpen,
        setIsCartOpen,
        selectedProduct,
        setSelectedProduct,
        addProduct,
        updateProduct,
        deleteProduct,
        addFeedPost,
        deleteFeedPost,
        toggleLikePost,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        getCartTotal,
        getCartCount,
        generateWhatsAppCheckoutLink,
        generateSingleProductWhatsAppLink,
        resetToDefaults,
        whatsappNumber: '08133977034',
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
