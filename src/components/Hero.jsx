import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";

export default function Hero() {
  return (
    <section id="home" className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">

        {/* LEFT GREEN BLOCK */}
        <div className="bg-[#6f8763] flex items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="px-10 sm:px-16 lg:px-24 max-w-xl"
          >
            <h1 className="text-white text-4xl sm:text-5xl font-bold leading-tight mb-6">
              Be healthy,<br />
              enjoy life!
            </h1>

            <p className="text-white/90 text-base leading-relaxed mb-10">
              Ut enim ad minim veniam, quis nostrud exercitation
              ullamco laboris nisi ut aliquip ex ea commodo
              consequat
            </p>

            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-[#6f8763] transition">
              JOIN NOW
            </button>
          </motion.div>
        </div>

        {/* RIGHT IMAGE BLOCK */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
            alt="Healthy lifestyle"
            className="w-full h-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}
