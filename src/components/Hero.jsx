import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  // Responsive x offset
  const isSmall = typeof window !== "undefined" ? window.innerWidth < 640 : false;
  const xOffset = isSmall ? 50 : 200;

  return (
    <section className="text-center py-16 bg-[#F8F8F3] overflow-hidden">
      {/* Logo: Emoji + Text */}
      <motion.div
        className="flex justify-center items-center gap-3"
        initial={{ opacity: 0, x: -xOffset, y: 50, scale: 0.8 }}
        whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <span className="text-6xl md:text-8xl">🌿</span>
        <span className="font-playfair text-4xl md:text-6xl font-extrabold text-[#333333]">
          Ayushyaa
        </span>
      </motion.div>

      {/* Subtitle / Tagline */}
      <motion.h1
        className="font-playfair text-2xl md:text-4xl mt-4 text-[#333333] font-semibold"
        initial={{ opacity: 0, x: xOffset, y: 50, scale: 0.8 }}
        whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
      >
        Back to Roots – 100% Natural
      </motion.h1>

      <motion.p
        className="mt-3 text-gray-700 text-sm md:text-lg font-poppins"
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
      >
        Pure. Natural. Earthy. Trusted by Families.
      </motion.p>
    </section>
  );
}
