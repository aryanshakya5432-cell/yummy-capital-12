import React, { useState, useEffect } from 'react';
import { Flame, Search, MapPin, ShoppingCart, User, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Header({ onCartOpen, onSearch }) {
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e) => {
    setQuery(e.target.value);
    onSearch(e.target.value);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-2xl' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-9 h-9 bg-accent rounded-xl flex items-center justify-center pulse-glow">
            <Flame size={20} className="text-primary" />
          </div>
          <span className="font-display font-bold text-xl text-white hidden sm:block">
            Yummy <span className="text-accent">Capital</span>
          </span>
        </div>

        {/* Location */}
        <button className="hidden md:flex items-center gap-1 text-sm text-gray-300 hover:text-accent transition-colors flex-shrink-0">
          <MapPin size={14} className="text-accent" />
          <span>Connaught Place</span>
          <ChevronDown size={14} />
        </button>

        {/* Search */}
        <div className="flex-1 max-w-xl relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={handleSearch}
            placeholder="Search for food, restaurants..."
            className="w-full bg-grayDark border border-white/10 rounded-full pl-9 pr-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-accent/50 transition-all"
          />
        </div>

        {/* Cart */}
        <button
          onClick={onCartOpen}
          className="relative flex items-center gap-2 btn-primary py-2.5 px-4 flex-shrink-0"
        >
          <ShoppingCart size={18} />
          <span className="hidden sm:block text-sm">Cart</span>
          {count > 0 && (
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-error text-white text-xs rounded-full flex items-center justify-center font-bold animate-bounce-in">
              {count}
            </span>
          )}
        </button>

        {/* User */}
        <button className="w-9 h-9 rounded-full bg-grayDark border border-white/10 flex items-center justify-center hover:border-accent/50 transition-colors flex-shrink-0">
          <User size={16} className="text-gray-300" />
        </button>
      </div>
    </header>
  );
}
