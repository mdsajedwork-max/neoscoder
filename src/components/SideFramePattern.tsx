import React from "react";

// The circuit "side frame" pattern from the home page (see the global vector frame in
// src/app/HomeClient.tsx): /sideframe.svg used as a mask, with two blue-white light gradients
// sweeping down through it (`translateLight` keyframes in globals.css). Decorative only.
// Place inside a `relative overflow-hidden` parent; give content `relative z-10` to sit above it.
// With reduced motion the light stays still.
export default function SideFramePattern({ className = "" }: { className?: string }) {
  const sweep = "absolute inset-0 w-full h-full motion-reduce:!animate-none";
  return (
    <div
      aria-hidden
      className={`absolute right-0 top-0 bottom-0 w-[30vw] max-w-[450px] pointer-events-none hidden md:block ${className}`}
      // Fade the whole pattern (and its moving light) out towards the left edge.
      style={{
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 70%)",
        maskImage: "linear-gradient(to right, transparent 0%, black 70%)",
      }}
    >
      <div
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{
          WebkitMaskImage: "url(/sideframe.svg)",
          WebkitMaskSize: "auto 150vh",
          WebkitMaskPosition: "right center",
          WebkitMaskRepeat: "no-repeat",
          maskImage: "url(/sideframe.svg)",
          maskSize: "auto 150vh",
          maskPosition: "right center",
          maskRepeat: "no-repeat",
        }}
      >
        <div
          className={sweep}
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(59,130,246,0.4) 20%, #ffffff 50%, rgba(59,130,246,0.4) 80%, transparent 100%)",
            animation: "translateLight 6s linear infinite",
          }}
        />
        <div
          className={sweep}
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(96,165,250,0.4) 20%, #ffffff 50%, rgba(96,165,250,0.4) 80%, transparent 100%)",
            filter: "blur(3px) drop-shadow(0 0 12px rgba(59,130,246,0.9))",
            animation: "translateLight 6s linear infinite",
          }}
        />
      </div>
    </div>
  );
}
