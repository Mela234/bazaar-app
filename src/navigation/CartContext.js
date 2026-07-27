import React, { createContext, useMemo, useState } from 'react';
import { initialCartItems } from '../data/mockData';

export const CartContext = createContext({
  cartItems: [],
  setCartItems: () => {},
  clearCart: () => {},
});

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(initialCartItems);

  const value = useMemo(
    () => ({
      cartItems,
      setCartItems,
      clearCart: () => setCartItems([]),
    }),
    [cartItems]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
