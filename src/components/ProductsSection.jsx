import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import API from "../api";
import AddToCartButton from "./AddToCartButton";

export default function ProductsSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    API.get("/products")
      .then((res) => {
        if (!mounted) return;
        const groups = {};
        res.data.forEach((p) => {
          groups[p.category] = groups[p.category] || [];
          groups[p.category].push(p);
        });
        const arr = Object.keys(groups).map((k) => ({
          category: k,
          items: groups[k],
        }));
        setProducts(arr);
      })
      .catch(() => {})
      .finally(() => setLoading(false));

    return () => (mounted = false);
  }, []);

  return (
    <section id="products" className="min-h-screen bg-[#FAFAF8] px-4 py-12">
      {loading ? (
        <SpinnerLoader />
      ) : (
        <div className="max-w-7xl mx-auto space-y-12">
          {products.map((cat, idx) => (
            <div key={idx}>
              <h2 className="text-center text-2xl sm:text-3xl font-semibold mb-8 text-[#1F2937] tracking-wide">
                {cat.category}
              </h2>

              {/* Grid Layout with centered cards */}
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 justify-items-center">
                {cat.items.map((item) => (
                  <motion.div
  key={item._id}
  className="bg-white rounded-2xl shadow-lg p-4 sm:p-5 flex flex-col w-[180px] sm:w-[220px] md:w-[240px]"
  initial={{ opacity: 0, y: 40 }}       // Start slightly below
  whileInView={{ opacity: 1, y: 0 }}   // Animate to natural position
  viewport={{ once: true, amount: 0.3 }} // Trigger only once when 30% visible
  transition={{ duration: 0.6, ease: "easeOut" }}
>
                    <img
                      src={item.image || "/images/placeholder.png"}
                      alt={item.name}
                      className="h-36 sm:h-40 md:h-44 w-full object-cover rounded-xl border border-gray-200"
                    />

                    <div className="mt-3 flex flex-col flex-grow">
                      <div className="font-semibold text-gray-800 text-sm sm:text-base truncate">
                        {item.name}
                      </div>

                      {item.variants?.length > 0 ? (
                        <VariantSelector
                          item={item}
                          onOpen={() => navigate(`/product/${item._id}`)}
                        />
                      ) : (
                        <>
                          <div className="text-xs sm:text-sm text-gray-500 mt-1">
                            {item.weight || ""}
                          </div>
                          <div className="text-[#4E944F] font-bold mt-1 text-sm sm:text-base">
                            ₹{item.priceNumber || item.price}
                          </div>

                          <div className="mt-3 flex gap-2">
                            <button
                              onClick={() => navigate(`/product/${item._id}`)}
                              className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
                            >
                              View
                            </button>
                            <AddToCartButton item={item} />
                          </div>
                        </>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function VariantSelector({ item, onOpen }) {
  const [selected, setSelected] = useState(item.variants[0]);

  return (
    <div className="mt-2 flex flex-col gap-2">
      <select
        value={selected.weight}
        onChange={(e) =>
          setSelected(item.variants.find((v) => v.weight === e.target.value))
        }
        className="border rounded-lg px-3 py-2 text-sm sm:text-base text-gray-700 w-full focus:ring-2 focus:ring-green-400 focus:border-green-400 transition"
      >
        {item.variants.map((v, i) => (
          <option key={i} value={v.weight}>
            {v.weight} - ₹{v.priceNumber}
          </option>
        ))}
      </select>

      <div className="flex gap-2">
        <button
          onClick={onOpen}
          className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 text-sm sm:text-base rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
        >
          View
        </button>
        <AddToCartButton item={{ ...item, selectedVariant: selected }} />
      </div>
    </div>
  );
}

function SpinnerLoader() {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-t-transparent border-green-500 animate-spin"></div>
        <div className="absolute inset-0 rounded-full border-4 border-r-transparent border-yellow-500 animate-spin [animation-delay:-0.2s]"></div>
        <div className="absolute inset-0 rounded-full border-4 border-b-transparent border-pink-500 animate-spin [animation-delay:-0.4s]"></div>
        <div className="absolute inset-0 rounded-full border-4 border-l-transparent border-blue-500 animate-spin [animation-delay:-0.6s]"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-transparent border-purple-500 animate-spin [animation-delay:-0.8s]"></div>
      </div>
      <p className="text-gray-600 text-sm sm:text-base font-medium animate-pulse">
        Loading products...
      </p>
    </div>
  );
}
