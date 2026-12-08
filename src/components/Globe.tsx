"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

// Orbital setup is now handled entirely in the animation block

export default function Globe() {
  const ringGroupRef = useRef<SVGGElement>(null);
  const shockRingRef = useRef<SVGCircleElement>(null);
  const sphereRef = useRef<HTMLDivElement>(null);
  const specRef = useRef<HTMLDivElement>(null);
  const iconRef0 = useRef<HTMLDivElement>(null);
  const iconRef1 = useRef<HTMLDivElement>(null);
  const iconRef2 = useRef<HTMLDivElement>(null);
  const iconRef3 = useRef<HTMLDivElement>(null);

  // The rotation + orbiting-icon tweens run forever (repeat:-1 / self-rescheduling).
  // Once the user scrolls past the hero, Globe is invisible but this keeps doing
  // trig + style writes on every frame. Track the live tweens so an
  // IntersectionObserver can pause/resume them exactly where they left off —
  // identical animation while visible, zero work while off-screen.
  const isHeroVisibleRef = useRef(true);
  const activeTweensRef = useRef<Record<string, gsap.core.Tween>>({});

  useGSAP(() => {
    // Slowly rotate the electric arc group
    if (ringGroupRef.current) {
      const rotateTween = gsap.to(ringGroupRef.current, {
        rotateZ: 360,
        duration: 200,
        repeat: -1,
        ease: "linear",
        transformOrigin: "50% 50%",
      });
      activeTweensRef.current.rotate = rotateTween;
    }

    // The electric shock ring now relies purely on the SVG turbulence animation
    // to naturally run up and down without rotating or blinking.

    // 1. Group 1: React and Node on Outermost Track
    // 2. Group 2: Visual Studio and AI on Middle and Inner Tracks
    const reactRef = iconRef0;
    const figmaRef = iconRef2;
    const vsRef = iconRef3;
    const aiRef = iconRef1;

    const radiusOuter = 540;
    const radiusMiddle = 460;
    const radiusInner = 380;

    // Instead of fixed angles, we define dynamic phases and a base angle.
    // baseAngle is the center of the visible arc.
    // At top (home), visible arc is top half (center is -90 deg).
    // Scrolled down, visible arc is bottom-left (center is 135 deg).
    const scrollState = {
      baseAngle: -90,
      amplitude: 70, // Spread when at the top
    };

    // Animate the baseAngle based on scroll so icons migrate to the visible portion
    gsap.to(scrollState, {
      baseAngle: 135,
      amplitude: 45, // Tighter spread when globe is small and tucked in corner
      ease: "none",
      scrollTrigger: {
        trigger: "#hero-scroll-container",
        start: "top top",
        // Kept proportional to HomeClient's own pinned-timeline shortening
        // on mobile (900% vs 1500%, i.e. the same 0.6x) so the icon
        // migration stays in sync with the rest of the hero phase.
        end:
          typeof window !== "undefined" && window.innerWidth < 768
            ? "+=108%"
            : "+=180%",
        scrub: 1.2,
      },
    });

    // Each icon has a "phase" variable that simulates oscillation.
    const iconPhases = {
      react: -0.9,
      figma: 0.9,
      vs: -0.8,
      ai: 0.7,
    };

    // Create unique timelines for each icon so they move organically
    const randomOscillate = (
      target: Record<string, number>,
      key: string,
      minDuration: number,
      maxDuration: number,
    ) => {
      const dur = gsap.utils.random(minDuration, maxDuration);
      const sign = target[key] > 0 ? -1 : 1;
      const overshoot = gsap.utils.random(0.8, 1.25); // Randomly go slightly less or more than amplitude
      const tween = gsap.to(target, {
        [key]: sign * overshoot,
        duration: dur,
        ease: "sine.inOut",
        onComplete: () =>
          randomOscillate(target, key, minDuration, maxDuration),
      });
      activeTweensRef.current[key] = tween;
    };

    randomOscillate(iconPhases, "react", 12, 18);
    randomOscillate(iconPhases, "figma", 10, 16);
    randomOscillate(iconPhases, "vs", 14, 20);
    randomOscillate(iconPhases, "ai", 11, 17);

    const updatePositions = () => {
      if (!isHeroVisibleRef.current) return;

      const { baseAngle, amplitude } = scrollState;

      const rAngle =
        ((baseAngle + iconPhases.react * amplitude) * Math.PI) / 180;
      const fAngle =
        ((baseAngle + iconPhases.figma * amplitude) * Math.PI) / 180;
      const vAngle = ((baseAngle + iconPhases.vs * amplitude) * Math.PI) / 180;
      const aAngle = ((baseAngle + iconPhases.ai * amplitude) * Math.PI) / 180;

      if (reactRef.current) {
        const rx = Math.cos(rAngle) * radiusOuter;
        const ry = Math.sin(rAngle) * radiusOuter;
        reactRef.current.style.transform = `translate(calc(-50% + ${rx}px), calc(-50% + ${ry}px))`;
      }
      if (figmaRef.current) {
        const fx = Math.cos(fAngle) * radiusOuter;
        const fy = Math.sin(fAngle) * radiusOuter;
        figmaRef.current.style.transform = `translate(calc(-50% + ${fx}px), calc(-50% + ${fy}px))`;
      }
      if (vsRef.current) {
        const vx = Math.cos(vAngle) * radiusMiddle;
        const vy = Math.sin(vAngle) * radiusMiddle;
        vsRef.current.style.transform = `translate(calc(-50% + ${vx}px), calc(-50% + ${vy}px))`;
      }
      if (aiRef.current) {
        const ax = Math.cos(aAngle) * radiusInner;
        const ay = Math.sin(aAngle) * radiusInner;
        aiRef.current.style.transform = `translate(calc(-50% + ${ax}px), calc(-50% + ${ay}px))`;
      }
    };

    gsap.ticker.add(updatePositions);
    return () => gsap.ticker.remove(updatePositions);
  });

  // Pause every continuous tween (and the per-frame position updates above)
  // once the hero scrolls out of view, and resume exactly where they left
  // off when it scrolls back — same animation, zero work while off-screen.
  useEffect(() => {
    const heroEl = document.getElementById("hero-scroll-container");
    if (!heroEl) return;

    // The globe is display:none on phones, so don't spend CPU animating it.
    if (window.matchMedia("(max-width: 767px)").matches) {
      isHeroVisibleRef.current = false;
      Object.values(activeTweensRef.current).forEach((tween) => tween.pause());
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isHeroVisibleRef.current = entry.isIntersecting;
        Object.values(activeTweensRef.current).forEach((tween) => {
          if (entry.isIntersecting) tween.resume();
          else tween.pause();
        });
      },
      { threshold: 0 },
    );
    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  const SIZE = 1200; // Increased width to match massive dome

  // ── HOVER ANIMATION HANDLERS ─────────────────────────────────────────
  const handleMouseEnter = () => {
    gsap.to(sphereRef.current, {
      scale: 1.15,
      rotation: -10,
      duration: 0.4,
      ease: "power2.out",
    });
    gsap.to(specRef.current, {
      top: "8%",
      right: "-10%",
      scale: 1.3,
      opacity: 1,
      duration: 0.8,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(sphereRef.current, {
      scale: 1,
      rotation: 0,
      duration: 0.8,
      ease: "power2.out",
    });
    gsap.to(specRef.current, {
      top: "8%",
      right: "15%",
      scale: 1,
      opacity: 0.9,
      duration: 0.8,
      ease: "power2.out",
    });
  };

  return (
    <div
      className="absolute bottom-0 left-1/2 pointer-events-none z-10"
      style={{
        width: SIZE,
        height: SIZE,
        // Translate down so the dome sits extremely low
        transform: "translateX(-50%) translateY(65%)",
      }}
    >
      {/* Soft background glow for the globe */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(59,130,246,0.15) 30%, transparent 60%)",
          filter: "blur(30px)",
          willChange: "transform",
        }}
      />

      {/* Electric Orbit Rings */}
      <svg
        className="absolute inset-0 w-full h-full overflow-visible"
        viewBox={`0 0 ${SIZE} ${SIZE}`}
      >
        {/* <defs>
          <filter id="lightning-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.15" numOctaves="2" result="noise">
              <animate attributeName="baseFrequency" values="0.08; 0.12; 0.06; 0.1; 0.08" dur="30s" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="120" xChannelSelector="R" yChannelSelector="G" result="displaced" />
            <feGaussianBlur in="displaced" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="displaced" />
            </feMerge>
          </filter>
        </defs> */}

        <defs>
          <filter
            id="lightning-glow"
            x="-50%"
            y="-50%"
            width="160%"
            height="160%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.08"
              numOctaves="1"
              seed="1"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                values="0.08;0.12;0.06;0.1;0.08"
                dur="60s"
                repeatCount="indefinite"
              />
            </feTurbulence>

            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="200"
              xChannelSelector="R"
              yChannelSelector="A"
              result="displaced"
            />

            <feGaussianBlur in="displaced" stdDeviation="1.5" result="blur" />

            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="displaced" />
            </feMerge>
          </filter>
        </defs>

        {/* Clear Orbital Paths (Static) */}
        <g
          className="static-orbitals"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          fill="none"
        >
          <circle cx={SIZE / 2} cy={SIZE / 2} r={380} />
          <circle cx={SIZE / 2} cy={SIZE / 2} r={460} />
          <circle cx={SIZE / 2} cy={SIZE / 2} r={540} />
        </g>

        {/* Floating Electric Shocks (Between middle and outer orbits) */}
        <g ref={ringGroupRef} style={{ transformOrigin: "center" }}>
          {/* Universal Electric Filter */}
          <circle
            className="shock-ring"
            ref={shockRingRef}
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={500}
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeDasharray="40 10 80 15 20 8 100 12 15 5 60 20"
            filter="url(#lightning-glow)"
            style={{ transition: "opacity 0.05s ease-in-out" }}
          />
        </g>
      </svg>

      {/* Solid Smooth Globe Sphere */}
      <div
        ref={sphereRef}
        className="globe-sphere absolute overflow-hidden pointer-events-auto cursor-pointer"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          inset: "25%", // Sphere size
          borderRadius: "50%",
          // Smooth blue gradient
          background:
            "radial-gradient(circle at 50% 25%, #9dbfff 0%, #4b7aff 20%, #2f5eea 45%, #163691 80%, #0a1945 100%)",
        }}
      >
        {/* The World Map Texture (Fades in during scroll Phase 2) */}
        <img
          src="/world-map.svg"
          alt="World Map"
          className="world-map-texture absolute pointer-events-none opacity-0"
          style={{
            width: "280%",
            maxWidth: "none",
            height: "auto",
            top: "0%",
            left: "-60%",
            // Transform the black/white lines into bright #4b7aff blue
            filter:
              "brightness(0) saturate(100%) invert(48%) sepia(86%) saturate(2852%) hue-rotate(204deg) brightness(101%) contrast(105%) opacity(0.8)",
          }}
        />
        {/* Intense white specularity on top right */}
        <div
          ref={specRef}
          className="absolute rounded-full"
          style={{
            top: "8%",
            right: "15%",
            width: "35%",
            height: "35%",
            background:
              "radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.3) 35%, transparent 70%)",
            filter: "blur(3px)",
          }}
        />
      </div>

      {/* Orbiting Tech Icons */}
      <div
        className="orbiting-logos absolute inset-0"
        style={{ position: "absolute", top: "50%", left: "50%" }}
      >
        {/* React Icon */}
        <div
          ref={iconRef0}
          className="absolute flex items-center justify-center"
        >
          <svg
            viewBox="0 0 100 100"
            className="w-14 h-14"
            fill="none"
            stroke="#61dafb"
            strokeWidth="5"
          >
            <ellipse cx="50" cy="50" rx="45" ry="18" />
            <ellipse
              cx="50"
              cy="50"
              rx="45"
              ry="18"
              transform="rotate(60 50 50)"
            />
            <ellipse
              cx="50"
              cy="50"
              rx="45"
              ry="18"
              transform="rotate(-60 50 50)"
            />
            <circle cx="50" cy="50" r="8" fill="#61dafb" stroke="none" />
          </svg>
        </div>

        {/* Ai Icon */}
        <div
          ref={iconRef1}
          className="absolute flex items-center justify-center"
        >
          <div className="flex items-center justify-center w-12 h-12 bg-[#8f6a5b] rounded-md opacity-90 shadow-[0_4px_10px_rgba(0,0,0,0.5)]">
            <span className="text-[#ffb75e] font-bold text-lg leading-none">
              Ai
            </span>
          </div>
        </div>

        {/* Visual Studio Icon */}
        <div
          ref={iconRef3}
          className="absolute flex items-center justify-center"
        >
          <img
            src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/visualstudio/visualstudio-original.svg"
            alt="Visual Studio"
            className="w-10 h-10 drop-shadow-md"
            style={{ filter: "drop-shadow(0px 4px 10px rgba(0,0,0,0.5))" }}
          />
        </div>

        {/* Node.js Hexagon Icon (Replaced Figma) */}
        <div
          ref={iconRef2}
          className="absolute flex items-center justify-center"
        >
          <svg
            viewBox="0 0 100 100"
            className="w-10 h-10 opacity-90"
            style={{ filter: "drop-shadow(0px 4px 10px rgba(0,0,0,0.5))" }}
          >
            <polygon
              points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
              fill="#43853d"
            />
            <path
              d="M50 5 L95 27.5 L95 72.5 L50 95 L5 72.5 L5 27.5 Z"
              fill="none"
              stroke="#68a063"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
