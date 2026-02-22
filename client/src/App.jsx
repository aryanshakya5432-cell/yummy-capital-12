import React, { useState, useEffect, useRef } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FoodCard from './components/FoodCard';
import CartSidebar from './components/CartSidebar';
import OrderTracking from './components/OrderTracking';
import Footer from './components/Footer';

function AppContent() {
  const [menu, setMenu] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [trackingOpen, setTrackingOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const menuRef = useRef();
  const { items, grandTotal, dispatch } = useCart();

  const API = import.meta.env.VITE_API_URL || '';

  useEffect(() => {
    Promise.all([
      fetch(`${API}/api/menu`).then(r => r.json()),
      fetch(`${API}/api/categories`).then(r => r.json()),
    ]).then(([menuData, catData]) => {
      setMenu(menuData);
      setCategories(catData);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const filtered = menu.filter(item => {
    const matchCat = activeCategory === 'All' || item.category === activeCategory;
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  const handlePlaceOrder = async () => {
    if (items.length === 0) return;
    try {
      const res = await fetch(`${API}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, total: grandTotal }),
      });
      const data = await res.json();
      setOrderId(data.orderId);
      dispatch({ type: 'CLEAR' });
      setCartOpen(false);
      setTrackingOpen(true);
    } catch (err) {
      alert('Failed to place order. Make sure the server is running!');
    }
  };

  const scrollToMenu = () => {
    menuRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-primary text-white font-body">
      <Header onCartOpen={() => setCartOpen(true)} onSearch={setSearchQuery} />
      <Hero onOrder={scrollToMenu} />

      <main ref={menuRef} className="py-8">
        <div className="max-w-7xl mx-auto px-4 mb-8">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
            {searchQuery ? `Results for "${searchQuery}"` : activeCategory === 'All' ? "All Dishes" : activeCategory}
          </h2>
          <p className="text-gray-500">{filtered.length} items available</p>
        </div>

        <Categories
          categories={categories}
          active={activeCategory}
          onSelect={setActiveCategory}
        />

        {loading ? (
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-secondary rounded-2xl h-64 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🍽️</div>
            <p className="text-gray-400 text-lg">No items found</p>
            <button onClick={() => { setSearchQuery(''); setActiveCategory('All'); }} className="mt-4 text-accent hover:underline text-sm">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((item, idx) => (
              <FoodCard
                key={item.id}
                item={item}
                style={{ animationDelay: `${(idx % 8) * 0.05}s` }}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />

      <CartSidebar
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onPlaceOrder={handlePlaceOrder}
      />

      {trackingOpen && orderId && (
        <OrderTracking orderId={orderId} onClose={() => setTrackingOpen(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
