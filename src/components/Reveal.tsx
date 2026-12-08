"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  from?: "left" | "right";
  delay?: number;
  as?: "div" | "span";
  className?: string;
}

/**
 * Mobile-only fade/slide-in from the left or right when scrolled into view;
 * fades back out when it leaves so it replays. Desktop and reduced-motion
 * users get the content as-is (GSAP drives desktop motion).
 */
export default function Reveal({ children, from = "left", delay = 0, as: Tag = "div", className }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      !window.matchMedia("(max-width: 767px)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    setArmed(true);
    setShown(false);
    const io = new IntersectionObserver(([e]) => setShown(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const offset = from === "left" ? -48 : 48;
  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={className}
      style={
        armed
          ? {
              opacity: shown ? 1 : 0,
              transform: shown ? "translateX(0)" : `translateX(${offset}px)`,
              willChange: "transform, opacity",
              transition: `opacity 0.8s ease ${delay}s, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
            }
          : undefined
      }
    >
      {children}
    </Tag>
  );
}
