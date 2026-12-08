"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { skybookData, SkybookLineupItem } from "@/data/skybookData";

export default function SkybookLineupsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const lineupProducts = skybookData.lineups;

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const itemWidth = window.innerWidth < 768 ? 320 : 450;
      const scrollTo = direction === "left" ? scrollLeft - itemWidth : scrollLeft + itemWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <div
      className="relative w-full h-full bg-white py-24 px-4 md:px-8 lg:px-12 flex flex-col items-center justify-center overflow-y-auto"
      style={{
        backgroundImage: "radial-gradient(#e5e7eb 4px, transparent 1.5px)",
        backgroundSize: "60px 60px",
      }}
    >
      <style dangerouslySetInnerHTML={{
        __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />

      <div className="w-full max-w-[1400px] mx-auto flex flex-col">
        {/* Section Header & Navigation */}
        <div className="flex items-center justify-between w-full mb-12 px-4">
          <h3 className="text-black font-semibold text-2xl md:text-3xl tracking-tight">
            {skybookData.lineupsHeading}
          </h3>
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-black hover:bg-black hover:text-white hover:border-black transition-all duration-300 cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-black hover:bg-black hover:text-white hover:border-black transition-all duration-300 cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div
          ref={scrollRef}
          className="flex gap-8 md:gap-16 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-4 px-4"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {lineupProducts.map((product: SkybookLineupItem) => (
            <div
              key={product.id}
              className="flex flex-col items-center relative w-[280px] md:w-[400px] shrink-0 snap-start group"
            >
              {/* Action Button: Black Circle with Arrow pointing up-right */}
              <div className="w-full flex justify-end mb-4 pr-6 md:pr-12">
                <Link
                  href={product.linkUrl}
                  className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-black flex items-center justify-center text-white hover:bg-[#3b82f6] hover:scale-110 transition-all duration-300 shadow-md group/btn cursor-pointer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  >
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </Link>
              </div>

              {/* Product Image */}
              <Link
                href={product.linkUrl}
                className="h-48 md:h-64 flex items-center justify-center w-full mb-6 relative cursor-pointer"
              >
                <img
                  src={product.imageSrc}
                  alt={product.name}
                  className="max-h-full max-w-[85%] object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              {/* Product Name */}
              <Link href={product.linkUrl} className="cursor-pointer">
                <h4 className="text-black font-black text-lg md:text-xl tracking-wider text-center uppercase hover:text-[#3b82f6] transition-colors">
                  {product.name}
                </h4>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
