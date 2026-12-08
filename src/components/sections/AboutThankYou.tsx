"use client";

import React from "react";
import { motion } from "framer-motion";
import { AboutData } from "@/data/aboutData";

interface AboutThankYouProps {
  data: AboutData["thankYouSection"];
}

export default function AboutThankYou({ data }: AboutThankYouProps) {
  return (
    <section className="w-full py-24 md:py-32 px-6 flex flex-col items-center justify-center text-center bg-white overflow-hidden">
      <div className="max-w-[800px] flex flex-col items-center gap-8">

        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-black uppercase text-[#080B10] tracking-tight"
        >
          {data.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-gray-900 text-sm md:text-base leading-[1.6] max-w-[650px]"
        >
          {data.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-4"
        >
          <img
            src={data.logo}
            alt="Neos Coder Logo"
            className="h-16 md:h-42 object-contain"
          />
        </motion.div>

      </div>
    </section>
  );
}
