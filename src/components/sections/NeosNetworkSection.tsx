"use client";

import React from 'react';
import Link from 'next/link';

export default function NeosNetworkSection() {
  return (
    <div className="neos-network-slide max-md:relative max-md:h-auto max-md:py-20 max-md:w-full md:absolute md:inset-0 z-[45] pointer-events-auto max-md:translate-x-0 md:translate-x-[100vw] flex overflow-hidden bg-[#030514]">

      {/* Top right ambient glow (Figma matching gradient) */}
      <div className="absolute top-[-20%] right-[-10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-blue-600/15 rounded-full blur-[150px] pointer-events-none z-0 will-change-transform" />

      {/* Background Vectors (Exported from Figma) */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <img src="/Vector 1.svg" alt="Vector 1" className="absolute top-0 left-0 w-full h-auto" />
        <img src="/Vector 2.svg" alt="Vector 2" className="absolute top-0 left-0 w-full h-auto" />
      </div>

      {/* The bright white solid dome at the bottom */}
      <div className="nn-light-curve absolute bottom-[-30vh] left-[-10vw] right-[-10vw] h-[40vh] pointer-events-none z-[25] opacity-0 flex justify-center max-md:!opacity-100 max-md:hidden">
        <div className="w-[150%] h-full bg-white" style={{
          borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
          boxShadow: '0 -4px 30px rgba(255,255,255,0.60)'
        }} />
      </div>

      {/* Mobile: stacked layout. Desktop: absolute overlay layout */}
      <div className="relative z-10 w-full flex flex-col justify-center px-[5vw] md:px-0 md:contents">
        {/* Title Container */}
        <div className="nn-title-container md:absolute md:inset-0 flex items-center justify-center pointer-events-none z-10 md:pl-20 mt-0 md:mt-0 max-md:pb-8">
          <h2 className="neos-network-text font-sans font-black text-white text-center md:text-left leading-[1.1] tracking-tight origin-left" style={{ fontSize: 'clamp(50px, 11vw, 180px)' }}>
            NEOS<br />NETWORK
          </h2>
        </div>

        {/* Content Container */}
        <div className="nn-content-right md:absolute md:inset-0 flex flex-col justify-center pointer-events-auto z-20 opacity-0 md:pl-[50vw] pr-0 md:pr-20 mt-0 md:mt-0 max-md:!opacity-100">
          <p className="text-white text-[14px] md:text-[17px] max-w-[550px] mb-6 md:mb-8 leading-[1.7] font-medium tracking-wide">
            The Neos Ecosystem brings our software and hardware solutions together to create a more connected experience. From managing businesses and simplifying everyday processes to enabling smarter interactions, our technologies are designed to work across different needs, delivering practical value through an integrated ecosystem.
          </p>
          <div className="flex flex-nowrap gap-3 md:gap-4 pointer-events-auto mt-4">
            <Link
              href="/software"
              className="px-8 max-md:px-3 max-md:flex-1 max-md:justify-center whitespace-nowrap py-3 rounded-[6px] font-bold border border-gray-400 text-white hover:bg-white/10 transition-colors flex items-center gap-2 cursor-pointer"
            >
              Details <img src="/file.svg" alt="file" className="w-4 h-4 inline" style={{ filter: 'invert(1)' }} />
            </Link>
            <Link
              href="/support"
              className="px-8 max-md:px-3 max-md:flex-1 max-md:justify-center whitespace-nowrap py-3 rounded-[6px] font-bold bg-white text-black hover:bg-gray-200 transition-colors flex items-center gap-2 cursor-pointer"
            >
              Contact Us
              <img src="/contact_us_logo.png" alt="Contact Us" className="w-5 h-5 object-contain" />
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
