import React, { useState } from 'react';
import { Star, Plus, Check, Leaf, Flame, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function FoodCard({ item, style }) {
  const { dispatch, items } = useCart();
  const [added, setAdded] = useState(false);
  const inCart = items.find(i => i.id === item.id);
  const discount = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);

  const handleAdd = () => {
    dispatch({ type: 'ADD_ITEM', item });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="food-card animate-fade-up opacity-0" style={style}>
      {/* Image */}
      <div className="relative overflow-hidden h-44">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'; }}
        />
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {item.badge && (
            <span className="bg-accent text-primary text-xs font-bold px-2 py-0.5 rounded-full">
              {item.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="bg-error text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {discount}% OFF
            </span>
          )}
        </div>
        {/* Dietary */}
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          {item.veg ? (
            <span className="w-6 h-6 bg-success rounded-sm flex items-center justify-center">
              <Leaf size={12} className="text-white" />
            </span>
          ) : (
            <span className="w-6 h-6 bg-error rounded-sm flex items-center justify-center">
              <Zap size={12} className="text-white" />
            </span>
          )}
          {item.spicy && (
            <span className="w-6 h-6 bg-orange-500 rounded-sm flex items-center justify-center">
              <Flame size={12} className="text-white" />
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display font-bold text-white text-base leading-tight mb-1">{item.name}</h3>
        <p className="text-gray-500 text-xs mb-2">{item.restaurant}</p>
        
        <div className="flex items-center gap-1 mb-3">
          <Star size={12} className="text-accent" fill="#FFD700" />
          <span className="text-accent text-xs font-medium">{item.rating}</span>
          <span className="text-gray-600 text-xs ml-1">• 25-35 min</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-white font-bold text-lg">₹{item.price}</span>
            <span className="text-gray-600 text-xs line-through ml-2">₹{item.originalPrice}</span>
          </div>
          <button
            onClick={handleAdd}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
              added || inCart
                ? 'bg-success text-white'
                : 'bg-accent text-primary hover:bg-accentLight hover:scale-105'
            }`}
            style={added || inCart ? {} : { boxShadow: '0 4px 15px rgba(255,215,0,0.3)' }}
          >
            {added ? (
              <><Check size={14} /> Added</>
            ) : inCart ? (
              <><Check size={14} /> {inCart.qty} in cart</>
            ) : (
              <><Plus size={14} /> Add</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
