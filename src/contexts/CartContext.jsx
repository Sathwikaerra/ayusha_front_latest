// backend/context/CartContext.js or similar
import React, { createContext, useContext, useEffect, useState } from 'react';
const CartContext = createContext();
export function useCart() { return useContext(CartContext); }

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const s = localStorage.getItem('ayushyaa_cart');
      return s ? JSON.parse(s) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('ayushyaa_cart', JSON.stringify(cart));
  }, [cart]);

  function addToCart(prod) {
    setCart((prev) => {
      const found = prev.find(
        (p) =>
          p._id === prod._id &&
          p.selectedVariant?.weight === prod.selectedVariant?.weight
      );

      if (found) {
        // Increase quantity if same variant already in cart
        return prev.map((p) =>
          p._id === prod._id &&
          p.selectedVariant?.weight === prod.selectedVariant?.weight
            ? { ...p, qty: p.qty + 1 }
            : p
        );
      }

      // Add new item if variant not in cart
      return [...prev, { ...prod, qty: 1 }];
    });
  }

  function removeFromCart(id, weight) {
    setCart((prev) =>
      prev.filter(
        (p) => !(p._id === id && p.selectedVariant?.weight === weight)
      )
    );
  }

  function updateQty(id, weight, qty) {
    setCart((prev) =>
      prev.map((p) =>
        p._id === id && p.selectedVariant?.weight === weight
          ? { ...p, qty }
          : p
      )
    );
  }

  function clearCart() {
    setCart([]);
  }

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQty, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}
