import React, { useEffect, useState } from "react";
import API from "../api"; // axios instance
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function DealsSlider() {
  const [deals, setDeals] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    API.get("/deals")
      .then((r) => {
        if (mounted) setDeals(r.data || []);
      })
      .catch(() => {});
    return () => (mounted = false);
  }, []);

  const items = [...deals, ...deals]; 
  console.log(items)
   // duplicate for infinite scroll

  return (
    <div className="py-6 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <h3 className="font-semibold mb-3 text-lg text-[#333]">Top Deals</h3>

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
            style={{ width: `${items.length * 250}px` }}
          >
            {items.map((d, i) => (
              <div
                key={i}
                onClick={() => navigate(`/product/${d.productId?._id || ""}`)}
                className="min-w-[220px] bg-[#F8F8F3] rounded-lg p-4 flex-shrink-0 shadow hover:shadow-md transition-transform hover:scale-105 cursor-pointer"
              >
                <img
                  src={d.image || "/images/placeholder.png"}
                  alt={d.name}
                  className="h-28 w-full object-cover rounded"
                />
                <div className="mt-2 text-center">
                  <div className="font-semibold text-sm">{d.name}</div>
                  {d.productId?.variants?.[0]?.weight && (
                    <div className="text-xs text-gray-500">
                      {d.productId.variants[0].weight}
                    </div>
                  )}
                  <div className="text-[#9FC98D] font-bold">₹{d.price}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
