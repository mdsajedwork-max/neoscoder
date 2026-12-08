import React from "react";
import Reveal from "@/components/Reveal";

export default function VCardSection() {
  return (
    <>
      {/* ── VCARD SLIDE (Phase 5 & 6, Sliding in from Right) ──────────────── */}
      <div className="vcard-slide max-md:relative max-md:h-auto max-md:pt-16 max-md:pb-0 max-md:w-full md:absolute md:inset-0 z-[45] pointer-events-none max-md:translate-x-0 md:translate-x-[100vw] flex overflow-hidden bg-[#050505] max-md:pointer-events-auto">
        {/* Main Content */}
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
          {/* VText SVG Background */}
          <div className="absolute inset-0 flex items-center justify-center max-md:items-start max-md:pt-10 opacity-0 vcard-vtext pointer-events-none max-md:!opacity-100">
            <img
              src="/vtext.svg"
              alt="V Shape"
              className="w-[80vw] max-md:w-[110vw] max-md:max-w-none max-w-[900px] h-auto object-contain opacity-50 max-md:opacity-70"
            />
          </div>

          {/* VCard Text */}
          <h2
            className="font-sans font-black text-white text-center leading-[1.0] vcard-title z-10 mt-6"
            style={{
              fontSize: "clamp(65px, 15vw, 200px)",
              letterSpacing: "-0.02em",
            }}
          >
            Neos
            <br />
            <span
              className="vcard-highlight inline-block"
              style={{
                backgroundImage:
                  "linear-gradient(to top, #F3924D 50%, #ffffff 50%)",
                backgroundSize: "100% 200%",
                backgroundPosition: "0% 0%",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              V Card
            </span>
          </h2>

          <div
            className="vcard-content max-md:relative max-md:top-auto max-md:transform-none max-md:opacity-100 max-md:pointer-events-auto max-md:mt-6 max-md:pb-0 absolute flex flex-col items-center opacity-0 pointer-events-none translate-y-[50px] z-10 w-full px-4 top-[55%] md:top-[58%] max-md:!opacity-100"
          >
            <p
              className="text-white/60 text-center max-w-[550px] mb-6 md:mb-8 font-medium leading-relaxed"
              style={{ fontSize: "clamp(13px, 1.2vw, 18px)" }}
            >
              The bridge between your physical presence and digital excellence. One tap to share everything you are.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-[400px] sm:w-auto">
              <button className="bg-white text-black px-4 py-3 md:px-8 md:py-3 rounded-[14px] font-bold hover:bg-gray-200 transition-colors pointer-events-auto w-full sm:w-auto text-[15px] md:text-base">
                Shop Collection
              </button>
              <button className="bg-transparent text-white border border-white/20 px-4 py-3 md:px-8 md:py-3 rounded-[14px] font-bold hover:bg-white/10 transition-colors pointer-events-auto w-full sm:w-auto text-[15px] md:text-base">
                App Preview
              </button>
            </div>

            {/* Mobile: CTO & User cards — assets are cropped to bleed off the right edge */}
            <div className="md:hidden relative w-[calc(100%+2rem)] h-[470px] mt-8 -mx-4 overflow-hidden">
              <div className="absolute top-10 right-0 w-[70%] h-[300px] bg-[#F3924D]/10 blur-[70px] rounded-full" />
              <img
                src="/cto.webp"
                alt="CTO VCard"
                className="absolute top-0 -right-[2%] w-[62%] object-contain drop-shadow-2xl z-0"
                style={{ animation: "heroFloat 6s ease-in-out infinite" }}
              />
              <img
                src="/user.webp"
                alt="User VCard"
                className="absolute -bottom-[3%] -right-[6%] w-[74%] z-10 object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
              />
              <p className="absolute left-6 bottom-24 w-[26%] text-left text-white/70 text-sm font-semibold leading-snug">
                <Reveal as="span" from="left" delay={0.2} className="block">Tap.<br />Share.<br /><span className="text-[#F3924D]">Connect.</span></Reveal>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── VCARD SLIDE FOREGROUND (Phase 5 & 6, Above Global Vector Frame) ──────────────── */}
      <div className="vcard-slide-foreground max-md:hidden absolute inset-0 z-[55] pointer-events-none max-md:translate-x-0 md:translate-x-[100vw] max-md:pointer-events-auto">
        {/* VCard Images (CTO & User) */}
        <div className="absolute bottom-0 right-0 w-[100%] md:w-[45vw] max-w-[700px] h-[35%] md:h-full pointer-events-none">
          <img
            src="/cto.webp"
            alt="CTO VCard"
            className="vcard-cto absolute top-[-20%] md:top-[20%] right-0 w-[45%] md:w-[60%] object-contain drop-shadow-2xl"
          />
          <img
            src="/user.webp"
            alt="User VCard"
            className="vcard-user absolute bottom-[-15%] md:bottom-[-5%] right-[-12%] md:right-[-15%] w-[60%] md:w-[75%] object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]"
          />
        </div>
      </div>
    </>
  );
}
