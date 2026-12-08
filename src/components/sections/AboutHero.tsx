"use client";

import React from "react";
import { motion } from "framer-motion";
import { AboutData } from "@/data/aboutData";

interface AboutHeroProps {
  data: AboutData["hero"];
}

export default function AboutHero({ data }: AboutHeroProps) {
  return (
    <section className="relative w-full min-h-screen flex flex-col md:flex-row items-stretch justify-between overflow-hidden bg-white">
      {/* Left Content Side */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-start px-6 md:px-16 lg:px-24 pt-28 pb-20 md:pt-36 md:pb-32 relative z-10">
        {/* Floating outline icon 1 */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[8%] md:left-[12%] top-[15%] opacity-35 pointer-events-none transform -rotate-12 w-16 md:w-20"
        >
          <img src="/icon-1.png" alt="Briefcase Icon" className="w-full h-auto object-contain" />
        </motion.div>

        {/* Floating outline icon 2 */}
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute left-[40%] bottom-[12%] opacity-35 pointer-events-none transform rotate-12 w-16 md:w-20"
        >
          <img src="/icon-2.png" alt="Remote Control Icon" className="w-full h-auto object-contain" />
        </motion.div>

        <div className="flex flex-col gap-6 max-w-[500px]">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-black tracking-tight text-[#080B10] uppercase leading-none"
          >
            {data.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-gray-900 text-[18px] md:text-[18px] leading-[1.6]"
          >
            {data.description}
          </motion.p>
        </div>
      </div>

      {/* Right Building Graphic Side */}
      <div className="w-full md:w-1/2 min-h-[400px] md:min-h-screen relative">
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full h-full absolute inset-0"
        >
          <img
            src={data.image}
            alt="Neos Coder Headquarters Building"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
