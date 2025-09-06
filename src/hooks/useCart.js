// src/hooks/useCart.js
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function useCart() {
  const { cart, setCart } = useContext(CartContext);

  const addItem = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  return { cart, addItem, removeItem, clearCart };
}
