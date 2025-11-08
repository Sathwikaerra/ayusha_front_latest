import React, { useEffect, useState } from "react";
import API from "../api";
import { motion } from "framer-motion";

// 🌈 Spinner Loader Component
function SpinnerLoader() {
  return (
    <div className="flex flex-col items-center justify-center h-[40vh] space-y-4">
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-4 border-t-transparent border-green-500 animate-spin"></div>
        <div className="absolute inset-0 rounded-full border-4 border-r-transparent border-yellow-500 animate-spin [animation-delay:-0.2s]"></div>
        <div className="absolute inset-0 rounded-full border-4 border-b-transparent border-pink-500 animate-spin [animation-delay:-0.4s]"></div>
        <div className="absolute inset-0 rounded-full border-4 border-l-transparent border-blue-500 animate-spin [animation-delay:-0.6s]"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-transparent border-purple-500 animate-spin [animation-delay:-0.8s]"></div>
      </div>
      <p className="text-gray-600 text-sm sm:text-base font-medium animate-pulse">
        Loading deals...
      </p>
    </div>
  );
}

export default function DealsCarousel() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/deals")
      .then((res) => setDeals(res.data || []))
      .catch((err) => console.error("Failed to load deals:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <SpinnerLoader />;

  if (deals.length === 0)
    return (
      <div className="py-6 text-center text-gray-500 bg-white">
        No deals available right now.
      </div>
    );

  // Duplicate deals to make an infinite scrolling effect
  const items = [...deals, ...deals];

  return (
    <div className="py-6 bg-white flex justify-center items-center overflow-hidden shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-semibold mb-3 ml-2 text-center text-[#333]">
          🔥 Top Deals
        </h2>

        <div className="relative overflow-hidden">
          <motion.div
            className="flex gap-4"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: Math.max(20, items.length * 3),
              ease: "linear",
            }}
            style={{ width: `${items.length * 240}px` }}
          >
            {items.map((deal, i) => (
              <div
                key={i}
                className="min-w-[180px] bg-[#F8F8F3] rounded-lg shadow p-3 text-center flex-shrink-0 hover:scale-105 transition-transform"
              >
                <img
                  src={deal.image || "/images/placeholder.png"}
                  alt={deal.name}
                  className="h-32 mx-auto rounded"
                />
                <p className="mt-2 font-semibold text-sm">{deal.name}</p>
                <p className="text-green-800 font-bold">₹{deal.price}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
