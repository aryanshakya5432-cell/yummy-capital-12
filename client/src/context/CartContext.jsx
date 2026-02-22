import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.id === action.item.id);
      if (existing) {
        return { ...state, items: state.items.map(i => i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i) };
      }
      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] };
    }
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter(i => i.id !== action.id) };
    case 'INCREMENT':
      return { ...state, items: state.items.map(i => i.id === action.id ? { ...i, qty: i.qty + 1 } : i) };
    case 'DECREMENT':
      return {
        ...state,
        items: state.items
          .map(i => i.id === action.id ? { ...i, qty: i.qty - 1 } : i)
          .filter(i => i.qty > 0)
      };
    case 'CLEAR':
      return { ...state, items: [] };
    default:
      return state;
  }
};

const getInitial = () => {
  try {
    const saved = localStorage.getItem('yummy-cart');
    return saved ? { items: JSON.parse(saved) } : { items: [] };
  } catch { return { items: [] }; }
};

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, getInitial);

  useEffect(() => {
    localStorage.setItem('yummy-cart', JSON.stringify(state.items));
  }, [state.items]);

  const total = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = state.items.reduce((sum, i) => sum + i.qty, 0);
  const deliveryFee = total >= 200 ? 0 : 39;
  const platformFee = 19;
  const grandTotal = total + deliveryFee + platformFee;

  return (
    <CartContext.Provider value={{ items: state.items, total, count, deliveryFee, platformFee, grandTotal, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
