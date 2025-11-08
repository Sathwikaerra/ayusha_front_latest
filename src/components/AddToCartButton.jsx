import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';

export default function AddToCartButton({ item }) {
  const { addToCart } = useCart();
  const [showMsg, setShowMsg] = useState(false);

  const handleAdd = () => {
    addToCart(item);
    setShowMsg(true);
    setTimeout(() => setShowMsg(false), 1500); // Hide after 1.5s
  };

  return (
    <div className="relative flex-1">
      <button
        onClick={handleAdd}
        className="w-full px-3 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-[#8AB879] transition"
      >
        Add
      </button>

      {showMsg && (
        <div className="absolute top-[-35px] left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs px-3 py-1 rounded shadow-lg animate-fade-in-out">
          Added to cart
        </div>
      )}
    </div>
  );
}
