"use client";

import React from "react";
import TypeText from "@/components/TypeText";

interface Props {
  data: {
    heading: string;
    description: string;
    image: string;
    buttonText: string;
    href: string;
  };
}

// Inner content for the Career page's newsletter-style card (passed to NewsletterFooter -> NewsletterSection),
// so it gets the same card, alignment and card -> footer morph as the home page. Mirrors the newsletter's
// layout: image left half, typed heading + copy + white button right half.
export default function CareerCtaContent({ data }: Props) {
  return (
    <>
      <div className="w-full md:w-1/2 flex justify-center items-center relative mb-6 md:mb-0">
        <div className="relative w-[220px] h-[220px] md:w-[420px] md:h-[420px] rounded-[24px] overflow-hidden border border-white/10 shadow-2xl">
          <img src={data.image} alt="A NeosCoder team member" className="absolute inset-0 w-full h-full object-cover" />
        </div>
      </div>

      <div className="w-full md:w-1/2 flex flex-col justify-center items-start md:pl-[5%] max-md:px-1">
        <h2 className="text-3xl md:text-5xl lg:text-[56px] font-bold mb-4 md:mb-8 tracking-tight text-white">
          <TypeText text={data.heading} allScreens />
        </h2>
        <p className="text-gray-300 text-base md:text-[20px] leading-[1.6] mb-6 md:mb-12 max-w-[500px]">{data.description}</p>
        <a
          href={data.href}
          target="_blank"
          rel="noopener noreferrer"
          className="h-[65px] px-8 bg-white text-black font-bold rounded-[14px] inline-flex items-center justify-center gap-3 hover:bg-gray-200 transition-colors whitespace-nowrap text-[16px] md:text-[18px]"
        >
          {data.buttonText}
          <span className="bg-black text-white rounded-full p-1.5 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </span>
        </a>
      </div>
    </>
  );
}
