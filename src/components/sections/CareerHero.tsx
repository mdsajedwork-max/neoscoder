"use client";

import React from "react";
import { motion } from "framer-motion";

interface CareerHeroProps {
  data: {
    title: string;
    description: string;
    gallery: string[];
  };
}

export default function CareerHero({ data }: CareerHeroProps) {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-between py-16 md:py-28 bg-gradient-to-r from-white via-[#f3f5ff] to-[#dbe1ff]/80 overflow-hidden">
      {/* Floating Icons */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute right-[4%] md:right-[10%] top-[14%] md:top-[18%] opacity-35 pointer-events-none transform rotate-12 z-20 w-12 md:w-20"
      >
        <img src="/icon-2.png" alt="Remote Control Icon" className="w-full h-auto object-contain" />
      </motion.div>
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[4%] md:left-[10%] top-[18%] md:top-[22%] opacity-35 pointer-events-none transform -rotate-12 z-20 w-12 md:w-20"
      >
        <img src="/icon-1.png" alt="Briefcase Icon" className="w-full h-auto object-contain" />
      </motion.div>

      {/* Hero text */}
      <div className="z-10 text-center max-w-[1000px] flex flex-col items-center gap-4 md:gap-6 mt-8 md:mt-16 px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-3xl sm:text-4xl md:text-6xl lg:text-[72px] font-black tracking-tight text-[#080B10] uppercase leading-tight md:leading-[1.1]"
        >
          {data.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-gray-900 text-sm sm:text-base md:text-[18px] leading-[1.6] max-w-[700px] px-2"
        >
          {data.description}
        </motion.p>
      </div>

      {/* Horizontal staggered office image row - Full width across screen, all 4 images visible */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
        className="w-full mt-6 md:mt-10 px-3 sm:px-6 md:px-10 lg:px-12"
      >
        <div className="flex flex-row items-end justify-center gap-2.5 sm:gap-4 md:gap-6 lg:gap-8 w-full pb-2 md:pb-6">
          {/* Image 1 - lounge (tall portrait) */}
          <div className="flex-1 min-w-0 h-[210px] sm:h-[310px] md:h-[420px] lg:h-[510px] xl:h-[560px] border-[1.5px] sm:border-[2px] md:border-[3px] border-[#080b10] overflow-hidden hover:scale-[1.02] transition-transform duration-300 bg-gray-50 shadow-md rounded-sm sm:rounded-md md:rounded-none shrink-0">
            <img src={data.gallery[0]} alt="Office lounge" className="w-full h-full object-cover" />
          </div>
          {/* Image 2 - columns (square/landscape staggered) */}
          <div className="flex-[1.2] min-w-0 h-[160px] sm:h-[250px] md:h-[340px] lg:h-[410px] xl:h-[450px] border-[1.5px] sm:border-[2px] md:border-[3px] border-[#080b10] overflow-hidden hover:scale-[1.02] transition-transform duration-300 bg-gray-50 shadow-md mb-3 sm:mb-6 md:mb-11 lg:mb-15 rounded-sm sm:rounded-md md:rounded-none shrink-0">
            <img src={data.gallery[1]} alt="Office workspaces" className="w-full h-full object-cover" />
          </div>
          {/* Image 3 - Tall vertical skylight (taller portrait) */}
          <div className="flex-[1.35] min-w-0 h-[250px] sm:h-[370px] md:h-[500px] lg:h-[610px] xl:h-[670px] border-[1.5px] sm:border-[2px] md:border-[3px] border-[#080b10] overflow-hidden hover:scale-[1.02] transition-transform duration-300 bg-gray-50 shadow-lg z-10 mb-1.5 sm:mb-4 md:mb-8 lg:mb-10 rounded-sm sm:rounded-md md:rounded-none shrink-0">
            <img src={data.gallery[2]} alt="Main bright office studio" className="w-full h-full object-cover" />
          </div>
          {/* Image 4 - servers (portrait staggered) */}
          <div className="flex-1 min-w-0 h-[180px] sm:h-[270px] md:h-[370px] lg:h-[450px] xl:h-[490px] border-[1.5px] sm:border-[2px] md:border-[3px] border-[#080b10] overflow-hidden hover:scale-[1.02] transition-transform duration-300 bg-gray-50 shadow-md mb-4 sm:mb-8 md:mb-13 lg:mb-18 rounded-sm sm:rounded-md md:rounded-none shrink-0">
            <img src={data.gallery[3]} alt="Server tech workstations" className="w-full h-full object-cover" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
