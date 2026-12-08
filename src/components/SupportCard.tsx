"use client";

import React from "react";

export interface SupportCardProps {
  imageSrc: string;
  imageAlt?: string;
  badgeText?: string;
  subtitle?: string;
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
}

export default function SupportCard({
  imageSrc,
  imageAlt = "Support Card Image",
  badgeText,
  subtitle,
  title,
  description,
  children,
  className = "",
}: SupportCardProps) {
  return (
    <div
      className={`relative flex flex-col bg-[#f3f4f6] rounded-[28px] overflow-visible border border-gray-200/60 shadow-sm transition-all duration-300 hover:shadow-md ${className}`}
    >
      {/* Top Accent Pill/Bar (Matching Figma top rounded border accent) */}
      <div className="w-full h-3 bg-[#e8e9eb] rounded-t-[28px]" />

      {/* Vertical Badge sticking on right edge (e.g. "Important!") */}
      {badgeText && (
        <div
          className="absolute right-[34px] translate-x-full top-[50%] -translate-y-1/2 z-30 bg-black text-white text-xs md:text-sm font-semibold py-2 px-2.5 rounded-r-[20px] rounded-l-none shadow-md flex items-center justify-center tracking-normal select-none pointer-events-none"
          style={{
            writingMode: "vertical-rl",
            textOrientation: "mixed",
            transform: "translateY(-50%) rotate(180deg)",
          }}
        >
          {badgeText}
        </div>
      )}

      {/* Upper Image Container */}
      <div className="w-full h-[260px] sm:h-[300px] md:h-[340px] bg-white relative overflow-hidden flex items-center justify-center p-6">
        <img
          src={imageSrc}
          alt={imageAlt}
          className="w-auto h-full max-h-[92%] object-contain drop-shadow-xl transform hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Lower Content Container */}
      <div className="p-6 md:p-8 flex flex-col justify-between flex-1 bg-[#f3f4f6] rounded-b-[28px]">
        <div>
          {subtitle && (
            <h3 className="text-lg md:text-xl font-bold text-black mb-1">
              {subtitle}
            </h3>
          )}
          <h2 className="text-xl sm:text-2xl md:text-[26px] font-bold text-black tracking-tight leading-snug">
            {title}
          </h2>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed mt-3.5 mb-8 font-normal">
            {description}
          </p>
        </div>

        {/* Action Buttons / Footer Content */}
        <div className="w-full mt-auto">{children}</div>
      </div>
    </div>
  );
}
