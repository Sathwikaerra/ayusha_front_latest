import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/productsSlice";
import { addToCart } from "../store/cartSlice";
import { toast } from "react-toastify";

export default function LandingHome() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const featured = items.slice(0, 4);

  // CTA handler
  function handleCTA(mode) {
    navigate("/products"); // both modes go to products
  }

  // Add to cart handler
  function handleAddToCart(product) {
    const variant = product.variants?.[0] || {}; // default to first variant
    const qty = 1; // default quantity
    dispatch(
      addToCart({
        product,
        variant,
        qty,
      })
    );
    toast.success(`${product.name} added to cart! 🛒`, {
      position: "top-center",
      autoClose: 2000,
      theme: "colored",
    });
  }

  return (
    <>
      <Hero onCTA={handleCTA} />

      <section className="container mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((p) => (
            <ProductCard
              key={p._id}
              product={p}
              onView={() => navigate(`/products/${p._id}`)}
              onAdd={() => handleAddToCart(p)}
            />
          ))}
        </div>

        {/* Footer / Contact Info */}
        <div className="mt-12 bg-gray-50 p-8 rounded-lg shadow-md">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">
                Contact Information
              </h4>
              <p className="text-gray-700">
                Brand: Ayushyaa Foods & Naturals
              </p>
              <p className="text-gray-700">Phone: +91 99493 49934</p>
              <p className="text-gray-700">
                Email: ayushyaafoods@gmail.com
              </p>
              <p className="text-gray-700">
                Address: 8-3-231/C/147, Sri Krishna Nagar, Yusufguda Basthi,
                Yusufguda, Hyderabad – 500045 (Near Maszid, Aunty Tiffin
                Centre)
              </p>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Follow Us</h4>
              <a
                href="https://instagram.com/ayushyaa_foods"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-pink-600 hover:underline mb-2"
              >
                <span>📸</span> Instagram: @ayushyaa_foods
              </a>
              <a
                href="https://wa.me/919949349934"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-green-600 hover:underline"
              >
                <span>💬</span> WhatsApp
              </a>
            </div>
          </div>

          <p className="text-gray-500 text-sm mt-6 text-center">
            &copy; {new Date().getFullYear()} Ayushyaa Foods & Naturals. All
            rights reserved.
          </p>
        </div>
      </section>
    </>
  );
}
