import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartSidebar({ open, onClose, onPlaceOrder }) {
  const { items, total, deliveryFee, platformFee, grandTotal, dispatch } = useCart();

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 glass z-50 flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-accent" />
            <h2 className="font-display font-bold text-xl">Your Cart</h2>
            {items.length > 0 && (
              <span className="bg-accent text-primary text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {items.reduce((s, i) => s + i.qty, 0)}
              </span>
            )}
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-grayDark flex items-center justify-center hover:bg-white/10 transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="text-6xl mb-4">🛒</div>
              <p className="text-gray-400 font-medium">Your cart is empty</p>
              <p className="text-gray-600 text-sm mt-1">Add some delicious items!</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex items-center gap-3 bg-grayDark rounded-xl p-3">
                <img src={item.image} alt={item.name} className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100'; }} />
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{item.name}</p>
                  <p className="text-accent font-bold text-sm">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    onClick={() => dispatch({ type: 'DECREMENT', id: item.id })}
                    className="w-7 h-7 rounded-full bg-secondary border border-white/10 flex items-center justify-center hover:border-accent/50 transition-colors"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="text-white font-bold w-4 text-center text-sm">{item.qty}</span>
                  <button
                    onClick={() => dispatch({ type: 'INCREMENT', id: item.id })}
                    className="w-7 h-7 rounded-full bg-accent text-primary flex items-center justify-center hover:bg-accentLight transition-colors"
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    onClick={() => dispatch({ type: 'REMOVE_ITEM', id: item.id })}
                    className="w-7 h-7 rounded-full bg-error/20 text-error flex items-center justify-center hover:bg-error/30 transition-colors ml-1"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Bill summary */}
        {items.length > 0 && (
          <div className="p-4 border-t border-white/10">
            <div className="bg-grayDark rounded-xl p-4 mb-4 space-y-2">
              <h3 className="text-white font-semibold text-sm mb-3">Bill Summary</h3>
              <div className="flex justify-between text-gray-400 text-sm">
                <span>Item Total</span>
                <span className="text-white">₹{total}</span>
              </div>
              <div className="flex justify-between text-gray-400 text-sm">
                <span>Delivery Fee</span>
                <span className={deliveryFee === 0 ? 'text-success font-medium' : 'text-white'}>
                  {deliveryFee === 0 ? 'FREE 🎉' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-gray-400 text-sm">
                <span>Platform Fee</span>
                <span className="text-white">₹{platformFee}</span>
              </div>
              <div className="border-t border-white/10 pt-2 flex justify-between font-bold text-white">
                <span>Total</span>
                <span className="text-accent">₹{grandTotal}</span>
              </div>
            </div>

            {total < 200 && (
              <p className="text-xs text-gray-500 text-center mb-3">
                Add ₹{200 - total} more for FREE delivery!
              </p>
            )}

            <button
              onClick={onPlaceOrder}
              className="w-full btn-primary flex items-center justify-center gap-2 py-4 text-base"
            >
              Place Order
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
