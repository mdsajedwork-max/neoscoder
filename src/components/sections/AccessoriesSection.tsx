"use client";
import Reveal from "@/components/Reveal";

import React from "react";
import Link from "next/link";

export default function AccessoriesSection() {
  return (
    <>
      <div className="accessories-slide max-md:relative max-md:h-auto max-md:py-6 max-md:w-full md:absolute md:inset-0 z-[45] pointer-events-none max-md:translate-x-0 md:translate-x-[100vw] flex overflow-hidden max-md:pointer-events-auto">
        {/* Background */}
        <div className="absolute inset-0 z-0 bg-[#FFEEB8]" />

        {/* Main Content */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-between px-[5vw] md:px-[8vw] max-md:pb-4 max-md:pt-4 md:pb-20 md:pt-32">
          <div className="w-full flex flex-col md:flex-row justify-between flex-1 relative max-md:mt-0 md:mt-20">
            {/* Left Side: Title and Keyboard */}
            <div className="w-full md:w-[45%] flex flex-col h-full relative">
              <h2
                className="font-sans font-black leading-[1.05] text-black acc-title opacity-0 z-10 max-md:!opacity-100"
                style={{ fontSize: "clamp(40px, 5.5vw, 85px)" }}
              >
                <Reveal as="span" from="left" className="block">
                  NEOSCODER
                  <br />
                  ACCESSORIES
                </Reveal>
              </h2>

              <div className="mt-10 md:mt-auto mb-2 md:mb-10 w-[70%] md:w-[85%] max-w-[600px] acc-keyboard opacity-0 self-start z-20 max-md:!opacity-100">
                <Reveal from="left" delay={0.15}>
                  <img
                    src="/keyboard.webp"
                    alt="Keyboard"
                    className="w-full h-auto drop-shadow-xl"
                  />
                </Reveal>
              </div>
            </div>

            {/* Right Side: Headphone, Text and Buttons */}
            <div className="w-full md:w-[50%] flex flex-col h-full items-end mt-10 md:mt-0 relative">
              <div className="absolute top-[-90px] md:top-[-220px] right-[-5%] sm:right-[0%] md:right-[5%] w-[48%] sm:w-[70%] md:w-[100%] max-w-[600px] flex justify-center acc-headphone opacity-0 z-30 max-md:!opacity-100">
                <Reveal from="right" delay={0.15}>
                  <img
                    src="/Headphone.webp"
                    alt="Headphone"
                    className="w-full h-auto drop-shadow-[0_25px_35px_rgba(0,0,0,0.2)]"
                  />
                </Reveal>
              </div>

              <div className="mt-[90px] sm:mt-[150px] md:mt-auto mb-4 md:mb-10 w-full max-w-lg flex flex-col z-10 px-4 md:px-0">
                <p
                  className="text-black/80 leading-relaxed font-semibold acc-text opacity-0 text-justify max-md:!opacity-100"
                  style={{ fontSize: "clamp(14px, 1.1vw, 17px)" }}
                >
                  The right tools make all the difference. Explore responsive
                  keyboards, precise trackpads, and thoughtfully designed
                  accessories that bring more comfort, control, and productivity
                  to your workspace.
                </p>
                <div className="flex gap-4 mt-6 md:mt-8 acc-buttons opacity-0 pointer-events-auto max-md:!opacity-100">
                  <Link href="/accessories" className="w-auto">
                    <button className="w-full flex items-center justify-center gap-2 px-4 py-2 md:px-6 md:py-3 bg-black text-white rounded-sm font-bold hover:bg-gray-900 transition-colors cursor-pointer">
                      All Accessories
                      <svg
                        className="w-4 h-4 md:w-5 md:h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
