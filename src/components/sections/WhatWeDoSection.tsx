import React from 'react';
import TypeText from '@/components/TypeText';

export default function WhatWeDoSection() {
  return (
    <div className="what-we-do opacity-0 max-md:relative max-md:h-auto max-md:py-12 max-md:w-full md:absolute md:inset-0 z-[65] flex flex-col justify-center pl-[5vw] md:pl-[8vw] pr-[5vw] md:pr-[40vw] pointer-events-none max-md:pointer-events-auto overflow-hidden max-md:!opacity-100">
      <img src="/bg_vactor.svg" alt="Background Vector" className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none z-[-1]" />
      <div className="w-full">
        <h2
          className="font-sans font-black leading-[1.05]"
          style={{ fontSize: 'clamp(40px, 7vw, 110px)', color: '#ffffff' }}
        >
          <TypeText text="What we do..." />
        </h2>
        <div
          className="text-white/80 mt-4 md:mt-8 max-w-[600px] leading-relaxed"
          style={{ fontSize: 'clamp(14px, 1.3vw, 19px)' }}
        >
          <p>
            We develop technology that helps businesses operate more efficiently and
            people interact with the digital world more seamlessly. From intelligent
            platforms and business applications to purpose-built digital products, our
            work is guided by usability and long-term value.
          </p>

          <p className="mt-4">
            Explore our range of software and technology solutions below.
          </p>
        </div>

        {/* Grid of services */}
        <div className="mt-12 md:mt-20 flex flex-col items-center relative max-w-[750px]">
          {/* Top Row */}
          <div className="flex justify-between items-center w-full relative z-10 px-2 md:px-10">
            <span className="font-medium text-[10px] sm:text-xs md:text-3xl tracking-wide">Ideate</span>
            <img src="/line.svg" alt="Divider" className="h-[30px] md:h-[90px] w-[8px] md:w-[12px] object-cover" />
            <span className="font-medium text-[10px] sm:text-xs md:text-3xl tracking-wide">Validate</span>
            <img src="/line.svg" alt="Divider" className="h-[30px] md:h-[90px] w-[8px] md:w-[12px] object-cover" />
            <span className="font-medium text-[10px] sm:text-xs md:text-3xl tracking-wide">Prototype</span>
          </div>

          {/* Horizontal SVG Divider */}
          <div className="w-[115%] flex items-center justify-center z-0 py-2 md:py-4">
            <img src="/line_h.svg" alt="Divider" className="w-full h-[6px] md:h-[12px] object-fill" />
          </div>

          {/* Bottom Row */}
          <div className="flex justify-between items-center w-full relative z-10 px-2 md:px-10">
            <span className="font-medium text-[10px] sm:text-xs md:text-3xl tracking-wide">Build</span>
            <img src="/line.svg" alt="Divider" className="h-[30px] md:h-[90px] w-[8px] md:w-[12px] object-cover" />
            <span className="font-medium text-[10px] sm:text-xs md:text-3xl tracking-wide">Launch</span>
            <img src="/line.svg" alt="Divider" className="h-[30px] md:h-[90px] w-[8px] md:w-[12px] object-cover" />
            <span className="font-medium text-[10px] sm:text-xs md:text-3xl tracking-wide mr-0 md:mr-[-100px]">Evolve</span>
          </div>
        </div>
      </div>
    </div>
  );
}
