"use client";

import React from "react";
import { motion } from "framer-motion";

export default function AboutLeaders() {
  return (
    <section className="relative w-full py-20 md:py-32 px-6 md:px-16 lg:px-24 bg-white overflow-hidden flex flex-col items-center justify-center min-h-screen">

      {/* Color Round Effect (Faint glowing orb as seen in Figma) - Placed behind the vector */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-gradient-to-tr from-[#dce4ff] to-[#f0f3ff] rounded-full blur-[100px] md:blur-[180px] opacity-70 z-0 pointer-events-none will-change-transform" />

      {/* Background Vector (Horizontal Splatter) - Placed in front of the orb */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <img
          src="/cto_vector.png"
          alt="Background Vector"
          className="w-[120%] md:w-full h-auto object-cover md:object-contain opacity-100 mix-blend-normal"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-[1300px] mx-auto flex flex-col lg:flex-row items-center lg:items-stretch justify-center gap-16 lg:gap-8">

        {/* Left Side: CTO */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col w-full lg:w-1/2 items-center lg:items-start lg:-mt-12"
        >
          {/* Image */}
          <div className="w-full max-w-[500px] shadow-2xl rounded-sm overflow-hidden bg-white">
            <img
              src="/cto_image.webp"
              alt="Shoab Mahmood Al Naoshad"
              className="w-full h-auto object-contain transition-transform duration-700 hover:scale-105"
            />
          </div>
          {/* Text Below */}
          <div className="w-full max-w-[500px] mt-6 text-center lg:text-left">
            <h3 className="text-xl md:text-[22px] font-bold text-[#080B10] uppercase tracking-wide">
              Shoab Mahmood Al Naoshad
            </h3>
            <p className="text-gray-500 uppercase text-sm md:text-base mt-2 font-medium">
              CTO
            </p>
          </div>
        </motion.div>

        {/* Right Side: GM / Head of IT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col w-full lg:w-1/2 items-center lg:items-end justify-end lg:mt-24"
        >
          {/* Text Above */}
          <div className="w-full max-w-[500px] mb-6 text-center lg:text-right">
            <h3 className="text-xl md:text-[22px] font-bold text-[#080B10] uppercase tracking-wide">
              Md. Hafizur Rahman
            </h3>
            <p className="text-gray-500 uppercase text-sm md:text-base mt-2 font-medium">
              IT head
            </p>
          </div>
          {/* Image */}
          <div className="w-full max-w-[500px] shadow-2xl rounded-sm overflow-hidden bg-white">
            <img
              src="/gm_image.webp"
              alt="Md. Hafizur Rahman"
              className="w-full h-auto object-contain transition-transform duration-700 hover:scale-105"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
