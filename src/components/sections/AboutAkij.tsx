"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { AboutData } from "@/data/aboutData";

interface AboutAkijProps {
  data: AboutData["akijSection"];
}

export default function AboutAkij({ data }: AboutAkijProps) {
  return (
    <section className="w-full py-20 md:py-28 px-6 md:px-16 lg:px-24 bg-white overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-42 mx-auto">

        {/* Left Column: Building glass skyscraper graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full lg:w-[45%] aspect-[3/4] lg:aspect-[4/5] overflow-hidden shadow-lg shrink-0 hover:scale-[1.01] transition-transform duration-300 bg-gray-50"
        >
          <img
            src={data.building}
            alt="Akij Glass Skyscraper Building"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Right Column: Copy + Brand logo + controls */}
        <div className="w-full lg:w-[55%] flex flex-col items-start gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <img
              src={data.logo}
              alt="Akij Venture Logo"
              className="h-16 md:h-20 object-contain"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-gray-900 text-sm md:text-[18px] leading-[1.6] max-w-[600px]"
          >
            {data.description}
          </motion.p>

          {/* Circular Social Buttons and Visit CTA */}
          <div className="flex flex-wrap items-center justify-between w-full gap-6 mt-4 border-t border-gray-100 pt-8">

            {/* Circular Social Buttons */}
            <div className="flex items-center gap-3">
              <a href={data.socials.facebook} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center hover:bg-black/85 transition-colors shadow-sm" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href={data.socials.instagram} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center hover:bg-black/85 transition-colors shadow-sm" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href={data.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center hover:bg-black/85 transition-colors shadow-sm" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href={data.socials.youtube} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center hover:bg-black/85 transition-colors shadow-sm" aria-label="YouTube">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="currentColor" />
                </svg>
              </a>
            </div>

            {/* Visit CTA */}
            <a
              href="https://akijventure.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black hover:bg-black/90 text-white font-bold text-xs md:text-sm py-3.5 px-8 rounded-[4px] flex items-center justify-center gap-2.5 transition-colors shadow-sm shrink-0"
            >
              <span>Visit us</span>
              <ArrowUpRight size={18} />
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}
