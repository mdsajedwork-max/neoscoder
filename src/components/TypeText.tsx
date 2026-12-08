"use client";

import React, { useEffect, useRef, useState } from "react";

interface TypeTextProps {
  text: string;
  as?: "span" | "p";
  speed?: number;
  className?: string;
  /** Also type on desktop (default: mobile only, since the home page drives desktop motion with GSAP). */
  allScreens?: boolean;
}

/**
 * Mobile-only typing effect: types in when scrolled into view, fades out and
 * resets when it leaves so it replays. On desktop (GSAP handles motion) and
 * with reduced motion it renders the full text. Layout never shifts because
 * the untyped remainder stays in flow, just transparent.
 */
export default function TypeText({ text, as: Tag = "span", speed = 22, className, allScreens = false }: TypeTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [count, setCount] = useState(text.length);
  const [fading, setFading] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if ((!mobile && !allScreens) || reduce) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    let resetTimer: ReturnType<typeof setTimeout> | undefined;
    setCount(0);

    const start = () => {
      clearInterval(timer);
      clearTimeout(resetTimer);
      setFading(false);
      setCount(0);
      setTyping(true);
      let i = 0;
      timer = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) {
          clearInterval(timer);
          setTyping(false);
        }
      }, speed);
    };
    const stop = () => {
      clearInterval(timer);
      setTyping(false);
      setFading(true);
      resetTimer = setTimeout(() => {
        setCount(0);
        setFading(false);
      }, 450);
    };

    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
      clearTimeout(resetTimer);
    };
  }, [text, speed, allScreens]);

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      className={className}
      style={{ transition: "opacity 0.45s ease", opacity: fading ? 0 : 1 }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden>{text.slice(0, count)}</span>
      {typing && <span aria-hidden className="type-caret" />}
      <span aria-hidden style={{ opacity: 0 }}>{text.slice(count)}</span>
    </Tag>
  );
}
