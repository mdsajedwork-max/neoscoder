"use client";

import React from "react";
import { motion } from "framer-motion";
import { Plus, FileText } from "lucide-react";

export interface AccessorySplitPanelProps {
  title: string;
  description: string;
  image: string;
  bgImage?: string;
  category?: string;
  price?: string;
  tag?: string;
  isUpcoming?: boolean;
  bordered?: boolean;
  fullWidth?: boolean;
  onDetailsClick?: () => void;
  onContactClick?: () => void;
}

export default function AccessorySplitPanel({
  title,
  description,
  image,
  bgImage,
  category,
  price,
  tag,
  isUpcoming: isUpcomingProp = false,
  bordered = false,
  fullWidth = false,
  onDetailsClick,
  onContactClick,
}: AccessorySplitPanelProps) {
  const isUpcoming = isUpcomingProp || tag === "UPCOMING";

  return (
    <div
      className={`${fullWidth ? "w-full" : "w-full md:w-1/2"
        } min-h-[75vh] md:min-h-[90vh] flex flex-col items-center justify-between py-20 px-6 relative overflow-hidden bg-[#fafafa] ${bordered ? "border-r border-gray-100" : ""
        }`}
    >
      {/* Product picture background */}
      {bgImage && (
        <div
          className="absolute inset-0 z-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
      )}

      <div className="z-10 text-center max-w-[480px] flex flex-col items-center gap-4 mt-4">
        <div className="flex items-center gap-2">
          {category && (
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              {category}
            </span>
          )}
          {isUpcoming && (
            <span className="text-[10px] font-extrabold uppercase tracking-wider bg-black text-white px-2.5 py-0.5 rounded-full">
              UPCOMING
            </span>
          )}
        </div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-5xl lg:text-[56px] font-black tracking-tight text-[#080B10] uppercase"
        >
          {title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-gray-600 text-sm md:text-base leading-[1.6] line-clamp-3"
        >
          {description}
        </motion.p>
      </div>

      {/* Foreground product image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
        className="w-full max-w-[600px] flex justify-center items-center my-6 z-10"
      >
        <img
          src={image}
          alt={title}
          className="w-full h-auto object-contain max-h-[450px] drop-shadow-2xl transform hover:scale-[1.03] transition-transform duration-550 cursor-pointer"
          onClick={() => onDetailsClick && onDetailsClick()}
        />
      </motion.div>

      {/* Action buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        className="flex flex-row items-center justify-center gap-4 z-10 w-full"
      >
        <button
          onClick={() => onDetailsClick && onDetailsClick()}
          className="border border-black/30 hover:border-black text-black transition-all px-6 py-3.5 rounded-[4px] flex items-center justify-center gap-2 font-bold text-sm md:text-base bg-transparent hover:bg-black/5 cursor-pointer"
        >
          <span>Details</span>
          <FileText size={16} className="text-black/70" />
        </button>
        <button
          onClick={() =>
            onContactClick
              ? onContactClick()
              : (window.location.href = "/support")
          }
          className="bg-black hover:bg-black/90 text-white transition-all px-6 py-3.5 rounded-[4px] flex items-center justify-center gap-2 font-bold text-sm md:text-base shadow-sm cursor-pointer"
        >
          <span>Contact Us</span>
          <div className="bg-white text-black rounded-full p-0.5 flex items-center justify-center">
            <Plus size={12} strokeWidth={3} />
          </div>
        </button>
      </motion.div>
    </div>
  );
}
