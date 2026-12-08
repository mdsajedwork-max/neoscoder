import React from "react";
import Globe from "@/components/Globe";
import { PipesBackground } from "@/components/Pipes";

export default function HeroSection() {
  return (
    <>
      <h1 className="sr-only">
        Custom software and connected products from Dhaka
      </h1>

      {/* ── Starfield particles ─────────────────────────────── */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[18%] left-[22%] w-1 h-1 bg-white rounded-full opacity-40 shadow-[0_0_8px_#fff]" />
        <div className="absolute top-[42%] right-[28%] w-1.5 h-1.5 bg-blue-300 rounded-full opacity-60 shadow-[0_0_12px_#93c5fd]" />
        <div className="absolute bottom-[32%] left-[38%] w-1 h-1 bg-white rounded-full opacity-25 shadow-[0_0_8px_#fff]" />
        <div className="absolute top-[65%] right-[18%] w-0.5 h-0.5 bg-blue-400 rounded-full opacity-50" />
        <div className="absolute bottom-[-20%] left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-blue-900/20 rounded-full blur-[120px] max-md:blur-[60px] pointer-events-none will-change-transform" />
        {/* Top right ambient glow */}
        <div className="absolute top-[-15%] right-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-blue-600/20 rounded-full blur-[130px] max-md:blur-[60px] pointer-events-none z-0 will-change-transform" />
      </div>

      {/* Pipes – hidden on mobile */}
      <div className="pipes-wrapper absolute inset-0 z-[55] pointer-events-none">
        <PipesBackground />
      </div>

      {/* Globe – hidden on mobile via CSS */}
      <div className="globe-container absolute bottom-0 top-0 right-0 left-0 md:left-20 pointer-events-none z-[60] opacity-0">
        <Globe />
      </div>

      {/* ─────────────────────────────────────────────────────────
          DESKTOP: absolute-positioned halves controlled by GSAP
          MOBILE:  hidden — replaced by the mobile hero block below
      ───────────────────────────────────────────────────────── */}

      {/* CODER – behind Globe on desktop */}
      <div className="hero-logo-part absolute top-0 bottom-0 right-0 left-0 md:left-20 z-[58] flex flex-col items-center justify-center pointer-events-none select-none max-md:hidden">
        <div className="relative w-full px-6 md:px-0 md:w-[60vw] max-w-[720px] flex items-center justify-center">
          <div
            className="coder-text w-full opacity-0"
            style={{
              aspectRatio: "721/470",
              background:
                "linear-gradient(180deg, rgba(255, 255, 255, 0.95) 40%, rgba(255, 255, 255, 0.25) 100%)",
              WebkitMaskImage: "url(/logo.svg)",
              WebkitMaskSize: "100% 100%",
              WebkitMaskRepeat: "no-repeat",
              maskImage: "url(/logo.svg)",
              maskSize: "100% 100%",
              maskRepeat: "no-repeat",
              clipPath: "inset(45% 0 0 0)",
            }}
          />
        </div>
      </div>

      {/* NEOS + Tagline – in front of Globe on desktop */}
      <div className="hero-logo-part absolute top-0 bottom-0 right-0 left-0 md:left-20 z-[65] flex flex-col items-center justify-center pointer-events-none select-none max-md:hidden">
        <div className="relative w-full px-6 md:px-0 md:w-[60vw] max-w-[720px] h-auto flex items-center justify-center">
          <img
            src="/logo.svg"
            alt="NEOS Logo"
            className="neos-text w-full h-auto drop-shadow-xl opacity-0"
            style={{ clipPath: "inset(0 0 55% 0)" }}
          />
          <p
            className="tagline-text absolute font-sans font-medium tracking-[0.2em] text-white/90 whitespace-nowrap top-[54.4%] opacity-0"
            style={{
              fontSize: "clamp(11px, 2vw, 24px)",
              transform: "translateY(-50%)",
            }}
          >
            Intelligent Innovation and Beyond
          </p>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────
          MOBILE HERO — compact block, logo centered inside orbit ring
          with tech icons orbiting; CSS-only motion
      ───────────────────────────────────────────────────────── */}
      <div className="md:hidden relative overflow-hidden flex flex-col items-center justify-center px-4 pt-28 pb-16 z-[65] select-none pointer-events-none">
        <div className="relative w-[88vw] max-w-[380px] aspect-square flex items-center justify-center">
          {/* Orbit rings */}
          <div className="hero-orbit absolute inset-0 rounded-full border border-blue-400/25">
            {[
              { a: 0, icon: "react" },
              { a: 90, icon: "node" },
              { a: 180, icon: "ai" },
              { a: 270, icon: "vs" },
            ].map(({ a, icon }) => (
              <div
                key={icon}
                className="absolute inset-0"
                style={{ transform: `rotate(${a}deg)` }}
              >
                <div
                  className="hero-orbit-icon absolute left-1/2 top-0 -ml-5 -mt-5 w-10 h-10 flex items-center justify-center"
                  style={{ ["--a" as string]: `${a}deg` }}
                >
                  {icon === "react" && (
                    <svg viewBox="0 0 100 100" className="w-9 h-9" fill="none" stroke="#61dafb" strokeWidth="5">
                      <ellipse cx="50" cy="50" rx="45" ry="18" />
                      <ellipse cx="50" cy="50" rx="45" ry="18" transform="rotate(60 50 50)" />
                      <ellipse cx="50" cy="50" rx="45" ry="18" transform="rotate(-60 50 50)" />
                      <circle cx="50" cy="50" r="8" fill="#61dafb" stroke="none" />
                    </svg>
                  )}
                  {icon === "node" && (
                    <svg viewBox="0 0 100 100" className="w-8 h-8">
                      <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" fill="#43853d" stroke="#68a063" strokeWidth="2" />
                    </svg>
                  )}
                  {icon === "ai" && (
                    <div className="w-9 h-9 bg-[#8f6a5b] rounded-md flex items-center justify-center shadow-lg">
                      <span className="text-[#ffb75e] font-bold text-base leading-none">Ai</span>
                    </div>
                  )}
                  {icon === "vs" && (
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/visualstudio/visualstudio-original.svg"
                      alt=""
                      className="w-8 h-8"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="hero-orbit-rev absolute inset-[16%] rounded-full border border-white/10">
            <span className="absolute -bottom-1 left-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_#fff]" />
          </div>
          <div className="absolute inset-0 rounded-full bg-blue-600/10 blur-[70px] -z-10" />
          <span className="hero-twinkle absolute -top-2 left-[6%] w-1 h-1 rounded-full bg-white" />
          <span className="hero-twinkle absolute top-[30%] -right-1 w-1.5 h-1.5 rounded-full bg-blue-300" style={{ animationDelay: "1.2s" }} />

          {/* Logo: same fixed structure as desktop (NEOS / tagline / CODER) */}
          <div className="mobile-hero-logo relative w-[84%]" style={{ aspectRatio: "721/470" }}>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.95) 40%, rgba(255,255,255,0.25) 100%)",
                WebkitMaskImage: "url(/logo.svg)",
                WebkitMaskSize: "100% 100%",
                WebkitMaskRepeat: "no-repeat",
                maskImage: "url(/logo.svg)",
                maskSize: "100% 100%",
                maskRepeat: "no-repeat",
                clipPath: "inset(45% 0 0 0)",
              }}
            />
            <img
              src="/logo.svg"
              alt="NEOS"
              className="absolute inset-0 w-full h-full drop-shadow-xl"
              style={{ clipPath: "inset(0 0 55% 0)" }}
            />
            <p
              className="mobile-hero-tagline absolute left-0 right-0 text-center font-sans font-medium text-white/80 whitespace-nowrap top-[54.4%]"
              style={{ fontSize: "clamp(8px, 2.7vw, 12px)", transform: "translateY(-50%)", letterSpacing: "0.18em" }}
            >
              Intelligent Innovation and Beyond
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
