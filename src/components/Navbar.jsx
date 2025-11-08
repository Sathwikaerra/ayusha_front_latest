// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { FaHome, FaShoppingCart, FaPhone, FaBars, FaTimes, FaBoxOpen } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useCart();

  return (
    <>
      <nav className="sticky top-0 z-50 bg-green-700/90 backdrop-blur-md text-white px-4 sm:px-6 py-3 sm:py-4 shadow-md font-poppins flex justify-between items-center transition-colors duration-300">
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-2xl sm:text-3xl">🌿</span>
          <div className="leading-tight">
            <h1 className="text-lg sm:text-2xl font-playfair font-extrabold">Ayushyaa</h1>
            <p className="text-[10px] sm:text-xs font-medium tracking-wide">Back to Roots – 100% Natural</p>
          </div>
        </Link>

        <div className="hidden sm:flex items-center space-x-6 text-sm sm:text-base font-semibold">
          <Link to="/" className="flex items-center gap-2 hover:text-yellow-300 transition-colors duration-200">
            <FaHome className="text-lg" /> Home
          </Link>
          <Link to="/contact" className="flex items-center gap-2 hover:text-yellow-300 transition-colors duration-200">
            <FaPhone className="text-lg" /> Contact
          </Link>
          <Link to="/orders" className="flex items-center gap-2 hover:text-yellow-300 transition-colors duration-200">
            <FaBoxOpen className="text-lg" /> Orders
          </Link>
          <Link to="/cart" className="relative flex items-center gap-2 hover:text-yellow-300 transition-colors duration-200">
            <FaShoppingCart className="text-lg" /> Cart
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {cart.length}
              </span>
            )}
          </Link>
        </div>

        <button className="sm:hidden text-2xl focus:outline-none" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
  <div className="sm:hidden fixed top-16 left-0 w-full bg-green-700/95 backdrop-blur-md text-white font-semibold flex flex-col items-center space-y-4 py-4 shadow-md z-50">
    <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 hover:text-yellow-300 transition-colors duration-200">
      <FaHome /> Home
    </Link>
    <Link to="/contact" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 hover:text-yellow-300 transition-colors duration-200">
      <FaPhone /> Contact
    </Link>
    <Link to="/orders" onClick={() => setMenuOpen(false)} className="flex items-center gap-2 hover:text-yellow-300 transition-colors duration-200">
      <FaBoxOpen /> Orders
    </Link>
    <Link to="/cart" onClick={() => setMenuOpen(false)} className="relative flex items-center gap-2 hover:text-yellow-300 transition-colors duration-200">
      <FaShoppingCart /> Cart
      {cart.length > 0 && (
        <span className="absolute -top-2 -right-3 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
          {cart.length}
        </span>
      )}
    </Link>
  </div>
)}

    </>
  );
}
